import React, { useState, useEffect } from "react"
import { jsPDF } from "jspdf"
import autoTable from "jspdf-autotable"

function Attendance() {
  const [students, setStudents] = useState([])
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [attendance, setAttendance] = useState({})

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || []
    setStudents(data)
    
    // Load attendance for the selected date if exists
    const storedAttendance = JSON.parse(localStorage.getItem(`attendance_${date}`)) || {}
    // Initialize default if new
    if (Object.keys(storedAttendance).length === 0) {
      const initial = {}
      data.forEach(s => initial[s.roll] = "Present")
      setAttendance(initial)
    } else {
      setAttendance(storedAttendance)
    }
  }, [date])

  const handleStatusChange = (roll, status) => {
    setAttendance(prev => ({ ...prev, [roll]: status }))
  }

  const saveAttendance = () => {
    localStorage.setItem(`attendance_${date}`, JSON.stringify(attendance))
    alert("Attendance saved successfully for " + date)
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.text(`Attendance Report - ${date}`, 14, 20)
    
    const tableColumn = ["Roll No", "Name", "Course", "Status"]
    const tableRows = students.map(s => [
      s.roll,
      s.name,
      s.course,
      attendance[s.roll] || 'Present'
    ])
    
    autoTable(doc, { head: [tableColumn], body: tableRows, startY: 30 })
    doc.save(`Attendance_${date}.pdf`)
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '24px', margin: 0 }}>Attendance Tracker</h2>
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)' }}>Date:</span>
            <input 
              type="date" 
              className="glass-input" 
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={{ width: '150px' }}
            />
            <button className="glass-button" onClick={saveAttendance} style={{ background: 'linear-gradient(135deg, #38ef7d, #11998e)' }}>
              Save Attendance
            </button>
            <button className="glass-button" onClick={exportPDF}>
              Export Report
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Roll No</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Student Name</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Course</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, index) => (
                <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s', ':hover': { background: 'rgba(255,255,255,0.05)' } }}>
                  <td style={{ padding: '16px', fontWeight: '500' }}>{s.roll}</td>
                  <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={s.image || `https://ui-avatars.com/api/?name=${s.name}&background=7B61FF&color=fff`}
                      alt="avatar"
                      style={{ width: '30px', height: '30px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    {s.name}
                  </td>
                  <td style={{ padding: '16px' }}>{s.course}</td>
                  <td style={{ padding: '16px', textAlign: 'center' }}>
                    <div style={{ display: 'inline-flex', background: 'rgba(0,0,0,0.2)', borderRadius: '20px', padding: '4px' }}>
                      <button 
                        onClick={() => handleStatusChange(s.roll, 'Present')}
                        style={{ 
                          padding: '6px 12px', 
                          borderRadius: '16px', 
                          border: 'none', 
                          cursor: 'pointer',
                          background: attendance[s.roll] === 'Present' ? '#38ef7d' : 'transparent',
                          color: attendance[s.roll] === 'Present' ? '#000' : 'var(--text-muted)',
                          fontWeight: attendance[s.roll] === 'Present' ? 'bold' : 'normal',
                          transition: 'all 0.3s'
                        }}>
                        Present
                      </button>
                      <button 
                        onClick={() => handleStatusChange(s.roll, 'Absent')}
                        style={{ 
                          padding: '6px 12px', 
                          borderRadius: '16px', 
                          border: 'none', 
                          cursor: 'pointer',
                          background: attendance[s.roll] === 'Absent' ? '#ff6ec4' : 'transparent',
                          color: attendance[s.roll] === 'Absent' ? '#fff' : 'var(--text-muted)',
                          fontWeight: attendance[s.roll] === 'Absent' ? 'bold' : 'normal',
                          transition: 'all 0.3s'
                        }}>
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No students found to mark attendance.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Attendance
