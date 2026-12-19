import { useEffect, useState } from 'react'
import { authApi } from '../api/auth'
import GoogleSignInButton from './GoogleSignInButton'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/

function Icon({ name }) {
  const paths = {
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
    eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
    eyeOff: <><path d="M3 3l18 18M10.6 6.2A10.8 10.8 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-2.1 2.7M6.6 6.6C3.6 8.5 2 12 2 12s3.5 6 10 6c1.1 0 2.1-.2 3-.5"/></>,
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>
}

function Field({ label, name, type = 'text', value, error, icon, showPassword, onToggle, onChange }) {
  return (
    <label className={`field ${error ? 'field-error' : ''}`}>
      <span className="field-icon"><Icon name={icon} /></span>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={label}
        aria-label={label}
        aria-invalid={Boolean(error)}
        autoComplete={name === 'email' ? 'email' : name === 'name' ? 'name' : 'current-password'}
      />
      {onToggle && (
        <button type="button" className="password-toggle" onClick={onToggle} aria-label={showPassword ? 'Hide password' : 'Show password'}>
          <Icon name={showPassword ? 'eyeOff' : 'eye'} />
        </button>
      )}
      {error && <small>{error}</small>}
    </label>
  )
}

function validate(mode, values) {
  const errors = {}
  if (mode === 'signup' && values.name.trim().length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL_PATTERN.test(values.email)) errors.email = 'Enter a valid email address.'

  if (mode === 'signin' && !values.password) errors.password = 'Password is required.'
  if (['signup', 'reset'].includes(mode) && !PASSWORD_PATTERN.test(values.password)) {
    errors.password = 'Use 8+ characters with uppercase, lowercase, number and symbol.'
  }
  if (mode === 'signup' && values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  if (mode === 'signup' && !values.acceptTerms) errors.acceptTerms = 'Please accept the terms.'
  if (mode === 'reset' && values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }
  return errors
}

function AuthCard({ mode, resetToken, switchMode }) {
  const [values, setValues] = useState({
    name: '', email: '', password: '', confirmPassword: '', remember: false, acceptTerms: false,
  })
  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    setErrors({})
    setNotice('')
  }, [mode])

  const update = (event) => {
    const { name, value, checked, type } = event.target
    setValues((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleGoogleCredential = async (credential) => {
    setNotice('')
    await authApi.google(credential)
    window.dispatchEvent(new Event('auth:login'))
  }

  const submit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(mode, values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setLoading(true)
    setNotice('')
    try {
      if (mode === 'signin') {
        await authApi.login({ email: values.email, password: values.password, remember: values.remember })
        window.dispatchEvent(new Event('auth:login'))
        return
      }
      if (mode === 'signup') {
        await authApi.signup({
          name: values.name,
          email: values.email,
          password: values.password,
          confirmPassword: values.confirmPassword,
          acceptTerms: values.acceptTerms,
        })
        setNotice('Account created successfully. You can sign in now.')
        setTimeout(() => switchMode('signin'), 900)
        return
      }
      if (mode === 'forgot') {
        await authApi.forgotPassword(values.email)
        setNotice('If an account exists for that email, a reset link has been sent.')
        return
      }
      if (!resetToken) throw new Error('This reset link is invalid or expired.')
      await authApi.resetPassword(resetToken, values.password)
      setNotice('Password updated successfully. Please sign in.')
      setTimeout(() => switchMode('signin'), 900)
    } catch (error) {
      setNotice(error.message || 'Unable to connect to the authentication service.')
      if (error.field) setErrors({ [error.field]: error.message })
    } finally {
      setLoading(false)
    }
  }

  const heading = mode === 'signup' ? 'Create account' : mode === 'forgot' ? 'Reset password' : mode === 'reset' ? 'New password' : 'Login'
  const subheading = mode === 'signup' ? 'Join my portfolio' : mode === 'forgot' ? 'We will email you a secure link' : mode === 'reset' ? 'Choose a strong new password' : 'Access my portfolio'

  return (
    <section className="auth-card" aria-labelledby="auth-card-title">
      <div className="auth-card-icon">
        <Icon name={mode === 'signup' ? 'user' : 'user'} />
      </div>
      <h2 id="auth-card-title">{heading}</h2>
      <p className="auth-card-subtitle">{subheading}</p>

      <form onSubmit={submit} noValidate>
        {mode === 'signup' && (
          <Field label="Full Name" name="name" value={values.name} error={errors.name} icon="user" onChange={update} />
        )}
        {['signin', 'signup', 'forgot'].includes(mode) && (
          <Field label="Email Address" name="email" type="email" value={values.email} error={errors.email} icon="mail" onChange={update} />
        )}
        {['signin', 'signup', 'reset'].includes(mode) && (
          <Field
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={values.password}
            error={errors.password}
            icon="lock"
            showPassword={showPassword}
            onToggle={() => setShowPassword((current) => !current)}
            onChange={update}
          />
        )}
        {['signup', 'reset'].includes(mode) && (
          <Field
            label="Confirm Password"
            name="confirmPassword"
            type={showConfirm ? 'text' : 'password'}
            value={values.confirmPassword}
            error={errors.confirmPassword}
            icon="lock"
            showPassword={showConfirm}
            onToggle={() => setShowConfirm((current) => !current)}
            onChange={update}
          />
        )}

        {mode === 'signin' && (
          <div className="form-options">
            <label><input type="checkbox" name="remember" checked={values.remember} onChange={update} /><span>Remember me</span></label>
            <button type="button" onClick={() => switchMode('forgot')}>Forgot password?</button>
          </div>
        )}
        {mode === 'signup' && (
          <div className="terms-row">
            <label><input type="checkbox" name="acceptTerms" checked={values.acceptTerms} onChange={update} /><span>I agree to the Terms &amp; Conditions</span></label>
            {errors.acceptTerms && <small>{errors.acceptTerms}</small>}
          </div>
        )}

        <button className="primary-button" type="submit" disabled={loading}>
          {loading ? <span className="spinner" /> : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Create Account' : mode === 'forgot' ? 'Send Reset Link' : 'Update Password'}
          {!loading && <span aria-hidden="true">→</span>}
        </button>
      </form>

      {notice && <div className={`auth-notice ${notice.includes('success') || notice.includes('sent') || notice.includes('created') || notice.includes('updated') ? 'success' : ''}`} role="status">{notice}</div>}

      {['signin', 'signup'].includes(mode) && (
        <>
          <div className="divider"><span>or</span></div>
          {mode === 'signin' && (
            <GoogleSignInButton
              disabled={loading}
              onCredential={handleGoogleCredential}
              onError={setNotice}
              onLoadingChange={setLoading}
            />
          )}
        </>
      )}

      <div className="auth-switch">
        {mode === 'signin' && <>Don&apos;t have an account? <button type="button" onClick={() => switchMode('signup')}>Sign Up</button></>}
        {mode === 'signup' && <>Already have an account? <button type="button" onClick={() => switchMode('signin')}>Sign In</button></>}
        {['forgot', 'reset'].includes(mode) && <button type="button" onClick={() => switchMode('signin')}>Back to Sign In</button>}
      </div>
    </section>
  )
}

export default AuthCard
