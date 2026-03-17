import React, { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Register() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()
    const user = { name, email, password }
    localStorage.setItem("studifyUser", JSON.stringify(user))
    alert("Registration Successful. Please Login.")
    navigate("/login")
  }

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      width: '100%',
      padding: '20px'
    }}>
      <div className="glass-panel" style={{
        maxWidth: '400px',
        width: '100%',
        padding: '40px',
        textAlign: 'center'
      }}>
        <h2 style={{ marginBottom:('24px'), fontSize:('28px'), fontWeight: '600' }}>Create Account</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom:('32px') }}>Join Studify to manage students</p>
        
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Off-screen inputs to trick Chrome's aggressive autofill (display: none is ignored) */}
          <div style={{ position: 'absolute', opacity: 0, zIndex: -9999, pointerEvents: 'none' }}>
            <input type="text" name="fakeusernameremembered" tabIndex={-1} autoComplete="off" />
            <input type="password" name="fakepasswordremembered" tabIndex={-1} autoComplete="off" />
          </div>

          <input
            type="text"
            className="glass-input"
            placeholder="Full Name"
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            name="user_email_auth"
            id="user_email_auth"
            className="glass-input"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="new-password"
            required
          />
          <input
            type="password"
            name="user_secret_auth"
            id="user_secret_auth"
            className="glass-input"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <button type="submit" className="glass-button" style={{ marginTop: '10px', width: '100%' }}>
            Register
          </button>
        </form>

        <p style={{ marginTop: '24px', color: 'var(--text-muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Login here</Link>
        </p>
      </div>
    </div>
  )
}

export default Register