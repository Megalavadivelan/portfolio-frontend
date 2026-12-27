import { notifySessionExpired } from './auth'

const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'https://portfolio-backend-eight-sigma.vercel.app' : '')
).replace(/\/$/, '')

function buildApiUrl(path) {
  if (/^https?:\/\//i.test(path)) return path
  return `${API_BASE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

async function request(path, options = {}) {
  const { notifyExpired = true, ...fetchOptions } = options
  const isFormData = options.body instanceof FormData
  const response = await fetch(buildApiUrl(path), {
    ...fetchOptions,
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      Accept: 'application/json',
      ...fetchOptions.headers,
    },
  })

  if (response.status === 204) return {}

  let payload = {}
  try {
    payload = await response.json()
  } catch {
    if (response.ok) throw new Error('The certificate service returned an invalid response.')
  }

  if (!response.ok) {
    if (notifyExpired && (response.status === 401 || response.status === 403)) {
      notifySessionExpired()
    }
    const error = new Error(payload.message || `Certificate request failed (${response.status}).`)
    error.status = response.status
    throw error
  }

  return payload
}

function extractCertificates(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.certificates)) return payload.certificates
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

function adminHeaders(token) {
  return { Authorization: `Bearer ${token}` }
}

export function getCertificateFileUrl(certificate, download = false) {
  const path = download ? certificate.downloadUrl : certificate.fileUrl
  return buildApiUrl(path)
}

export async function getCertificates({ signal } = {}) {
  const payload = await request('/api/certificates', {
    method: 'GET',
    signal,
  })
  return extractCertificates(payload)
}

export const adminApi = {
  login: (email, password) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
      notifyExpired: false,
    }),
  profile: (token) =>
    request('/api/auth/profile', {
      method: 'GET',
      headers: adminHeaders(token),
      notifyExpired: false,
    }),
  upload: (token, file, metadata) => {
    const form = new FormData()
    form.append('file', file)
    Object.entries(metadata).forEach(([key, value]) => {
      if (value !== '' && value !== undefined) form.append(key, value)
    })
    return request('/api/certificates', {
      method: 'POST',
      headers: adminHeaders(token),
      body: form,
      notifyExpired: false,
    })
  },
  bulkUpload: (token, files, metadata) => {
    const form = new FormData()
    form.append('certificates', JSON.stringify(metadata))
    files.forEach((file) => form.append('files', file))
    return request('/api/certificates/bulk-upload', {
      method: 'POST',
      headers: adminHeaders(token),
      body: form,
      notifyExpired: false,
    })
  },
  remove: (token, id) =>
    request(`/api/certificates/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: adminHeaders(token),
      notifyExpired: false,
    }),
}
