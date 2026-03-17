import React from "react"
import { NavLink } from "react-router-dom"

function Sidebar() {
  const linkStyle = {
    display: 'block',
    padding: '12px 20px',
    color: 'var(--text-main)',
    textDecoration: 'none',
    borderRadius: '8px',
    marginBottom: '8px',
    transition: 'background 0.3s ease'
  }

  const activeStyle = {
    ...linkStyle,
    background: 'rgba(123, 97, 255, 0.2)',
    borderLeft: '4px solid var(--primary-color)'
  }

  return (
    <div className="glass-panel" style={{
      width: '260px',
      height: 'calc(100vh - 40px)',
      padding: '24px',
      position: 'sticky',
      top: '20px',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '40px', color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span>🎓</span> Studify
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <NavLink to="/" style={({ isActive }) => isActive ? activeStyle : linkStyle}>
          Dashboard
        </NavLink>
        <NavLink to="/students" style={({ isActive }) => isActive ? activeStyle : linkStyle}>
          Manage Students
        </NavLink>
        <NavLink to="/add" style={({ isActive }) => isActive ? activeStyle : linkStyle}>
          Add Student
        </NavLink>
      </nav>
      
      <div style={{ marginTop: 'auto', padding: '20px', background: 'rgba(255,126,219,0.1)', borderRadius: '12px', textAlign: 'center' }}>
        <p style={{ fontSize: '14px', marginBottom: '10px' }}>Go Premium</p>
        <button className="glass-button" style={{ width: '100%', padding: '8px' }}>Upgrade</button>
      </div>
    </div>
  )
}

export default Sidebar