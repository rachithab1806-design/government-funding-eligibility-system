
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './LecturerDashboard.css'

const API_BASE = 'http://127.0.0.1:8000'

function LecturerDashboard() {
  const [dashboard, setDashboard] = useState(null)
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('all')

  const [remarksText, setRemarksText] = useState('')
  const [savingRemarks, setSavingRemarks] = useState(false)

  const getToken = () => localStorage.getItem('accessToken')

  const logout = () => {
    localStorage.removeItem('accessToken')
    window.location.href = '/lecturer-login'
  }

  const fetchData = async () => {
    const token = getToken()

    if (!token) {
      logout()
      return
    }

    try {
      setLoading(true)
      setError('')

      const headers = {
        Authorization: `Bearer ${token}`,
      }

      const [dashboardResponse, projectsResponse] = await Promise.all([
        fetch(`${API_BASE}/lecturer/dashboard`, { headers }),
        fetch(`${API_BASE}/lecturer/projects/`, { headers }),
      ])

      if (
        dashboardResponse.status === 401 ||
        dashboardResponse.status === 403 ||
        projectsResponse.status === 401 ||
        projectsResponse.status === 403
      ) {
        logout()
        return
      }

      if (!dashboardResponse.ok) {
        throw new Error('Unable to load lecturer information.')
      }

      if (!projectsResponse.ok) {
        throw new Error('Unable to load student projects.')
      }

      const dashboardData = await dashboardResponse.json()
      const projectsData = await projectsResponse.json()

      setDashboard(dashboardData)
      setProjects(Array.isArray(projectsData) ? projectsData : [])
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  const updateStatus = async (projectId, newStatus) => {
    const token = getToken()

    if (!token) {
      logout()
      return
    }

    try {
      setUpdatingId(projectId)

      const response = await fetch(
        `${API_BASE}/lecturer/projects/${projectId}/status?new_status=${encodeURIComponent(newStatus)}`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (response.status === 401 || response.status === 403) {
        logout()
        return
      }

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to update project status.')
      }

      setProjects((previousProjects) =>
        previousProjects.map((project) =>
          project.id === projectId
            ? { ...project, status: data.status }
            : project
        )
      )

      setSelectedProject((previous) =>
        previous?.id === projectId
          ? { ...previous, status: data.status }
          : previous
      )

      alert('Project status updated successfully!')
    } catch (err) {
      alert(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const saveRemarks = async () => {
    if (!selectedProject) return

    const token = getToken()

    if (!token) {
      logout()
      return
    }

    if (!remarksText.trim()) {
      alert('Please enter lecturer remarks before saving.')
      return
    }

    try {
      setSavingRemarks(true)

      const response = await fetch(
        `${API_BASE}/lecturer/projects/${selectedProject.id}/remarks`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            lecturer_remarks: remarksText.trim(),
          }),
        }
      )

      if (response.status === 401 || response.status === 403) {
        logout()
        return
      }

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Unable to save lecturer remarks.')
      }

      const updatedRemarks = data.lecturer_remarks

      setProjects((previousProjects) =>
        previousProjects.map((project) =>
          project.id === selectedProject.id
            ? { ...project, lecturer_remarks: updatedRemarks }
            : project
        )
      )

      setSelectedProject((previous) => ({
        ...previous,
        lecturer_remarks: updatedRemarks,
      }))

      setRemarksText(updatedRemarks)

      alert('Lecturer remarks saved successfully!')
    } catch (err) {
      alert(err.message || 'Something went wrong.')
    } finally {
      setSavingRemarks(false)
    }
  }

  const openProjectDetails = (project) => {
    setSelectedProject(project)
    setRemarksText(project.lecturer_remarks || '')
  }

  const filteredProjects = projects.filter((project) => {
    if (filter === 'all') return true
    return (project.status || 'submitted') === filter
  })

  const statusLabel = (status) => {
    const labels = {
      submitted: 'Submitted',
      under_review: 'Under Review',
      approved: 'Approved',
      rejected: 'Rejected',
    }

    return labels[status] || status || 'Submitted'
  }

  const formatDate = (date) => {
    if (!date) return 'Not available'

    const parsedDate = new Date(date)

    if (Number.isNaN(parsedDate.getTime())) return 'Not available'

    return parsedDate.toLocaleDateString()
  }

  if (loading) {
    return (
      <div className="lecturer-loading">
        <h2>Loading Lecturer Dashboard...</h2>
      </div>
    )
  }

  if (error) {
    return (
      <div className="lecturer-error">
        <h2>Unable to load dashboard</h2>
        <p>{error}</p>
        <button onClick={fetchData}>Try Again</button>
      </div>
    )
  }

  return (
    <div className="lecturer-dashboard">
      <header className="lecturer-header">
        <div>
          <h1>Fund<span>Track</span></h1>
          <p>Lecturer Dashboard</p>
        </div>

        <div className="lecturer-header-actions">
          <Link to="/">Home</Link>
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="lecturer-main">
        <section className="lecturer-welcome">
          <div>
            <h2>
              Welcome, {dashboard?.full_name || 'Lecturer'}!
            </h2>
            <p>
              Review student project submissions and manage their
              project status.
            </p>
          </div>

          <button className="refresh-button" onClick={fetchData}>
            Refresh Projects
          </button>
        </section>

        <section className="lecturer-stats">
          <div className="lecturer-stat-card">
            <h3>Total Projects</h3>
            <p>{projects.length}</p>
          </div>

          <div className="lecturer-stat-card">
            <h3>Under Review</h3>
            <p>
              {projects.filter(
                (project) => project.status === 'under_review'
              ).length}
            </p>
          </div>

          <div className="lecturer-stat-card">
            <h3>Approved</h3>
            <p>
              {projects.filter(
                (project) => project.status === 'approved'
              ).length}
            </p>
          </div>

          <div className="lecturer-stat-card">
            <h3>Rejected</h3>
            <p>
              {projects.filter(
                (project) => project.status === 'rejected'
              ).length}
            </p>
          </div>
        </section>

        <section className="lecturer-project-section">
          <div className="lecturer-section-heading">
            <div>
              <h2>Student Project Submissions</h2>
              <p>View submissions and update their review status.</p>
            </div>

            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              <option value="all">All Projects</option>
              <option value="submitted">Submitted</option>
              <option value="under_review">Under Review</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="lecturer-empty">
              <h3>No projects found</h3>
              <p>There are no projects in this category yet.</p>
            </div>
          ) : (
            <div className="lecturer-project-grid">
              {filteredProjects.map((project) => (
                <article
                  className="lecturer-project-card"
                  key={project.id}
                >
                  <div className="lecturer-project-top">
                    <span className="project-id">
                      Project #{project.id}
                    </span>

                    <span
                      className={`project-status ${project.status || 'submitted'}`}
                    >
                      {statusLabel(project.status)}
                    </span>
                  </div>

                  <h3>
                    {project.project_title || 'Untitled Project'}
                  </h3>

                  <p className="project-description">
                    {project.problem_statement ||
                      project.project_description ||
                      'No project description provided.'}
                  </p>

                  <div className="lecturer-project-info">
                    <p>
                      <strong>Domain:</strong>{' '}
                      {project.domain || 'Not provided'}
                    </p>

                    <p>
                      <strong>Submitted:</strong>{' '}
                      {formatDate(project.submitted_at)}
                    </p>

                    <p>
                      <strong>Academic Year:</strong>{' '}
                      {project.academic_year || 'Not provided'}
                    </p>
                  </div>

                  <button
                    className="view-project-button"
                    onClick={() => openProjectDetails(project)}
                  >
                    View Project Details
                  </button>

                  <div className="lecturer-status-actions">
                    <label>Update Status</label>

                    <select
                      value={project.status === 'submitted' ? '' : project.status || ''}
                      disabled={updatingId === project.id}
                      onChange={(event) =>
                        updateStatus(project.id, event.target.value)
                      }
                    >
                      <option value="" disabled>
                        Select Status
                      </option>
                      <option value="under_review">Under Review</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  {updatingId === project.id && (
                    <p className="updating-message">
                      Updating status...
                    </p>
                  )}

                  {project.lecturer_remarks && (
                    <p className="saved-remarks-preview">
                      <strong>Lecturer Remarks:</strong>{' '}
                      {project.lecturer_remarks}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedProject && (
        <div
          className="lecturer-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="lecturer-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lecturer-modal-header">
              <h2>Project Details</h2>
              <button onClick={() => setSelectedProject(null)}>
                ×
              </button>
            </div>

            <h3>
              {selectedProject.project_title || 'Untitled Project'}
            </h3>

            <div className="lecturer-detail-list">
              <p><strong>Project ID:</strong> {selectedProject.id}</p>
              <p><strong>Problem Statement:</strong> {selectedProject.problem_statement || 'Not provided'}</p>
              <p><strong>Description:</strong> {selectedProject.project_description || 'Not provided'}</p>
              <p><strong>Domain:</strong> {selectedProject.domain || 'Not provided'}</p>
              <p><strong>Proposed Solution:</strong> {selectedProject.proposed_solution || 'Not provided'}</p>
              <p><strong>Innovation:</strong> {selectedProject.innovation || 'Not provided'}</p>
              <p><strong>Expected Outcome:</strong> {selectedProject.expected_outcome || 'Not provided'}</p>
              <p><strong>Technologies:</strong> {selectedProject.technologies || 'Not provided'}</p>
              <p><strong>Academic Year:</strong> {selectedProject.academic_year || 'Not provided'}</p>
              <p><strong>Project Type:</strong> {selectedProject.project_type || 'Not provided'}</p>
              <p><strong>Team Members:</strong> {selectedProject.team_members ?? 'Not provided'}</p>
              <p><strong>Guide Name:</strong> {selectedProject.guide_name || 'Not provided'}</p>
              <p><strong>Guide Email:</strong> {selectedProject.guide_email || 'Not provided'}</p>
              <p><strong>Guide Department:</strong> {selectedProject.guide_department || 'Not provided'}</p>
              <p><strong>Status:</strong> {statusLabel(selectedProject.status)}</p>
              <p><strong>Submitted:</strong> {formatDate(selectedProject.submitted_at)}</p>
            </div>

            <div className="lecturer-remarks-section">
              <h3>Lecturer Remarks / Feedback</h3>

              <textarea
                value={remarksText}
                onChange={(event) => setRemarksText(event.target.value)}
                placeholder="Enter your feedback for this student project..."
                rows={5}
                style={{
                  width: '100%',
                  padding: '12px',
                  marginTop: '10px',
                  marginBottom: '12px',
                  border: '1px solid #ccc',
                  borderRadius: '8px',
                  fontSize: '15px',
                  resize: 'vertical',
                  boxSizing: 'border-box',
                }}
              />

              <button
                className="save-remarks-button"
                onClick={saveRemarks}
                disabled={savingRemarks}
                style={{
                  padding: '12px 20px',
                  border: 'none',
                  borderRadius: '8px',
                  backgroundColor: '#3478db',
                  color: '#fff',
                  cursor: savingRemarks ? 'not-allowed' : 'pointer',
                  opacity: savingRemarks ? 0.7 : 1,
                }}
              >
                {savingRemarks ? 'Saving...' : 'Save Remarks'}
              </button>

              {selectedProject.lecturer_remarks && (
                <p style={{ marginTop: '12px' }}>
                  <strong>Previously Saved Remarks:</strong>{' '}
                  {selectedProject.lecturer_remarks}
                </p>
              )}
            </div>

            <button
              className="close-modal-button"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default LecturerDashboard
