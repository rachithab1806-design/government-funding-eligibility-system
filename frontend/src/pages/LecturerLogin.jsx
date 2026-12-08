
import './LecturerLogin.css'

function LecturerLogin() {
  return (
    <div className="login-page">

      <div className="login-container">

        <h2>Lecturer Login</h2>

        <p>Welcome back! Login to your lecturer account.</p>

        <form>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your official email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="login-submit">
            Login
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
