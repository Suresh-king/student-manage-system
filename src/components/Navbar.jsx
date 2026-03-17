import React from "react"
import { useNavigate } from "react-router-dom"

function Navbar() {
  const navigate = useNavigate()
  const email = localStorage.getItem("userEmail") || "User"
  const avatar = `https://ui-avatars.com/api/?name=${email}&background=7B61FF&color=fff`

  const logout = () => {
    localStorage.removeItem("login")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userRole")
    navigate("/login")
  }

  return (
    <div className="glass-panel" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 24px',
      marginBottom: '24px',
      borderRadius: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <input 
          type="text" 
          placeholder="Search..." 
          className="glass-input"
          style={{ width: '250px', padding: '8px 16px' }}
        />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ cursor: 'pointer', fontSize: '20px' }}>🔔</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontWeight: '500' }}>{email}</span>
          <img src={avatar} alt="profile" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
        </div>
        <button onClick={logout} className="glass-button" style={{ padding: '8px 16px', fontSize: '14px' }}>
          Logout
        </button>
      </div>
    </div>
  )
}

export default Navbar