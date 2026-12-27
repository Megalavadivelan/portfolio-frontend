import { notifySessionExpired } from './auth'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'https://portfolio-backend-eight-sigma.vercel.app' : '')
).replace(/\/$/, '')

export async function getExperiences() {
  const response = await fetch(`${API_BASE_URL}/api/experiences`, {
    credentials: 'include',
    headers: { Accept: 'application/json' },
  })

  let payload = {}
  try {
    payload = await response.json()
  } catch {
    if (response.ok) throw new Error('The experience service returned an invalid response.')
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      notifySessionExpired()
    }
    throw new Error(payload.message || `Unable to load experience (${response.status}).`)
  }

  if (!Array.isArray(payload.experiences)) {
    throw new Error('The experience service returned an invalid response.')
  }

  return payload.experiences
}
