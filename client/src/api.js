import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:4000/api' })

export async function login(username, password) {
  const res = await api.post('/auth/login', { username, password })
  return res.data.token
}

function authHeaders(token) {
  return { headers: { Authorization: `Bearer ${token}` } }
}

export async function getEmployees(token) {
  const res = await api.get('/employees', authHeaders(token))
  return res.data
}

export async function createEmployee(token, data) {
  const res = await api.post('/employees', data, authHeaders(token))
  return res.data
}

export async function updateEmployee(token, id, data) {
  const res = await api.put(`/employees/${id}`, data, authHeaders(token))
  return res.data
}

export async function deleteEmployee(token, id) {
  await api.delete(`/employees/${id}`, authHeaders(token))
}
