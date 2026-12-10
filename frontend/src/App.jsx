
import { Routes, Route, Link } from 'react-router-dom'

import StudentLogin from './pages/StudentLogin'
import LecturerLogin from './pages/LecturerLogin'
import StudentRegister from './pages/StudentRegister'
import StudentDashboard from './pages/StudentDashboard'
import LecturerDashboard from './pages/LecturerDashboard'
import ProjectSubmission from './pages/ProjectSubmission'
import MyProjects from './pages/MyProjects'
import StudentProfile from './pages/StudentProfile'
import FundingEligibility from './pages/FundingEligibility'
import AssessmentHistory from './pages/AssessmentHistory'

import './App.css'

function Home() {
  return (
    <div className="app">

      {/* Navigation Bar */}
      <nav className="navbar">
        <h2>
          Fund<span>Track</span>
        </h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <a href="#about">About</a>
          <a href="#features">Features</a>
        </div>

        <Link to="/student-login" className="login-btn">
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">

          <h1>
            Empowering Student Projects
            <span> Through Government Funding</span>
          </h1>

          <p>
            A centralized platform to assess student major projects
            against government funding schemes and identify
            potential funding opportunities.
          </p>

          <div className="hero-buttons">
            <Link to="/student-login" className="primary-btn">
              Student Login
            </Link>

            <Link to="/lecturer-login" className="secondary-btn">
              Lecturer Login
            </Link>
          </div>

        </div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <h2>About Our Platform</h2>

        <p>
          Our platform helps colleges evaluate student projects
          using predefined government funding eligibility criteria.
          It simplifies project assessment and helps lecturers
          identify potentially eligible projects.
        </p>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <h2>Our Features</h2>

        <div className="features-container">

          <div className="feature-card">
            <h3>Project Submission</h3>
            <p>
              Students can submit their major project details
              through a simple online form.
            </p>
          </div>

          <div className="feature-card">
            <h3>Eligibility Assessment</h3>
            <p>
              Evaluate projects against predefined
              government funding criteria.
            </p>
          </div>

          <div className="feature-card">
            <h3>Matching Percentage</h3>
            <p>
              View project matching scores and identify
              missing eligibility requirements.
            </p>
          </div>

          <div className="feature-card">
            <h3>Lecturer Dashboard</h3>
            <p>
              Manage submissions, shortlist projects
              and record remarks.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>
          © 2026 FundTrack | Government Funding Eligibility
          Assessment System
        </p>
      </footer>

    </div>
  )
}

// Main Application
function App() {
  return (
    <Routes>

      {/* Home Page */}
      <Route
        path="/"
        element={<Home />}
      />

      {/* Student Login */}
      <Route
        path="/student-login"
        element={<StudentLogin />}
      />

      {/* Lecturer Login */}
      <Route
        path="/lecturer-login"
        element={<LecturerLogin />}
      />

      {/* Student Registration */}
      <Route
        path="/student-register"
        element={<StudentRegister />}
      />

      {/* Student Dashboard */}
      <Route
        path="/student-dashboard"
        element={<StudentDashboard />}
      />

      {/* Lecturer Dashboard */}
      <Route
        path="/lecturer-dashboard"
        element={<LecturerDashboard />}
      />

      {/* Project Submission */}
      <Route
        path="/project-submission"
        element={<ProjectSubmission />}
      />

      {/* My Project Submissions */}
      <Route
        path="/my-projects"
        element={<MyProjects />}
      />

      {/* Student Profile */}
      <Route
        path="/student-profile"
        element={<StudentProfile />}
      />

      {/* Funding Eligibility */}
      <Route
        path="/funding-eligibility"
        element={<FundingEligibility />}
      />

      {/* Assessment History */}
      <Route
        path="/assessment-history"
        element={<AssessmentHistory />}
      />

    </Routes>
  )
}

export default App
