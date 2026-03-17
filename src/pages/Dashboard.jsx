import React, { useEffect, useState } from "react"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js"
import { Doughnut, Bar } from "react-chartjs-2"

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
)

function Dashboard() {
  const [students, setStudents] = useState([])

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || []
    setStudents(data)
  }, [])

  const total = students.length
  const male = students.filter(s => s.gender === "Male").length
  const female = students.filter(s => s.gender === "Female").length
  const courses = [...new Set(students.map(s => s.course))].length

  const genderData = {
    labels: ["Male", "Female"],
    datasets: [{
      data: [male, female],
      backgroundColor: ["#00c6ff", "#ff6ec4"],
      borderWidth: 0,
      hoverOffset: 4
    }]
  }

  const courseMap = {}
  students.forEach(s => {
    courseMap[s.course] = (courseMap[s.course] || 0) + 1
  })

  const courseData = {
    labels: Object.keys(courseMap),
    datasets: [{
      label: "Students",
      data: Object.values(courseMap),
      backgroundColor: ["#7b61ff", "#ff9a9e", "#00c6ff", "#f7971e", "#38ef7d"],
      borderRadius: 6
    }]
  }

  const chartOptions = {
    plugins: {
      legend: {
        labels: { color: "#fff" }
      }
    },
    scales: {
      x: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } },
      y: { ticks: { color: "#fff" }, grid: { color: "rgba(255,255,255,0.1)" } }
    }
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1 style={{ marginBottom: '24px', fontSize: '28px', fontWeight: 'bold' }}>Dashboard Overview</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>Total Students</h3>
          <h2 style={{ fontSize: '32px', color: 'var(--primary-color)' }}>{total}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>Male Students</h3>
          <h2 style={{ fontSize: '32px', color: '#00c6ff' }}>{male}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>Female Students</h3>
          <h2 style={{ fontSize: '32px', color: '#ff6ec4' }}>{female}</h2>
        </div>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h3 style={{ color: 'var(--text-muted)' }}>Total Courses</h3>
          <h2 style={{ fontSize: '32px', color: '#38ef7d' }}>{courses}</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', marginBottom: '30px' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Gender Distribution</h3>
          <div style={{ height: '250px', display: 'flex', justifyContent: 'center' }}>
            <Doughnut data={genderData} options={{ plugins: { legend: { labels: { color: '#fff' } } } }} />
          </div>
        </div>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Course Analytics</h3>
          <div style={{ height: '250px' }}>
            <Bar data={courseData} options={{ ...chartOptions, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Recent Enrollments</h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Name</th>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Course</th>
                <th style={{ padding: '12px 0', color: 'var(--text-muted)' }}>Email</th>
              </tr>
            </thead>
            <tbody>
              {students.slice(-5).map((s, index) => (
                <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px 0' }}>{s.name}</td>
                  <td style={{ padding: '12px 0' }}>{s.course}</td>
                  <td style={{ padding: '12px 0' }}>{s.email}</td>
                </tr>
              ))}
              {students.length === 0 && (
                <tr>
                  <td colSpan="3" style={{ padding: '20px 0', textAlign: 'center', color: 'var(--text-muted)' }}>No students enrolled yet.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="glass-panel" style={{ padding: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>Recent Activity</h3>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#38ef7d' }}></div>
              <span>System active and running</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff9a9e' }}></div>
              <span>Backup completed successfully</span>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00c6ff' }}></div>
              <span>Admin logged in</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Dashboard