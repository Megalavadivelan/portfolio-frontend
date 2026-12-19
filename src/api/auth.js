const API_BASE_URL = (
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? 'https://portfolio-backend-eight-sigma.vercel.app' : '')
).replace(/\/$/, '')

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
    if (
      (response.status === 401 || response.status === 403) &&
      path !== '/api/users/login' &&
      path !== '/api/users/logout'
    ) {
      notifySessionExpired()
    }
    const error = new Error(data.message || 'Request failed')
    error.status = response.status
    error.field = data.field
    throw error
  }

  return data
}

export function notifySessionExpired() {
  window.dispatchEvent(new Event('auth:expired'))
}

export const authApi = {
  signup: (payload) =>
    request('/api/users/signup', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  login: (payload) =>
    request('/api/users/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  google: (credential) =>
    request('/api/users/google', {
      method: 'POST',
      body: JSON.stringify({ credential }),
    }),
  profile: () => request('/api/users/profile'),
  logout: () =>
    request('/api/users/logout', {
      method: 'POST',
    }),
  forgotPassword: (email) =>
    request('/api/users/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  resetPassword: (token, password) =>
    request(`/api/users/reset-password/${encodeURIComponent(token)}`, {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),
}
