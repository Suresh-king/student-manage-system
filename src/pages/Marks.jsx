import React, { useState, useEffect } from "react"
import { jsPDF } from "jspdf"
import autoTable from "jspdf-autotable"

function Marks() {
  const [students, setStudents] = useState([])
  const [selectedExam, setSelectedExam] = useState("Midterm")
  const [marks, setMarks] = useState({})

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || []
    setStudents(data)
    
    // Load marks for the selected exam if exists
    const storedMarks = JSON.parse(localStorage.getItem(`marks_${selectedExam}`)) || {}
    setMarks(storedMarks)
  }, [selectedExam])

  const handleMarkChange = (roll, subject, value) => {
    setMarks(prev => ({
      ...prev,
      [roll]: {
        ...(prev[roll] || {}),
        [subject]: value
      }
    }))
  }

  const saveMarks = () => {
    localStorage.setItem(`marks_${selectedExam}`, JSON.stringify(marks))
    alert("Marks saved successfully for " + selectedExam)
  }

  const exportPDF = () => {
    const doc = new jsPDF()
    doc.text(`Marks Report - ${selectedExam}`, 14, 20)
    
    const tableColumn = ["Roll No", "Name", "Math", "Science", "English", "Total"]
    const tableRows = students.map(s => {
      const stuMarks = marks[s.roll] || {}
      const m = Number(stuMarks.math || 0)
      const sc = Number(stuMarks.science || 0)
      const e = Number(stuMarks.english || 0)
      const total = m + sc + e
      
      return [s.roll, s.name, stuMarks.math || '-', stuMarks.science || '-', stuMarks.english || '-', total]
    })
    
    autoTable(doc, { head: [tableColumn], body: tableRows, startY: 30 })
    doc.save(`Marks_${selectedExam}.pdf`)
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '24px', margin: 0 }}>Marks Entry</h2>
          
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--text-muted)' }}>Exam:</span>
            <select 
              className="glass-input" 
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              style={{ width: '150px', backgroundColor: 'rgba(0,0,0,0.2)' }}
            >
              <option value="Midterm">Midterm</option>
              <option value="Finals">Finals</option>
              <option value="Assignment 1">Assignment 1</option>
              <option value="Assignment 2">Assignment 2</option>
            </select>
            <button className="glass-button" onClick={saveMarks} style={{ background: 'linear-gradient(135deg, #7b61ff, #00c6ff)' }}>
              Save Marks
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
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>Math</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>Science</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>English</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'center' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, index) => {
                const stuMarks = marks[s.roll] || {}
                const total = (Number(stuMarks.math) || 0) + (Number(stuMarks.science) || 0) + (Number(stuMarks.english) || 0)
                
                return (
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
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <input 
                        type="number" 
                        className="glass-input" 
                        style={{ width: '70px', padding: '6px', textAlign: 'center' }} 
                        placeholder="--"
                        value={stuMarks.math || ""}
                        onChange={(e) => handleMarkChange(s.roll, 'math', e.target.value)}
                        max="100" min="0" 
                      />
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <input 
                        type="number" 
                        className="glass-input" 
                        style={{ width: '70px', padding: '6px', textAlign: 'center' }} 
                        placeholder="--"
                        value={stuMarks.science || ""}
                        onChange={(e) => handleMarkChange(s.roll, 'science', e.target.value)}
                        max="100" min="0" 
                      />
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center' }}>
                      <input 
                        type="number" 
                        className="glass-input" 
                        style={{ width: '70px', padding: '6px', textAlign: 'center' }} 
                        placeholder="--"
                        value={stuMarks.english || ""}
                        onChange={(e) => handleMarkChange(s.roll, 'english', e.target.value)}
                        max="100" min="0" 
                      />
                    </td>
                    <td style={{ padding: '16px', textAlign: 'center', fontWeight: 'bold', color: 'var(--secondary-color)' }}>
                      {total}
                    </td>
                  </tr>
                )
              })}
              {students.length === 0 && (
                <tr>
                  <td colSpan="6" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No students found to enter marks.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Marks
