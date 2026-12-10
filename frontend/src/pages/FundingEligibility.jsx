
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './FundingEligibility.css'

const API_URL = 'http://127.0.0.1:8000'

function FundingEligibility() {
  const [projects, setProjects] = useState([])
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [results, setResults] = useState([])
  const [assessmentInfo, setAssessmentInfo] = useState(null)
  const [fundingSchemes, setFundingSchemes] = useState([])

  const [loading, setLoading] = useState(true)
  const [assessing, setAssessing] = useState(false)
  const [schemesLoading, setSchemesLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  // Fetch submitted projects and active funding schemes
  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('accessToken')

      if (!token) {
        navigate('/student-login')
        return
      }

      const headers = {
        Authorization: `Bearer ${token}`,
      }

      try {
        setLoading(true)
        setSchemesLoading(true)
        setError('')

        const [projectResponse, schemeResponse] = await Promise.all([
          fetch(`${API_URL}/student-projects/my-projects`, {
            method: 'GET',
            headers,
          }),
          fetch(`${API_URL}/funding-schemes/`, {
            method: 'GET',
            headers,
          }),
        ])

        if (
          projectResponse.status === 401 ||
          projectResponse.status === 403 ||
          schemeResponse.status === 401 ||
          schemeResponse.status === 403
        ) {
          localStorage.removeItem('accessToken')
          navigate('/student-login')
          return
        }

        const projectData = await projectResponse.json()
        const schemeData = await schemeResponse.json()

        if (!projectResponse.ok) {
          throw new Error(
            projectData.detail || 'Unable to load submitted projects.'
          )
        }

        if (!schemeResponse.ok) {
          throw new Error(
            schemeData.detail || 'Unable to load funding schemes.'
          )
        }

        const submittedProjects = Array.isArray(projectData)
          ? projectData
          : []

        setProjects(submittedProjects)
        setFundingSchemes(Array.isArray(schemeData) ? schemeData : [])

        if (submittedProjects.length > 0) {
          setSelectedProjectId(String(submittedProjects[0].id))
        }
      } catch (err) {
        console.error('Funding page loading error:', err)
        setError(err.message || 'Unable to connect to the backend.')
      } finally {
        setLoading(false)
        setSchemesLoading(false)
      }
    }

    fetchData()
  }, [navigate])

  // Get the selected project
  const selectedProject = projects.find(
    (project) => String(project.id) === selectedProjectId
  )

  // Display a field or show Not provided
  const displayValue = (value) => {
    if (value === null || value === undefined || value === '') {
      return 'Not provided'
    }

    return value
  }

  // Convert amount into Indian currency format
  const formatAmount = (amount) => {
    if (amount === null || amount === undefined) {
      return 'Not specified'
    }

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount)
  }

  // Format date
  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString('en-IN')
  }

  // Check project matching against funding schemes
  const handleAssessment = async () => {
    if (!selectedProjectId) {
      setError('Please select a submitted project first.')
      return
    }

    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/student-login')
      return
    }

    try {
      setAssessing(true)
      setError('')
      setResults([])
      setAssessmentInfo(null)

      const response = await fetch(
        `${API_URL}/eligibility-assessment/project/${selectedProjectId}`,
        {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem('accessToken')
        navigate('/student-login')
        return
      }

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.detail || 'Unable to complete eligibility assessment.'
        )
      }

      setResults(Array.isArray(data.results) ? data.results : [])
      setAssessmentInfo(data)
    } catch (err) {
      console.error('Assessment error:', err)
      setError(err.message || 'Unable to complete the assessment.')
    } finally {
      setAssessing(false)
    }
  }

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    navigate('/')
  }

  return (
    <div className="eligibility-page">

      {/* Navigation */}
      <nav className="eligibility-navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div>
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/my-projects">My Projects</Link>
          <Link to="/" onClick={handleLogout}>
            Logout
          </Link>
        </div>
      </nav>

      <main className="eligibility-content">

        {/* Page Heading */}
        <div className="eligibility-heading">
          <h1>Funding Eligibility Status</h1>
          <p>
            Check your project matching results and government funding
            opportunities.
          </p>
        </div>

        {/* Loading */}
        {loading && (
          <section className="scheme-card">
            <p>Loading your information...</p>
          </section>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="eligibility-error">
            {error}
          </div>
        )}

        {/* Project Selection */}
        {!loading && projects.length > 0 && (
          <>
            <section className="scheme-card project-selection-card">
              <h2>Select Your Submitted Project</h2>

              <p>
                Choose the project you want to evaluate against available
                government funding schemes.
              </p>

              <select
                className="project-select"
                value={selectedProjectId}
                onChange={(event) => {
                  setSelectedProjectId(event.target.value)
                  setResults([])
                  setAssessmentInfo(null)
                  setError('')
                }}
              >
                {projects.map((project) => (
                  <option
                    key={project.id}
                    value={String(project.id)}
                  >
                    {project.project_title} (Project ID: {project.id})
                  </option>
                ))}
              </select>

              <button
                type="button"
                className="assess-button"
                onClick={handleAssessment}
                disabled={assessing || !selectedProjectId}
              >
                {assessing
                  ? 'Assessing Project...'
                  : 'Check Funding Eligibility'}
              </button>
            </section>

            {/* Selected Project Details */}
            {selectedProject && (
              <section className="scheme-card project-details-card">
                <h2>Your Project Details</h2>

                <p>
                  <strong>Project Title:</strong>{' '}
                  {displayValue(selectedProject.project_title)}
                </p>

                <p>
                  <strong>Domain:</strong>{' '}
                  {displayValue(selectedProject.domain)}
                </p>

                <p>
                  <strong>Academic Year:</strong>{' '}
                  {displayValue(selectedProject.academic_year)}
                </p>

                <p>
                  <strong>Project Type:</strong>{' '}
                  {displayValue(selectedProject.project_type)}
                </p>

                <p>
                  <strong>Team Members:</strong>{' '}
                  {displayValue(selectedProject.team_members)}
                </p>

                <hr />

                <h3>Project Overview</h3>

                <p>
                  <strong>Project Description:</strong>{' '}
                  {displayValue(selectedProject.project_description)}
                </p>

                <p>
                  <strong>Problem Statement:</strong>{' '}
                  {displayValue(selectedProject.problem_statement)}
                </p>

                <p>
                  <strong>Proposed Solution:</strong>{' '}
                  {displayValue(selectedProject.proposed_solution)}
                </p>

                <p>
                  <strong>Innovation:</strong>{' '}
                  {displayValue(selectedProject.innovation)}
                </p>

                <p>
                  <strong>Expected Outcome:</strong>{' '}
                  {displayValue(selectedProject.expected_outcome)}
                </p>

                <p>
                  <strong>Technologies Used:</strong>{' '}
                  {displayValue(selectedProject.technologies)}
                </p>

                <hr />

                <h3>Project Guide Information</h3>

                <p>
                  <strong>Guide Name:</strong>{' '}
                  {displayValue(selectedProject.guide_name)}
                </p>

                <p>
                  <strong>Guide Email:</strong>{' '}
                  {displayValue(selectedProject.guide_email)}
                </p>

                <p>
                  <strong>Guide Department:</strong>{' '}
                  {displayValue(selectedProject.guide_department)}
                </p>
              </section>
            )}
          </>
        )}

        {/* No Submitted Projects */}
        {!loading && projects.length === 0 && !error && (
          <section className="scheme-card">
            <h2>No Submitted Project Found</h2>

            <p>
              Please submit a project before checking its government
              funding eligibility.
            </p>

            <Link to="/project-submission">
              Submit a Project
            </Link>
          </section>
        )}

        {/* Assessment Results */}
        {assessmentInfo && (
          <>
            <section className="assessment-status-card">
              <div className="status-header">
                <div>
                  <h2>Project Assessment</h2>
                  <p>Preliminary project matching completed</p>
                </div>

                <span className="completed-badge">
                  Completed
                </span>
              </div>

              <div className="matching-section">
                <h3>Assessment Information</h3>

                <p>
                  <strong>Assessment ID:</strong>{' '}
                  {assessmentInfo.assessment_id}
                </p>

                <p>
                  <strong>Project:</strong>{' '}
                  {assessmentInfo.project_title}
                </p>

                <p>
                  <strong>Total Schemes Assessed:</strong>{' '}
                  {assessmentInfo.total_schemes_assessed}
                </p>

                <p>
                  <strong>Assessed At:</strong>{' '}
                  {assessmentInfo.assessed_at
                    ? new Date(assessmentInfo.assessed_at).toLocaleString('en-IN')
                    : 'Not available'}
                </p>
              </div>
            </section>

            <div className="eligibility-heading results-heading">
              <h2>Funding Scheme Matching Results</h2>

              <p>
                Your project has been evaluated against the available
                funding scheme criteria.
              </p>
            </div>

            {results.length > 0 ? (
              results.map((scheme) => {
                const schemeDetails = fundingSchemes.find(
                  (item) => item.id === scheme.scheme_id
                )

                const matchingPercentage = Math.min(
                  100,
                  Math.max(0, Number(scheme.matching_percentage) || 0)
                )

                return (
                  <section
                    className="scheme-card result-card"
                    key={scheme.scheme_id}
                  >

                    {/* Scheme Result Heading */}
                    <div className="result-header">
                      <h2>{scheme.scheme_name}</h2>

                      <span
                        className={
                          scheme.is_eligible
                            ? 'eligible-badge'
                            : 'not-eligible-badge'
                        }
                      >
                        {scheme.is_eligible
                          ? 'Mandatory Project Match'
                          : 'Project Match Incomplete'}
                      </span>
                    </div>

                    {/* Funding Scheme Details */}
                    {schemeDetails && (
                      <div className="scheme-extra-details">
                        <h3>Funding Scheme Information</h3>

                        <p>
                          <strong>Government Department:</strong>{' '}
                          {displayValue(schemeDetails.government_department)}
                        </p>

                        <p>
                          <strong>Maximum Funding:</strong>{' '}
                          {formatAmount(schemeDetails.maximum_funding_amount)}
                        </p>

                        <p>
                          <strong>Eligible Domains:</strong>{' '}
                          {displayValue(schemeDetails.eligible_domains)}
                        </p>

                        <p>
                          <strong>Description:</strong>{' '}
                          {displayValue(schemeDetails.description)}
                        </p>

                        <p>
                          <strong>Official Eligibility Requirements:</strong>{' '}
                          {displayValue(schemeDetails.eligibility_requirements)}
                        </p>

                        <p>
                          <strong>Application Deadline:</strong>{' '}
                          {formatDate(schemeDetails.application_deadline)}
                        </p>
                      </div>
                    )}

                    {/* Matching Percentage */}
                    <div className="matching-section">
                      <div className="matching-info">
                        <h3>Matching Percentage</h3>

                        <strong>
                          {matchingPercentage}%
                        </strong>
                      </div>

                      <div className="progress-background">
                        <div
                          className="progress-fill"
                          style={{
                            width: `${matchingPercentage}%`,
                          }}
                        />
                      </div>

                      <p className="assessment-note">
                        {scheme.message}
                      </p>
                    </div>

                    {/* Satisfied and Missing Criteria */}
                    <div className="criteria-container">

                      <section className="criteria-card">
                        <h2>
                          Satisfied Criteria (
                          {scheme.matched_criteria?.length || 0})
                        </h2>

                        {scheme.matched_criteria?.length > 0 ? (
                          <ul className="criteria-list">
                            {scheme.matched_criteria.map((criterion) => (
                              <li key={criterion.criterion_id}>
                                <span className="criterion-check">
                                  ✓
                                </span>

                                <div>
                                  <strong>
                                    {criterion.criterion_name}
                                  </strong>

                                  {criterion.is_mandatory && (
                                    <small>Mandatory</small>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>No criteria were satisfied.</p>
                        )}
                      </section>

                      <section className="criteria-card missing-card">
                        <h2>
                          Missing Criteria (
                          {scheme.unmatched_criteria?.length || 0})
                        </h2>

                        {scheme.unmatched_criteria?.length > 0 ? (
                          <ul className="criteria-list">
                            {scheme.unmatched_criteria.map((criterion) => (
                              <li key={criterion.criterion_id}>
                                <span className="criterion-cross">
                                  ✕
                                </span>

                                <div>
                                  <strong>
                                    {criterion.criterion_name}
                                  </strong>

                                  {criterion.is_mandatory && (
                                    <small>Mandatory</small>
                                  )}
                                </div>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p>All available criteria were satisfied.</p>
                        )}
                      </section>

                    </div>
                  </section>
                )
              })
            ) : (
              <section className="scheme-card">
                <h2>No Funding Schemes Available</h2>

                <p>
                  No active funding schemes were available for assessment.
                </p>
              </section>
            )}
          </>
        )}

        {/* Available Government Funding Schemes */}
        <div className="eligibility-heading results-heading">
          <h2>Available Government Funding Schemes</h2>

          <p>
            Explore the funding opportunities currently stored in FundTrack.
          </p>
        </div>

        {schemesLoading ? (
          <section className="scheme-card">
            <p>Loading funding schemes...</p>
          </section>
        ) : fundingSchemes.length > 0 ? (
          fundingSchemes.map((scheme) => (
            <section
              className="scheme-card available-scheme-card"
              key={scheme.id}
            >
              <h2>{scheme.scheme_name}</h2>

              <p>
                <strong>Department:</strong>{' '}
                {displayValue(scheme.government_department)}
              </p>

              <p>
                <strong>Maximum Funding:</strong>{' '}
                {formatAmount(scheme.maximum_funding_amount)}
              </p>

              <p>
                <strong>Description:</strong>{' '}
                {displayValue(scheme.description)}
              </p>

              <p>
                <strong>Eligibility Requirements:</strong>{' '}
                {displayValue(scheme.eligibility_requirements)}
              </p>

              <p>
                <strong>Application Deadline:</strong>{' '}
                {formatDate(scheme.application_deadline)}
              </p>
            </section>
          ))
        ) : (
          <section className="scheme-card">
            <p>No active funding schemes are currently available.</p>
          </section>
        )}

        {/* Important Assessment Disclaimer */}
        <section className="assessment-information">
          <h2>Assessment Information</h2>

          <p>
            This platform provides a preliminary project matching
            assessment based on predefined criteria. The matching
            percentage indicates how closely the submitted project
            information matches the criteria stored in FundTrack.
            It does not confirm official eligibility or guarantee
            funding approval. Some government scheme conditions,
            such as applicant category, institutional requirements,
            registration and other supporting documents, may require
            separate verification. Applicants must verify the latest
            rules and application process with the respective
            funding authorities.
          </p>
        </section>

        {/* Navigation Buttons */}
        <div className="eligibility-actions">
          <Link
            to="/student-dashboard"
            className="eligibility-back-button"
          >
            Back to Dashboard
          </Link>

          <Link
            to="/my-projects"
            className="eligibility-project-button"
          >
            View My Projects
          </Link>
        </div>

      </main>
    </div>
  )
}

export default FundingEligibility
