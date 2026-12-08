
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './MyProjects.css'

function MyProjects() {
  const [draft, setDraft] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  // Load saved draft
  useEffect(() => {
    loadDraft()
  }, [])

  const loadDraft = () => {
    const savedDraft = localStorage.getItem(
      'fundtrack_project_draft'
    )

    if (savedDraft) {
      try {
        setDraft(JSON.parse(savedDraft))
      } catch (error) {
        console.error('Unable to load saved project draft.')
        setDraft(null)
      }
    } else {
      setDraft(null)
    }
  }

  // Delete saved draft
  const handleDeleteDraft = () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this project draft?'
    )

    if (confirmDelete) {
      localStorage.removeItem('fundtrack_project_draft')
      setDraft(null)
      setShowDetails(false)
    }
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

        {/* Project Card */}
        {draft ? (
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

            {/* Project Actions */}
            <div className="project-card-actions">

              <button
                className="view-details-button"
                type="button"
                onClick={() => setShowDetails(!showDetails)}
              >
                {showDetails ? 'Hide Details' : 'View Details'}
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

            {/* Complete Project Details */}
            {showDetails && (
              <div className="full-project-details">

                <h3>Complete Project Information</h3>

                <p><strong>Project Title:</strong> {draft.projectTitle || 'Not specified'}</p>

                <p><strong>Project Domain:</strong> {draft.projectDomain || 'Not specified'}</p>

                <p><strong>Academic Year:</strong> {draft.academicYear || 'Not specified'}</p>

                <p><strong>Project Description:</strong> {draft.projectDescription || 'Not provided'}</p>

                <p><strong>Problem Statement:</strong> {draft.problemStatement || 'Not provided'}</p>

                <p><strong>Proposed Solution:</strong> {draft.proposedSolution || 'Not provided'}</p>

                <p><strong>Innovation:</strong> {draft.innovation || 'Not provided'}</p>

                <p><strong>Expected Outcome:</strong> {draft.expectedOutcome || 'Not provided'}</p>

                <p><strong>Technologies Used:</strong> {draft.technologiesUsed || 'Not provided'}</p>

                <p><strong>Project Type:</strong> {draft.projectType || 'Not specified'}</p>

                <p><strong>Team Members:</strong> {draft.teamMembers || 'Not specified'}</p>

                <p><strong>Guide Name:</strong> {draft.guideName || 'Not specified'}</p>

                <p><strong>Guide Email:</strong> {draft.guideEmail || 'Not specified'}</p>

                <p><strong>Guide Department:</strong> {draft.guideDepartment || 'Not specified'}</p>

              </div>
            )}

          </div>
        ) : (
          <div className="empty-projects">
            <h2>No Projects Found</h2>

            <p>
              You haven't saved any project drafts yet.
              Start by submitting your major project details.
            </p>

            <Link
              to="/project-submission"
              className="new-project-button"
            >
              Create Your First Project
            </Link>
          </div>
        )}

      </main>
    </div>
  )
}

export default MyProjects
