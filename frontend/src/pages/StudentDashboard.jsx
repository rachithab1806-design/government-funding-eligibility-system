
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './StudentDashboard.css'

function StudentDashboard() {
  const navigate = useNavigate()

  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchDashboard = async () => {
      const token = localStorage.getItem('accessToken')

      if (!token) {
        navigate('/student-login')
        return
      }

      try {
        const response = await fetch(
          'http://127.0.0.1:8000/student/dashboard',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const data = await response.json()

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('accessToken')
          navigate('/student-login')
          return
        }

        if (!response.ok) {
          throw new Error(data.detail || 'Unable to load dashboard.')
        }

        setStudent(data)
      } catch (err) {
        setError(err.message || 'Unable to connect to the server.')
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [navigate])

  const handleLogout = () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('studentName')
    localStorage.removeItem('studentEmail')
    navigate('/')
  }

  if (loading) {
    return <p>Loading dashboard...</p>
  }

  if (error) {
    return <p role="alert">{error}</p>
  }

  return (
    <div className="dashboard-page">
      <nav className="dashboard-navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div>
          <span>Student Dashboard</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="dashboard-content">
        <section className="welcome-section">
          <h1>Welcome, {student?.name || 'Student'}!</h1>

          <p>
            Manage your major projects and explore potential
            government funding opportunities.
          </p>
        </section>

        <section className="dashboard-cards">
          <div className="dashboard-card">
            <h3>Submit New Project</h3>
            <p>
              Submit your major project details for funding
              eligibility assessment.
            </p>
            <Link to="/project-submission" className="dashboard-button">
              Submit Project
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>My Project Submissions</h3>
            <p>
              View and manage your previously submitted projects.
            </p>
            <Link to="/my-projects" className="dashboard-button">
              View Projects
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>Funding Eligibility Status</h3>
            <p>
              Check your project assessment results and
              matching percentage.
            </p>
            <Link to="/funding-eligibility" className="dashboard-button">
              View Status
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>Assessment History</h3>
            <p>
              View your previous funding eligibility assessments
              and their detailed results.
            </p>
            <Link to="/assessment-history" className="dashboard-button">
              View History
            </Link>
          </div>

          <div className="dashboard-card">
            <h3>My Profile</h3>
            <p>
              View and manage your student account details.
            </p>
            <Link to="/student-profile" className="dashboard-button">
              View Profile
            </Link>
          </div>
        </section>
      </main>
    </div>
  )
}

export default StudentDashboard
