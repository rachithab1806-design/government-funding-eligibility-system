
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './StudentLogin.css'

function StudentLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (event) => {
    event.preventDefault()
    setMessage('')
    setLoading(true)

    try {
      const response = await fetch('http://127.0.0.1:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          typeof data.detail === 'string'
            ? data.detail
            : 'Login failed. Please check your credentials.'
        )
      }

      if (data.user.role !== 'student') {
        throw new Error('This account is not registered as a student.')
      }

      // Save authentication details
      localStorage.setItem('accessToken', data.access_token)
      localStorage.setItem('studentName', data.user.full_name)
      localStorage.setItem('studentEmail', data.user.email)

      setMessage('Login successful!')

      navigate('/student-dashboard')
    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Student Login</h2>

        <p>Welcome back! Login to your student account.</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {message && (
            <p className="login-message" role="alert">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="register-text">
          Don't have an account?{' '}
          <Link to="/student-register">
            Register here
          </Link>
        </p>
      </div>
    </div>
  )
}

export default StudentLogin
