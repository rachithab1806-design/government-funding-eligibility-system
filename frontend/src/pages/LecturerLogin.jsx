
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LecturerLogin.css'

function LecturerLogin() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    setError('')
    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed.')
      }

      // Check lecturer role
      if (data.user?.role !== 'lecturer') {
        throw new Error(
          'Access denied. Please use an authorized lecturer account.'
        )
      }

      // Store lecturer login information
      localStorage.setItem('accessToken', data.access_token)
      localStorage.setItem('lecturerName', data.user.full_name)
      localStorage.setItem('lecturerEmail', data.user.email)

      // Navigate to lecturer dashboard
      navigate('/lecturer-dashboard')

    } catch (err) {
      setError(err.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-container">

        <h2>Lecturer Login</h2>

        <p>Welcome back! Login to your lecturer account.</p>

        <form onSubmit={handleLogin}>

          <div className="form-group">
            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your official email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <p className="error-message" role="alert">
              {error}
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
          Authorized lecturers only
        </p>

      </div>
    </div>
  )
}

export default LecturerLogin
