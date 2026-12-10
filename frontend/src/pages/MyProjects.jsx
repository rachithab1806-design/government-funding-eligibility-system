
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './MyProjects.css'

function MyProjects() {
  const [draft, setDraft] = useState(null)
  const [projects, setProjects] = useState([])
  const [expandedProject, setExpandedProject] = useState(null)
  const [showDraftDetails, setShowDraftDetails] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    loadDraft()
    fetchProjects()
  }, [])

  // Load locally saved draft
  const loadDraft = () => {
    const savedDraft = localStorage.getItem(
      'fundtrack_project_draft'
    )

    if (savedDraft) {
      try {
        setDraft(JSON.parse(savedDraft))
      } catch (err) {
        console.error('Unable to load saved draft:', err)
        setDraft(null)
      }
    }
  }

  // Fetch submitted projects from PostgreSQL through FastAPI
  const fetchProjects = async () => {
    const token = localStorage.getItem('accessToken')

    if (!token) {
      navigate('/student-login')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await fetch(
        'http://127.0.0.1:8000/student-projects/my-projects',
        {
          method: 'GET',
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
          data.detail || 'Unable to fetch your projects.'
        )
      }

      setProjects(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Project fetching error:', err)
      setError(
        err.message || 'Unable to connect to the backend.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Delete locally saved draft
  const handleDeleteDraft = () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this project draft?'
    )

    if (confirmDelete) {
      localStorage.removeItem('fundtrack_project_draft')
      setDraft(null)
      setShowDraftDetails(false)
    }
  }

  // Toggle submitted project details
  const toggleProjectDetails = (projectId) => {
    setExpandedProject(
      expandedProject === projectId ? null : projectId
    )
  }

  // Format submission date
  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) {
      return 'Not available'
    }

    return parsedDate.toLocaleDateString()
  }

  // Display a field or show Not provided
  const displayValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ''
    ) {
      return 'Not provided'
    }

    return value
  }

  return (
    <div className="my-projects-page">

      {/* Navigation */}
      <nav className="projects-navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div>
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <main className="my-projects-content">

        {/* Page Heading */}
        <div className="projects-heading">
          <h1>My Project Submissions</h1>
          <p>
            View and manage your saved and submitted projects.
          </p>
        </div>

        {/* New Project */}
        <div className="new-project-section">
          <Link
            to="/project-submission"
            className="new-project-button"
          >
            + Submit New Project
          </Link>
        </div>

        {/* Loading */}
        {loading && (
          <div className="empty-projects">
            <p>Loading your submitted projects...</p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="empty-projects">
            <p style={{ color: '#c62828' }}>{error}</p>

            <button
              type="button"
              className="view-details-button"
              onClick={fetchProjects}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* Submitted Projects */}
            <section className="submitted-projects-section">
              <h2>Submitted Projects</h2>

              {projects.length > 0 ? (
                projects.map((project) => (
                  <div
                    className="project-card"
                    key={project.id}
                  >
                    <div className="project-card-header">
                      <div>
                        <h2>
                          {project.project_title}
                        </h2>

                        <p>
                          {project.domain || 'Domain not specified'}
                        </p>
                      </div>

                      <span className="project-status">
                        {project.status || 'Submitted'}
                      </span>
                    </div>

                    <div className="project-details">
                      <p>
                        <strong>Project ID:</strong>{' '}
                        {project.id}
                      </p>

                      <p>
                        <strong>Submission Date:</strong>{' '}
                        {formatDate(project.submitted_at)}
                      </p>

                      <p>
                        <strong>Problem Statement:</strong>{' '}
                        {displayValue(project.problem_statement)}
                      </p>
                    </div>

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="view-details-button"
                        onClick={() =>
                          toggleProjectDetails(project.id)
                        }
                      >
                        {expandedProject === project.id
                          ? 'Hide Details'
                          : 'View Details'}
                      </button>
                    </div>

                    {/* Complete Submitted Project Details */}
                    {expandedProject === project.id && (
                      <div className="full-project-details">

                        <h3>Complete Project Information</h3>

                        <h4>Project Information</h4>

                        <p>
                          <strong>Project Title:</strong>{' '}
                          {displayValue(project.project_title)}
                        </p>

                        <p>
                          <strong>Domain:</strong>{' '}
                          {displayValue(project.domain)}
                        </p>

                        <p>
                          <strong>Academic Year:</strong>{' '}
                          {displayValue(project.academic_year)}
                        </p>

                        <p>
                          <strong>Project Type:</strong>{' '}
                          {displayValue(project.project_type)}
                        </p>

                        <h4>Problem and Solution</h4>

                        <p>
                          <strong>Problem Statement:</strong>{' '}
                          {displayValue(project.problem_statement)}
                        </p>

                        <p>
                          <strong>Project Description:</strong>{' '}
                          {displayValue(project.project_description)}
                        </p>

                        <p>
                          <strong>Proposed Solution:</strong>{' '}
                          {displayValue(project.proposed_solution)}
                        </p>

                        <h4>Innovation and Expected Outcomes</h4>

                        <p>
                          <strong>Innovation:</strong>{' '}
                          {displayValue(project.innovation)}
                        </p>

                        <p>
                          <strong>Expected Outcome:</strong>{' '}
                          {displayValue(project.expected_outcome)}
                        </p>

                        <h4>Technical Details</h4>

                        <p>
                          <strong>Technologies Used:</strong>{' '}
                          {displayValue(project.technologies)}
                        </p>

                        <h4>Team Details</h4>

                        <p>
                          <strong>Number of Team Members:</strong>{' '}
                          {displayValue(project.team_members)}
                        </p>

                        <h4>Project Guide Information</h4>

                        <p>
                          <strong>Guide Name:</strong>{' '}
                          {displayValue(project.guide_name)}
                        </p>

                        <p>
                          <strong>Guide Email:</strong>{' '}
                          {displayValue(project.guide_email)}
                        </p>

                        <p>
                          <strong>Guide Department:</strong>{' '}
                          {displayValue(project.guide_department)}
                        </p>

                        <h4>Submission Information</h4>

                        <p>
                          <strong>Status:</strong>{' '}
                          {displayValue(project.status)}
                        </p>

                        {/* Lecturer Remarks */}
                        <p>
                          <strong>Lecturer Remarks:</strong>{' '}
                          {displayValue(project.lecturer_remarks)}
                        </p>

                        <p>
                          <strong>Submitted On:</strong>{' '}
                          {formatDate(project.submitted_at)}
                        </p>

                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="empty-projects">
                  <h3>No Submitted Projects Found</h3>
                  <p>
                    You have not submitted any projects yet.
                  </p>

                  <Link
                    to="/project-submission"
                    className="new-project-button"
                  >
                    Submit Your First Project
                  </Link>
                </div>
              )}
            </section>

            {/* Saved Draft */}
            {draft && (
              <section className="saved-draft-section">
                <h2>Saved Draft</h2>

                <div className="project-card">
                  <div className="project-card-header">
                    <div>
                      <h2>
                        {draft.projectTitle || 'Untitled Project'}
                      </h2>

                      <p>
                        {draft.projectDomain || 'Domain not selected'}
                      </p>
                    </div>

                    <span className="project-status draft-status">
                      Draft
                    </span>
                  </div>

                  <div className="project-details">
                    <p>
                      <strong>Academic Year:</strong>{' '}
                      {draft.academicYear || 'Not specified'}
                    </p>

                    <p>
                      <strong>Project Type:</strong>{' '}
                      {draft.projectType || 'Not specified'}
                    </p>

                    <p>
                      <strong>Team Members:</strong>{' '}
                      {draft.teamMembers || 'Not specified'}
                    </p>
                  </div>

                  <div className="project-card-actions">
                    <button
                      type="button"
                      className="view-details-button"
                      onClick={() =>
                        setShowDraftDetails(!showDraftDetails)
                      }
                    >
                      {showDraftDetails
                        ? 'Hide Details'
                        : 'View Details'}
                    </button>

                    <Link
                      to="/project-submission"
                      className="continue-button"
                    >
                      Edit Draft
                    </Link>

                    <button
                      type="button"
                      className="delete-draft-button"
                      onClick={handleDeleteDraft}
                    >
                      Delete Draft
                    </button>
                  </div>

                  {showDraftDetails && (
                    <div className="full-project-details">
                      <h3>Draft Information</h3>

                      <p>
                        <strong>Project Description:</strong>{' '}
                        {draft.projectDescription || 'Not provided'}
                      </p>

                      <p>
                        <strong>Problem Statement:</strong>{' '}
                        {draft.problemStatement || 'Not provided'}
                      </p>

                      <p>
                        <strong>Proposed Solution:</strong>{' '}
                        {draft.proposedSolution || 'Not provided'}
                      </p>

                      <p>
                        <strong>Innovation:</strong>{' '}
                        {draft.innovation || 'Not provided'}
                      </p>

                      <p>
                        <strong>Expected Outcome:</strong>{' '}
                        {draft.expectedOutcome || 'Not provided'}
                      </p>

                      <p>
                        <strong>Academic Year:</strong>{' '}
                        {draft.academicYear || 'Not provided'}
                      </p>

                      <p>
                        <strong>Project Type:</strong>{' '}
                        {draft.projectType || 'Not provided'}
                      </p>

                      <p>
                        <strong>Technologies:</strong>{' '}
                        {draft.technologiesUsed || 'Not provided'}
                      </p>

                      <p>
                        <strong>Guide Name:</strong>{' '}
                        {draft.guideName || 'Not provided'}
                      </p>

                      <p>
                        <strong>Guide Email:</strong>{' '}
                        {draft.guideEmail || 'Not provided'}
                      </p>

                      <p>
                        <strong>Guide Department:</strong>{' '}
                        {draft.guideDepartment || 'Not provided'}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}
          </>
        )}

      </main>
    </div>
  )
}

export default MyProjects
