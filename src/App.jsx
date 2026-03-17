import React from "react"
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom"

import Sidebar from "./components/Sidebar"
import Navbar from "./components/Navbar"
import Dashboard from "./pages/Dashboard"
import AddStudent from "./pages/AddStudent"
import StudentList from "./pages/StudentList"
import ViewStudent from "./pages/ViewStudent"
import EditStudent from "./pages/EditStudent"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Attendance from "./pages/Attendance"
import Marks from "./pages/Marks"

const PrivateRoute = () => {
  const isAuth = localStorage.getItem("login") === "true"
  return isAuth ? (
    <div style={{ display: 'flex', minHeight: '100vh', padding: '20px', gap: '20px' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  ) : <Navigate to="/login" />
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddStudent />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/view/:id" element={<ViewStudent />} />
          <Route path="/edit/:id" element={<EditStudent />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/marks" element={<Marks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App