
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './FundingEligibility.css'

function FundingEligibility() {
  const [project, setProject] = useState(null)

  useEffect(() => {
    const savedDraft = localStorage.getItem('fundtrack_project_draft')

    if (savedDraft) {
      try {
        setProject(JSON.parse(savedDraft))
      } catch (error) {
        console.error('Unable to read saved project:', error)
      }
    }
  }, [])

  return (
    <div className="eligibility-page">
      <nav className="eligibility-navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div>
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/my-projects">My Projects</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <main className="eligibility-content">
        <div className="eligibility-heading">
          <h1>Funding Eligibility Status</h1>
          <p>
            Check your project matching results and
            government funding eligibility requirements.
          </p>
        </div>

        {project ? (
          <section className="scheme-card project-details-card">
            <h2>Your Project Details</h2>

            <p><strong>Project Title:</strong> {project.projectTitle || 'Not provided'}</p>
            <p><strong>Domain:</strong> {project.projectDomain || 'Not provided'}</p>
            <p><strong>Academic Year:</strong> {project.academicYear || 'Not provided'}</p>
            <p><strong>Project Type:</strong> {project.projectType || 'Not provided'}</p>
            <p><strong>Team Members:</strong> {project.teamMembers || 'Not provided'}</p>

            <hr />

            <h3>Project Overview</h3>
            <p><strong>Project Description:</strong> {project.projectDescription || 'Not provided'}</p>
            <p><strong>Problem Statement:</strong> {project.problemStatement || 'Not provided'}</p>
            <p><strong>Proposed Solution:</strong> {project.proposedSolution || 'Not provided'}</p>
            <p><strong>Innovation:</strong> {project.innovation || 'Not provided'}</p>
            <p><strong>Expected Outcome:</strong> {project.expectedOutcome || 'Not provided'}</p>
            <p><strong>Technologies Used:</strong> {project.technologiesUsed || 'Not provided'}</p>

            <hr />

            <h3>Project Guide Information</h3>
            <p><strong>Guide Name:</strong> {project.guideName || 'Not provided'}</p>
            <p><strong>Guide Email:</strong> {project.guideEmail || 'Not provided'}</p>
            <p><strong>Guide Department:</strong> {project.guideDepartment || 'Not provided'}</p>
          </section>
        ) : (
          <section className="scheme-card">
            <h2>No Saved Project Found</h2>
            <p>
              Please save a project draft before checking
              its funding eligibility information.
            </p>
            <Link to="/project-submission">Submit a Project</Link>
          </section>
        )}

        <section className="assessment-status-card">
          <div className="status-header">
            <div>
              <h2>Project Assessment</h2>
              <p>Eligibility assessment status</p>
            </div>

            <span className="pending-badge">Pending</span>
          </div>

          <div className="matching-section">
            <div className="matching-info">
              <h3>Matching Percentage</h3>
              <span>Not available yet</span>
            </div>

            <div className="progress-background">
              <div className="progress-fill"></div>
            </div>

            <p className="assessment-note">
              Your project matching percentage will be
              displayed after the backend assessment is completed.
            </p>
          </div>
        </section>

        <section className="scheme-card">
          <h2>Government Funding Scheme</h2>
          <p>
            The suitable government funding scheme will be
            displayed after evaluating your project details
            against the predefined scheme criteria.
          </p>
          <span className="scheme-pending">
            Scheme identification pending
          </span>
        </section>

        <div className="criteria-container">
          <section className="criteria-card">
            <h2>Satisfied Criteria</h2>
            <p>No criteria have been evaluated yet.</p>
          </section>

          <section className="criteria-card missing-card">
            <h2>Missing / Unverified Criteria</h2>
            <p>
              Your missing or unverified requirements
              will appear here after assessment.
            </p>
          </section>
        </div>

        <section className="assessment-information">
          <h2>Assessment Information</h2>
          <p>
            This platform provides a preliminary eligibility
            assessment based on predefined government funding
            criteria. The result does not guarantee funding
            approval. Final decisions are made by the
            respective funding authorities.
          </p>
        </section>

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
