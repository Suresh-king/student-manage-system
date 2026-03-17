import React, { useState } from "react"
import { useNavigate } from "react-router-dom"

function AddStudent() {
  const navigate = useNavigate()
  const [student, setStudent] = useState({
    name: "", roll: "", gender: "", course: "", email: "", phone: "",
    father: "", fatherJob: "", mother: "", motherJob: "", image: ""
  })
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value })
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()
    reader.onloadend = () => setStudent({ ...student, image: reader.result })
    if (file) reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!student.name || !student.roll) {
      setError("Please fill required fields (Name and Roll)")
      return
    }
    const oldStudents = JSON.parse(localStorage.getItem("students")) || []
    oldStudents.push(student)
    localStorage.setItem("students", JSON.stringify(oldStudents))
    alert("Student Added Successfully")
    navigate("/students")
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '28px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
          Add New Student
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Full Name *</label>
              <input name="name" className="glass-input" placeholder="Enter full name" onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Roll Number *</label>
              <input name="roll" className="glass-input" placeholder="Enter roll number" onChange={handleChange} required />
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Gender</label>
              <select name="gender" className="glass-input" onChange={handleChange} style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Course</label>
              <input list="courses" name="course" className="glass-input" placeholder="Select or type course" onChange={handleChange} />
              <datalist id="courses">
                <option value="BCA" />
                <option value="BSc Computer Science" />
                <option value="BE CSE" />
                <option value="BE IT" />
                <option value="BCom" />
              </datalist>
            </div>

            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Email Address</label>
              <input type="email" name="email" className="glass-input" placeholder="student@example.com" onChange={handleChange} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Phone Number</label>
              <input name="phone" className="glass-input" placeholder="+91 xxxxxxxxxx" onChange={handleChange} />
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Parent Details</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Father's Name</label>
                  <input name="father" className="glass-input" placeholder="Enter father's name" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Father's Occupation</label>
                  <input list="occupation" name="fatherJob" className="glass-input" placeholder="Select occupation" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Mother's Name</label>
                  <input name="mother" className="glass-input" placeholder="Enter mother's name" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Mother's Occupation</label>
                  <input list="occupation" name="motherJob" className="glass-input" placeholder="Select occupation" onChange={handleChange} />
                </div>
                <datalist id="occupation">
                  <option value="Business" />
                  <option value="Teacher" />
                  <option value="Engineer" />
                  <option value="Government Job" />
                  <option value="Private Job" />
                  <option value="Farmer" />
                  <option value="Other" />
                </datalist>
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Profile Image</label>
              <input type="file" accept="image/*" className="glass-input" onChange={handleImage} style={{ padding: '8px' }} />
              {student.image && (
                <div style={{ marginTop: '10px' }}>
                  <img src={student.image} alt="Preview" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
                </div>
              )}
            </div>
          </div>

          {error && <p style={{ color: '#ff6ec4', marginBottom: '16px' }}>{error}</p>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <button type="button" onClick={() => navigate('/students')} className="glass-input" style={{ width: 'auto', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" className="glass-button">Add Student</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddStudent