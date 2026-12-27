import { useCallback, useEffect, useState } from 'react'
import { adminApi, getCertificateFileUrl, getCertificates } from '../api/certificates'

const ADMIN_TOKEN_KEY = 'portfolio-admin-token'

function emptyMetadata(file) {
  return {
    title: file.name.replace(/\.[^.]+$/, ''),
    issuingOrganization: '',
    issueDate: '',
    description: '',
  }
}

function CertificatesAdminPage() {
  const [token, setToken] = useState(() => sessionStorage.getItem(ADMIN_TOKEN_KEY) || '')
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [authStatus, setAuthStatus] = useState(token ? 'checking' : 'unauthenticated')
  const [authError, setAuthError] = useState('')
  const [certificates, setCertificates] = useState([])
  const [files, setFiles] = useState([])
  const [metadata, setMetadata] = useState([])
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const loadCertificates = useCallback(async () => {
    setStatus('loading')
    try {
      setCertificates(await getCertificates())
      setStatus('idle')
    } catch (error) {
      setStatus('error')
      setMessage(error.message)
    }
  }, [])

  useEffect(() => {
    document.title = 'Manage Certificates · Megala V Portfolio'
  }, [])

  useEffect(() => {
    if (!token) return
    adminApi.profile(token)
      .then(() => {
        setAuthStatus('authenticated')
        void loadCertificates()
      })
      .catch(() => {
        sessionStorage.removeItem(ADMIN_TOKEN_KEY)
        setToken('')
        setAuthStatus('unauthenticated')
      })
  }, [loadCertificates, token])

  const login = async (event) => {
    event.preventDefault()
    setAuthStatus('checking')
    setAuthError('')
    try {
      const payload = await adminApi.login(credentials.email, credentials.password)
      sessionStorage.setItem(ADMIN_TOKEN_KEY, payload.token)
      setToken(payload.token)
      setAuthStatus('authenticated')
    } catch (error) {
      setAuthStatus('unauthenticated')
      setAuthError(error.message)
    }
  }

  const selectFiles = (event) => {
    const nextFiles = Array.from(event.target.files || [])
    setFiles(nextFiles)
    setMetadata(nextFiles.map(emptyMetadata))
  }

  const updateMetadata = (index, field, value) => {
    setMetadata((current) => current.map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item))
  }

  const upload = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      if (files.length === 1) {
        await adminApi.upload(token, files[0], metadata[0])
      } else {
        await adminApi.bulkUpload(token, files, metadata)
      }
      setFiles([])
      setMetadata([])
      setMessage('Certificates uploaded successfully.')
      await loadCertificates()
    } catch (error) {
      setStatus('error')
      setMessage(error.message)
    }
  }

  const remove = async (certificate) => {
    if (!window.confirm(`Delete ${certificate.title}?`)) return
    setStatus('loading')
    setMessage('')
    try {
      await adminApi.remove(token, certificate.id)
      setMessage('Certificate deleted.')
      await loadCertificates()
    } catch (error) {
      setStatus('error')
      setMessage(error.message)
    }
  }

  const logout = () => {
    sessionStorage.removeItem(ADMIN_TOKEN_KEY)
    setToken('')
    setAuthStatus('unauthenticated')
  }

  if (authStatus !== 'authenticated') {
    return (
      <main className="certificate-admin-page">
        <section className="certificate-admin-login">
          <h1>Certificate Administration</h1>
          <p>Sign in with the protected administrator account.</p>
          <form onSubmit={login}>
            <label>Email<input type="email" value={credentials.email} onChange={(event) => setCredentials({ ...credentials, email: event.target.value })} required /></label>
            <label>Password<input type="password" value={credentials.password} onChange={(event) => setCredentials({ ...credentials, password: event.target.value })} required /></label>
            <button type="submit" disabled={authStatus === 'checking'}>{authStatus === 'checking' ? 'Signing in…' : 'Sign In'}</button>
          </form>
          {authError && <p role="alert">{authError}</p>}
        </section>
      </main>
    )
  }

  return (
    <main className="certificate-admin-page">
      <header className="certificate-admin-heading">
        <div><span>Protected administration</span><h1>Manage Certificates</h1></div>
        <button type="button" onClick={logout}>Sign Out</button>
      </header>

      <section className="certificate-admin-panel">
        <h2>Upload Certificates</h2>
        <form onSubmit={upload}>
          <label className="certificate-file-input">
            Select PDF, JPG, or PNG files
            <input type="file" accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png" multiple onChange={selectFiles} required />
          </label>
          {metadata.map((item, index) => (
            <fieldset key={`${files[index]?.name}-${index}`}>
              <legend>{files[index]?.name}</legend>
              <label>Title<input value={item.title} onChange={(event) => updateMetadata(index, 'title', event.target.value)} required /></label>
              <label>Issuing organization<input value={item.issuingOrganization} onChange={(event) => updateMetadata(index, 'issuingOrganization', event.target.value)} required /></label>
              <label>Issue date<input type="date" value={item.issueDate} onChange={(event) => updateMetadata(index, 'issueDate', event.target.value)} /></label>
              <label>Description<textarea value={item.description} onChange={(event) => updateMetadata(index, 'description', event.target.value)} /></label>
            </fieldset>
          ))}
          {files.length > 0 && <button type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Uploading…' : `Upload ${files.length} Certificate${files.length > 1 ? 's' : ''}`}</button>}
        </form>
      </section>

      <section className="certificate-admin-panel">
        <h2>Existing Certificates</h2>
        {message && <p role={status === 'error' ? 'alert' : 'status'}>{message}</p>}
        <div className="certificate-admin-list">
          {certificates.map((certificate) => (
            <article key={certificate.id}>
              <a href={getCertificateFileUrl(certificate)} target="_blank" rel="noreferrer">{certificate.title}</a>
              <span>{certificate.issuingOrganization}</span>
              <button type="button" onClick={() => remove(certificate)}>Delete</button>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default CertificatesAdminPage
