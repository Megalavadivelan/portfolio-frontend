import { notifySessionExpired } from './auth'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'https://portfolio-backend-eight-sigma.vercel.app' : '')
).replace(/\/$/, '')

function extractSkills(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.skills)) return payload.skills
  if (Array.isArray(payload?.data)) return payload.data
  if (Array.isArray(payload?.data?.skills)) return payload.data.skills
  return []
}

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })

  let data = {}
  try {
    data = await response.json()
  } catch {
    data = {}
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      notifySessionExpired()
    }
    const error = new Error(data.message || `Skills request failed (${response.status})`)
    error.status = response.status
    throw error
  }

  return extractSkills(data)
}

export const skillsApi = {
  list: () => request('/api/skills'),
}
