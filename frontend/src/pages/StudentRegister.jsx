
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './StudentRegister.css'

function StudentRegister() {
  const [formData, setFormData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    department: '',
    semester: '',
    password: '',
    confirmPassword: '',
  })

  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMessage('')
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match. Please try again.')
      return
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          full_name: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: 'student',
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Registration failed. Please check your details.'
        )
      }

      // Save additional student details locally.
      localStorage.setItem('studentName', data.full_name)
      localStorage.setItem('studentId', formData.studentId)
      localStorage.setItem('studentEmail', data.email)
      localStorage.setItem('studentDepartment', formData.department)
      localStorage.setItem('studentSemester', formData.semester)

      setMessage('Registration successful! Your account has been created.')

      setFormData({
        fullName: '',
        studentId: '',
        email: '',
        department: '',
        semester: '',
        password: '',
        confirmPassword: '',
      })
    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">

        <h2>Student Registration</h2>

        <p>Create your student account to get started.</p>

        {error && (
          <div className="form-message error">
            {error}
          </div>
        )}

        {message && (
          <div className="form-message success">
            {message}
            <br />
            <Link to="/student-profile">
              View Your Profile
            </Link>
          </div>
        )}

        <form onSubmit={handleSubmit}>

          <div className="register-form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-form-group">
            <label>Student ID</label>
            <input
              type="text"
              name="studentId"
              placeholder="Enter your student ID"
              value={formData.studentId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-form-group">
            <label>College Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your college email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-form-group">
            <label>Department / Branch</label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select your department
              </option>
              <option value="CSE">Computer Science Engineering</option>
              <option value="ISE">Information Science Engineering</option>
              <option value="ECE">Electronics and Communication</option>
              <option value="EEE">Electrical and Electronics</option>
              <option value="ME">Mechanical Engineering</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="register-form-group">
            <label>Semester</label>
            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                Select semester
              </option>
              <option value="5">5th Semester</option>
              <option value="6">6th Semester</option>
              <option value="7">7th Semester</option>
              <option value="8">8th Semester</option>
            </select>
          </div>

          <div className="register-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              minLength="8"
              required
            />
          </div>

          <div className="register-form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>

        </form>

        <p className="login-link">
          Already have an account?{' '}
          <Link to="/student-login">
            Login here
          </Link>
        </p>

      </div>
    </div>
  )
}

export default StudentRegister
