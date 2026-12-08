
import { Link } from 'react-router-dom'
import './StudentDashboard.css'

function StudentDashboard() {
  return (
    <div className="dashboard-page">

      {/* Navigation Bar */}
      <nav className="dashboard-navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div>
          <span>Student Dashboard</span>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <main className="dashboard-content">

        {/* Welcome Section */}
        <section className="welcome-section">
          <h1>Welcome, Student!</h1>

          <p>
            Manage your major projects and explore potential
            government funding opportunities.
          </p>
        </section>

        {/* Dashboard Cards */}
        <section className="dashboard-cards">

          {/* Submit Project */}
          <div className="dashboard-card">
            <h3>Submit New Project</h3>

            <p>
              Submit your major project details for funding
              eligibility assessment.
            </p>

            <Link
              to="/project-submission"
              className="dashboard-button"
            >
              Submit Project
            </Link>
          </div>

          {/* My Projects */}
          <div className="dashboard-card">
            <h3>My Project Submissions</h3>

            <p>
              View and manage your previously submitted projects.
            </p>

            <Link
              to="/my-projects"
              className="dashboard-button"
            >
              View Projects
            </Link>
          </div>

          {/* Funding Eligibility */}
          <div className="dashboard-card">
            <h3>Funding Eligibility Status</h3>

            <p>
              Check your project assessment results and
              matching percentage.
            </p>

            <Link
              to="/funding-eligibility"
              className="dashboard-button"
            >
              View Status
            </Link>
          </div>

          {/* Student Profile */}
          <div className="dashboard-card">
            <h3>My Profile</h3>

            <p>
              View and manage your student account details.
            </p>

            <Link
              to="/student-profile"
              className="dashboard-button"
            >
              View Profile
            </Link>
          </div>

        </section>

      </main>

    </div>
  )
}

export default StudentDashboard
