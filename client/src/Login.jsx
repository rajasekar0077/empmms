import React, { useState } from 'react'
import { login } from './api'

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('admin')
  const [password, setPassword] = useState('admin123')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError(null)
    setLoading(true)
    try {
      const token = await login(username, password)
      onLogin(token)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} style={{ maxWidth: 360, border: '1px solid #ccc', padding: 20 }}>
      <h2>Login</h2>
      <div style={{ marginBottom: 10 }}>
        <label>Username: </label>
        <input 
          value={username} 
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px' }}
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <label>Password: </label>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px' }}
        />
      </div>
      <div>
        <button type="submit" disabled={loading} style={{ padding: '8px 16px', cursor: loading ? 'wait' : 'pointer' }}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </div>
      {error && <div style={{ color: 'red', marginTop: 10 }}>Error: {error}</div>}
      <p style={{ fontSize: 12, color: '#666' }}>Default: admin / admin123</p>
    </form>
  )
}
