import React, { useState } from 'react'
import Login from './Login'
import EmployeeList from './EmployeeList'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))

  function handleLogin(t) {
    localStorage.setItem('token', t)
    setToken(t)
  }

  function handleLogout() {
    localStorage.removeItem('token')
    setToken(null)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Employee Management System</h1>
      {token ? (
        <div>
          <button onClick={handleLogout} style={{ marginBottom: '10px' }}>Logout</button>
          <EmployeeList token={token} />
        </div>
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  )
}
