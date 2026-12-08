
import { Link } from 'react-router-dom'
import './StudentProfile.css'

function StudentProfile() {
  const student = {
    fullName: localStorage.getItem('studentName') || 'Student Name',
    studentId: localStorage.getItem('studentId') || 'Not available',
    email: localStorage.getItem('studentEmail') || 'Not available',
    department: localStorage.getItem('studentDepartment') || 'Not available',
    semester: localStorage.getItem('studentSemester') || 'Not available',
  }

  return (
    <div className="profile-page">

      <nav className="profile-navbar">
        <h2>Fund<span>Track</span></h2>

        <div>
          <Link to="/student-dashboard">Dashboard</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <main className="profile-content">

        <h1>My Profile</h1>
        <p className="profile-subtitle">
          View your student account information.
        </p>

        <div className="profile-card">

          <div className="profile-avatar">
            {student.fullName.charAt(0).toUpperCase()}
          </div>

          <h2>{student.fullName}</h2>
          <p className="profile-role">Student Account</p>

          <div className="profile-information">

            <div className="profile-field">
              <label>Full Name</label>
              <p>{student.fullName}</p>
            </div>

            <div className="profile-field">
              <label>Student ID</label>
              <p>{student.studentId}</p>
            </div>

            <div className="profile-field">
              <label>College Email</label>
              <p>{student.email}</p>
            </div>

            <div className="profile-field">
              <label>Department / Branch</label>
              <p>{student.department}</p>
            </div>

            <div className="profile-field">
              <label>Semester</label>
              <p>{student.semester}</p>
            </div>

          </div>

          <Link
            to="/student-dashboard"
            className="profile-back-button"
          >
            Back to Dashboard
          </Link>

        </div>

      </main>
    </div>
  )
}

export default StudentProfile
