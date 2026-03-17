import React from "react"
import { useParams, useNavigate } from "react-router-dom"
import { jsPDF } from "jspdf"

function ViewStudent() {
  const { id } = useParams()
  const navigate = useNavigate()

  const students = JSON.parse(localStorage.getItem("students")) || []
  const student = students.find((s) => s.roll.toString() === id)

  if (!student) {
    return <div style={{ padding: '20px', color: 'red' }}>Student not found.</div>
  }

  const avatar = student.image || `https://ui-avatars.com/api/?name=${student.name}&background=7B61FF&color=fff`

  const downloadPDF = () => {
    const doc = new jsPDF()
    doc.text("Student Details - Studify", 20, 20)
    
    doc.setFontSize(12)
    doc.text(`Name: ${student.name}`, 20, 40)
    doc.text(`Roll: ${student.roll}`, 20, 50)
    doc.text(`Course: ${student.course}`, 20, 60)
    doc.text(`Email: ${student.email}`, 20, 70)
    doc.text(`Phone: ${student.phone}`, 20, 80)
    doc.text(`Father: ${student.father}`, 20, 90)
    doc.text(`Father Occupation: ${student.fatherJob}`, 20, 100)
    doc.text(`Mother: ${student.mother}`, 20, 110)
    doc.text(`Mother Occupation: ${student.motherJob}`, 20, 120)
    
    doc.save(`${student.name}_details.pdf`)
  }

  return (
    <div style={{ padding: '20px' }}>
      <button className="glass-button" style={{ marginBottom: '20px', background: 'transparent', color: '#fff' }} onClick={() => navigate("/students")}>
        ⬅ Back to Students
      </button>

      <div className="glass-panel" style={{ maxWidth: '600px', margin: '0 auto', overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(135deg, rgba(123, 97, 255, 0.4), rgba(255, 126, 219, 0.4))', padding: '40px 20px', textAlign: 'center' }}>
          <img src={avatar} alt="student" style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid rgba(255,255,255,0.2)', objectFit: 'cover', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '28px', margin: '0 0 8px 0' }}>{student.name}</h2>
          <span style={{ background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px', fontSize: '14px' }}>Roll: {student.roll}</span>
        </div>

        <div style={{ padding: '32px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Course</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.course}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Gender</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.gender}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Email</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.email}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Phone</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.phone}</span>
            </div>
          </div>

          <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '8px', marginBottom: '16px', fontSize: '18px' }}>Parent Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Father's Name</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.father}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Father's Occupation</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.fatherJob}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Mother's Name</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.mother}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>Mother's Occupation</span>
              <span style={{ fontSize: '16px', fontWeight: '500' }}>{student.motherJob}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <button className="glass-button" style={{ flex: 1, background: 'transparent', border: '1px solid #38ef7d', color: '#38ef7d' }} onClick={() => navigate(`/edit/${id}`)}>
              Edit Details
            </button>
            <button className="glass-button" style={{ flex: 1 }} onClick={downloadPDF}>
              Download PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ViewStudent