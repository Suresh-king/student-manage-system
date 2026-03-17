import React, { useState } from "react"
import { useNavigate, Link } from "react-router-dom"

function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    
    const storedUserStr = localStorage.getItem("studifyUser")
    const storedUser = storedUserStr ? JSON.parse(storedUserStr) : null

    // Mock login for now
    if (email === "admin@studify.com" && password === "123456") {
      localStorage.setItem("login", "true")
      localStorage.setItem("userEmail", email)
      localStorage.setItem("userRole", "admin")
      navigate("/")
    } else if (storedUser && email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("login", "true")
      localStorage.setItem("userEmail", email)
      localStorage.setItem("userRole", "user")
      navigate("/")
    } else {
      alert("Invalid Login. Use admin@studify.com / 123456 or register a new account.")
    }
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
        <h2 style={{ marginBottom:('24px'), fontSize:('28px'), fontWeight: '600' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom:('32px') }}>Sign in to Studify Dashboard</p>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Off-screen inputs to trick Chrome's aggressive autofill (display: none is ignored) */}
          <div style={{ position: 'absolute', opacity: 0, zIndex: -9999, pointerEvents: 'none' }}>
            <input type="text" name="fakeusernameremembered" tabIndex={-1} autoComplete="off" />
            <input type="password" name="fakepasswordremembered" tabIndex={-1} autoComplete="off" />
          </div>
          
          <input
            type="email"
            name="user_email_auth"
            id="user_email_auth"
            className="glass-input"
            placeholder="Email Address"
            value={email}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
            required
          />
          <button type="submit" className="glass-button" style={{ marginTop: '10px', width: '100%' }}>
            Login
          </button>
        </form>

        <p style={{ marginTop: '24px', color: 'var(--text-muted)' }}>
          Don't have an account? <Link to="/register" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Register here</Link>
        </p>
      </div>
    </div>
  )
}

export default Login