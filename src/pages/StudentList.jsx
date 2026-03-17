import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"

function StudentList() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState("")
  const [sort, setSort] = useState("roll")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedStudent, setSelectedStudent] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    let data = JSON.parse(localStorage.getItem("students")) || []
    if (sort === "roll") data.sort((a, b) => a.roll - b.roll)
    if (sort === "name") data.sort((a, b) => a.name.localeCompare(b.name))
    setStudents(data)
  }, [sort])

  const deleteStudent = (index) => {
    if (window.confirm("Delete this student?")) {
      const updated = [...students]
      updated.splice(index, 1)
      localStorage.setItem("students", JSON.stringify(updated))
      setStudents(updated)
    }
  }

  const filteredStudents = students.filter((s) =>
    (s.name || "").toLowerCase().includes(search.toLowerCase()) ||
    (s.roll || "").toString().includes(search) ||
    (s.course || "").toLowerCase().includes(search.toLowerCase())
  )

  const studentsPerPage = 5
  const indexOfLast = currentPage * studentsPerPage
  const indexOfFirst = indexOfLast - studentsPerPage
  const currentStudents = filteredStudents.slice(indexOfFirst, indexOfLast)
  const totalPages = Math.ceil(filteredStudents.length / studentsPerPage) || 1

  const exportPDF = () => {
    const doc = new jsPDF()
    const tableColumn = ["Name", "Roll", "Course", "Email"]
    const tableRows = students.map(s => [s.name, s.roll, s.course, s.email])
    autoTable(doc, { head: [tableColumn], body: tableRows })
    doc.save("students.pdf")
  }

  return (
    <div style={{ padding: '20px' }}>
      <div className="glass-panel" style={{ padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontSize: '24px', margin: 0 }}>Student Directory</h2>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <input
              type="text"
              placeholder="Search students..."
              className="glass-input"
              style={{ width: '250px' }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="glass-input"
              style={{ width: '150px', backgroundColor: 'rgba(0,0,0,0.2)' }}
              onChange={(e) => setSort(e.target.value)}
              value={sort}
            >
              <option value="roll">Sort by Roll</option>
              <option value="name">Sort by Name</option>
            </select>
            <button className="glass-button" onClick={exportPDF} style={{ background: 'linear-gradient(135deg, #FF7EDB, #A855F7)' }}>
              Export PDF
            </button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Student</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Roll</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Course</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)' }}>Email</th>
                <th style={{ padding: '16px', color: 'var(--text-muted)', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentStudents.map((s, index) => (
                <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'background 0.3s', ':hover': { background: 'rgba(255,255,255,0.05)' } }}>
                  <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <img
                      src={s.image || `https://ui-avatars.com/api/?name=${s.name}&background=7B61FF&color=fff`}
                      alt="avatar"
                      style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                    />
                    <span style={{ fontWeight: '500' }}>{s.name}</span>
                  </td>
                  <td style={{ padding: '16px' }}>{s.roll}</td>
                  <td style={{ padding: '16px' }}>{s.course}</td>
                  <td style={{ padding: '16px' }}>{s.email}</td>
                  <td style={{ padding: '16px', textAlign: 'right' }}>
                    <button className="glass-button" style={{ padding: '6px 12px', fontSize: '12px', marginRight: '8px', background: 'transparent', border: '1px solid #7B61FF', color: '#7B61FF' }} onClick={() => setSelectedStudent(s)}>View</button>
                    <button className="glass-button" style={{ padding: '6px 12px', fontSize: '12px', marginRight: '8px', background: 'transparent', border: '1px solid #38ef7d', color: '#38ef7d' }} onClick={() => navigate(`/edit/${s.roll}`)}>Edit</button>
                    <button className="glass-button" style={{ padding: '6px 12px', fontSize: '12px', background: 'transparent', border: '1px solid #ff6ec4', color: '#ff6ec4' }} onClick={() => deleteStudent(indexOfFirst + index)}>Delete</button>
                  </td>
                </tr>
              ))}
              {currentStudents.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>No students found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px' }}>
          <span style={{ color: 'var(--text-muted)' }}>Showing {currentStudents.length} of {filteredStudents.length} entries</span>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button className="glass-input" style={{ width: 'auto', padding: '6px 12px', cursor: 'pointer' }} disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)}>Prev</button>
            <span>Page {currentPage} of {totalPages}</span>
            <button className="glass-input" style={{ width: 'auto', padding: '6px 12px', cursor: 'pointer' }} disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)}>Next</button>
          </div>
        </div>
      </div>

      {selectedStudent && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div className="glass-panel" style={{ padding: '32px', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <img src={selectedStudent.image || `https://ui-avatars.com/api/?name=${selectedStudent.name}&background=7B61FF&color=fff`} alt="Profile" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary-color)' }} />
            <h2 style={{ fontSize: '24px', margin: 0 }}>{selectedStudent.name}</h2>
            
            <div style={{ width: '100%', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <p><strong>Roll No:</strong> {selectedStudent.roll}</p>
              <p><strong>Course:</strong> {selectedStudent.course}</p>
              <p><strong>Email:</strong> {selectedStudent.email}</p>
              <p><strong>Phone:</strong> {selectedStudent.phone}</p>
              <p><strong>Gender:</strong> {selectedStudent.gender}</p>
            </div>
            
            <button className="glass-button" style={{ width: '100%', marginTop: '16px' }} onClick={() => setSelectedStudent(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default StudentList