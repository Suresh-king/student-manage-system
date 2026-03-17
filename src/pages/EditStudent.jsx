import React, { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"

function EditStudent() {
  const { id } = useParams()
  const navigate = useNavigate()

  const students = JSON.parse(localStorage.getItem("students")) || []
  const studentData = students.find((s) => s.roll.toString() === id) || {}

  const [student, setStudent] = useState(studentData)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value })
  }

  const handleImage = (e) => {
    const file = e.target.files[0]
    const reader = new FileReader()
    reader.onloadend = () => {
      setStudent({ ...student, image: reader.result })
    }
    if (file) {
      reader.readAsDataURL(file)
    }
  }

  const handleUpdate = (e) => {
    e.preventDefault()
    if (!student.name || !student.roll) {
      setError("Please fill required fields (Name and Roll)")
      return
    }

    const index = students.findIndex((s) => s.roll.toString() === id)
    if (index !== -1) {
      students[index] = student
      localStorage.setItem("students", JSON.stringify(students))
      alert("Student Updated Successfully")
      navigate("/students")
    } else {
      setError("Student not found")
    }
  }

  if (!student.name && !student.roll) {
    return <div style={{ padding: '20px', color: 'red' }}>Student not found.</div>
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '32px' }}>
        <h2 style={{ marginBottom: '24px', fontSize: '28px', borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px' }}>
          Edit Student Details
        </h2>

        <form onSubmit={handleUpdate}>
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <img
              src={student.image || `https://ui-avatars.com/api/?name=${student.name}&background=7B61FF&color=fff`}
              alt="student"
              style={{ width: "100px", height: "100px", borderRadius: "50%", objectFit: "cover", border: '2px solid var(--primary-color)', marginBottom: '10px' }}
            />
            <div>
              <input type="file" accept="image/*" className="glass-input" style={{ width: 'auto', padding: '8px' }} onChange={handleImage} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Full Name *</label>
              <input name="name" value={student.name || ""} className="glass-input" placeholder="Student Name" onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Roll Number *</label>
              <input name="roll" value={student.roll || ""} className="glass-input" placeholder="Roll Number" onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Gender</label>
              <select name="gender" value={student.gender || ""} className="glass-input" onChange={handleChange} style={{ backgroundColor: 'rgba(0,0,0,0.2)' }}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Course</label>
              <input list="courses" name="course" value={student.course || ""} className="glass-input" placeholder="Course" onChange={handleChange} />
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
              <input name="email" value={student.email || ""} className="glass-input" placeholder="Email" onChange={handleChange} />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Phone Number</label>
              <input name="phone" value={student.phone || ""} className="glass-input" placeholder="Phone" onChange={handleChange} />
            </div>

            <div style={{ gridColumn: '1 / -1', marginTop: '16px', borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
              <h3 style={{ marginBottom: '16px', fontSize: '20px' }}>Parent Details</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Father's Name</label>
                  <input name="father" value={student.father || ""} className="glass-input" placeholder="Father Name" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Father's Occupation</label>
                  <input list="occupation" name="fatherJob" value={student.fatherJob || ""} className="glass-input" placeholder="Father Occupation" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Mother's Name</label>
                  <input name="mother" value={student.mother || ""} className="glass-input" placeholder="Mother Name" onChange={handleChange} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Mother's Occupation</label>
                  <input list="occupation" name="motherJob" value={student.motherJob || ""} className="glass-input" placeholder="Mother Occupation" onChange={handleChange} />
                </div>
                <datalist id="occupation">
                  <option value="Farmer" />
                  <option value="Business" />
                  <option value="Teacher" />
                  <option value="Engineer" />
                  <option value="Government Job" />
                  <option value="Private Job" />
                  <option value="Other" />
                </datalist>
              </div>
            </div>
          </div>

          {error && <p style={{ color: '#ff6ec4', marginBottom: '16px' }}>{error}</p>}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <button type="button" onClick={() => navigate('/students')} className="glass-input" style={{ width: 'auto', cursor: 'pointer' }}>Cancel</button>
            <button type="submit" className="glass-button">Update Student</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditStudent