import React, { useEffect, useState } from 'react'
import { getEmployees, createEmployee, updateEmployee, deleteEmployee } from './api'

function EmployeeForm({ initial = {}, onSave, onCancel, loading }) {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', position: '', salary: '', ...initial })
  const [errors, setErrors] = useState({})

  function setField(k, v) { 
    setForm({ ...form, [k]: v })
    setErrors({ ...errors, [k]: null })
  }

  function submit(e) {
    e.preventDefault()
    const newErrors = {}
    if (!form.firstName) newErrors.firstName = 'Required'
    if (!form.lastName) newErrors.lastName = 'Required'
    if (!form.email) newErrors.email = 'Required'
    if (form.email && !form.email.includes('@')) newErrors.email = 'Invalid email'
    if (form.salary && isNaN(form.salary)) newErrors.salary = 'Must be a number'
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    onSave(form)
  }

  return (
    <form onSubmit={submit} style={{ marginTop: 20, border: '1px solid #ccc', padding: 15 }}>
      <h3>{initial.id ? 'Edit Employee' : 'Create Employee'}</h3>
      <div style={{ marginBottom: 10 }}>
        <input 
          placeholder="First Name" 
          value={form.firstName} 
          onChange={(e) => setField('firstName', e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px', border: errors.firstName ? '2px solid red' : '1px solid #ccc' }}
        />
        {errors.firstName && <span style={{ color: 'red' }}>{errors.firstName}</span>}
      </div>
      <div style={{ marginBottom: 10 }}>
        <input 
          placeholder="Last Name" 
          value={form.lastName} 
          onChange={(e) => setField('lastName', e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px', border: errors.lastName ? '2px solid red' : '1px solid #ccc' }}
        />
        {errors.lastName && <span style={{ color: 'red' }}>{errors.lastName}</span>}
      </div>
      <div style={{ marginBottom: 10 }}>
        <input 
          placeholder="Email" 
          value={form.email} 
          onChange={(e) => setField('email', e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px', border: errors.email ? '2px solid red' : '1px solid #ccc' }}
        />
        {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      </div>
      <div style={{ marginBottom: 10 }}>
        <input 
          placeholder="Position" 
          value={form.position} 
          onChange={(e) => setField('position', e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px' }}
        />
      </div>
      <div style={{ marginBottom: 10 }}>
        <input 
          placeholder="Salary" 
          value={form.salary} 
          onChange={(e) => setField('salary', e.target.value)}
          disabled={loading}
          style={{ width: '100%', padding: '5px', border: errors.salary ? '2px solid red' : '1px solid #ccc' }}
        />
        {errors.salary && <span style={{ color: 'red' }}>{errors.salary}</span>}
      </div>
      <button type="submit" disabled={loading} style={{ marginRight: 10, padding: '8px 16px' }}>
        {loading ? 'Saving...' : 'Save'}
      </button>
      <button type="button" onClick={onCancel} disabled={loading} style={{ padding: '8px 16px' }}>
        Cancel
      </button>
    </form>
  )
}

export default function EmployeeList({ token }) {
  const [employees, setEmployees] = useState([])
  const [editing, setEditing] = useState(null)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const data = await getEmployees(token)
      setEmployees(data)
      setError(null)
    } catch (err) {
      setError(err.message || 'Failed to load employees')
    }
  }

  async function save(emp) {
    setLoading(true)
    try {
      if (editing) {
        await updateEmployee(token, editing.id, emp)
        setEditing(null)
      } else {
        await createEmployee(token, emp)
        setCreating(false)
      }
      load()
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Save failed')
    } finally {
      setLoading(false)
    }
  }

  async function remove(id) {
    if (!confirm('Delete this employee?')) return
    setLoading(true)
    try {
      await deleteEmployee(token, id)
      load()
    } catch (err) {
      setError(err.message || 'Delete failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h2>Employees</h2>
      <button onClick={() => setCreating(true)} disabled={loading} style={{ marginBottom: 10, padding: '8px 16px' }}>
        + Create Employee
      </button>
      {error && <div style={{ color: 'red', marginBottom: 10 }}>Error: {error}</div>}
      {creating && <EmployeeForm onSave={save} onCancel={() => setCreating(false)} loading={loading} />}
      <table border="1" cellPadding="8" style={{ marginTop: 10, width: '100%', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 ? (
            <tr>
              <td colSpan="7" style={{ textAlign: 'center', color: '#999' }}>No employees yet</td>
            </tr>
          ) : (
            employees.map((e) => (
              <tr key={e.id}>
                <td>{e.id}</td>
                <td>{e.firstName}</td>
                <td>{e.lastName}</td>
                <td>{e.email}</td>
                <td>{e.position || '-'}</td>
                <td>{e.salary ? `$${e.salary.toFixed(2)}` : '-'}</td>
                <td>
                  <button onClick={() => setEditing(e)} disabled={loading} style={{ marginRight: 5 }}>Edit</button>
                  <button onClick={() => remove(e.id)} disabled={loading} style={{ color: 'red' }}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      {editing && <EmployeeForm initial={editing} onSave={save} onCancel={() => setEditing(null)} loading={loading} />}
    </div>
  )
}
