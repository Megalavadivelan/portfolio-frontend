import { useEffect, useRef, useState } from 'react'

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

let googleScriptPromise
let initializedClientId
let activeSignIn

function loadGoogleIdentity() {
  if (window.google?.accounts?.id) {
    return Promise.resolve(window.google.accounts.id)
  }

  if (!googleScriptPromise) {
    googleScriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://accounts.google.com/gsi/client'
      script.async = true
      script.defer = true
      script.onload = () => {
        const identity = window.google?.accounts?.id
        if (identity) {
          resolve(identity)
        } else {
          googleScriptPromise = undefined
          reject(new Error('Google sign-in failed to initialize.'))
        }
      }
      script.onerror = () => {
        googleScriptPromise = undefined
        reject(new Error('Unable to load Google sign-in. Please try again.'))
      }
      document.head.appendChild(script)
    })
  }

  return googleScriptPromise
}

function handleGoogleCredential(response) {
  const flow = activeSignIn
  if (!flow || flow.processing) return
  if (!response?.credential) {
    flow.finish('Google did not return a sign-in credential. Please try again.')
    return
  }

  flow.processing = true
  Promise.resolve(flow.onCredential(response.credential))
    .then(() => flow.finish())
    .catch((error) => {
      flow.finish(error.message || 'Google sign-in failed. Please try again.')
    })
}

function initializeGoogleIdentity(identity) {
  if (initializedClientId) {
    if (initializedClientId !== GOOGLE_CLIENT_ID) {
      throw new Error('Google sign-in is already initialized with another client.')
    }
    return
  }

  identity.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: handleGoogleCredential,
    auto_select: false,
    cancel_on_tap_outside: true,
    context: 'signin',
  })
  initializedClientId = GOOGLE_CLIENT_ID
}

function GoogleSignInButton({ disabled, onCredential, onError, onLoadingChange }) {
  const [loading, setLoading] = useState(false)
  const [ready, setReady] = useState(false)
  const [setupError, setSetupError] = useState('')
  const busyRef = useRef(false)
  const ownerRef = useRef({})
  const onCredentialRef = useRef(onCredential)
  const onErrorRef = useRef(onError)
  const onLoadingChangeRef = useRef(onLoadingChange)

  useEffect(() => {
    onCredentialRef.current = onCredential
    onErrorRef.current = onError
    onLoadingChangeRef.current = onLoadingChange
  }, [onCredential, onError, onLoadingChange])

  useEffect(() => {
    const owner = ownerRef.current
    let effectActive = true

    if (GOOGLE_CLIENT_ID) {
      loadGoogleIdentity()
        .then((identity) => {
          if (!effectActive) return
          initializeGoogleIdentity(identity)
          setReady(true)
        })
        .catch((error) => {
          if (!effectActive) return
          const message = error.message || 'Google sign-in failed to initialize.'
          setSetupError(message)
          onErrorRef.current(message)
        })
    }

    return () => {
      effectActive = false
      if (activeSignIn?.owner === owner) {
        activeSignIn = undefined
        window.google?.accounts?.id?.cancel()
      }
      if (busyRef.current) {
        busyRef.current = false
        onLoadingChangeRef.current(false)
      }
    }
  }, [])

  const finishSignIn = (errorMessage) => {
    const flow = activeSignIn
    if (!flow || flow.owner !== ownerRef.current) return
    activeSignIn = undefined
    busyRef.current = false
    setLoading(false)
    onLoadingChangeRef.current(false)
    if (errorMessage) onErrorRef.current(errorMessage)
  }

  const startSignIn = () => {
    if (disabled || busyRef.current) return
    if (!GOOGLE_CLIENT_ID) {
      onErrorRef.current('Google sign-in is not configured for this application.')
      return
    }
    if (!ready) {
      onErrorRef.current(setupError || 'Google sign-in is still loading. Please try again.')
      return
    }

    busyRef.current = true
    setLoading(true)
    onLoadingChangeRef.current(true)

    try {
      const identity = window.google?.accounts?.id
      if (!identity) throw new Error('Google sign-in is unavailable. Please try again.')

      activeSignIn = {
        owner: ownerRef.current,
        processing: false,
        onCredential: (credential) => onCredentialRef.current(credential),
        finish: finishSignIn,
      }

      identity.prompt((notification) => {
        if (notification.isNotDisplayed()) {
          finishSignIn('Google sign-in is unavailable in this browser. Please try again.')
        } else if (notification.isSkippedMoment()) {
          finishSignIn('Google sign-in was cancelled.')
        } else if (
          notification.isDismissedMoment() &&
          notification.getDismissedReason() !== 'credential_returned'
        ) {
          finishSignIn('Google sign-in was cancelled.')
        }
      })
    } catch (error) {
      if (activeSignIn?.owner === ownerRef.current) {
        finishSignIn(error.message || 'Google sign-in failed. Please try again.')
      } else if (busyRef.current) {
        busyRef.current = false
        setLoading(false)
        onLoadingChangeRef.current(false)
        onErrorRef.current(error.message || 'Google sign-in failed. Please try again.')
      }
    }
  }

  return (
    <button
      className="guest-button"
      type="button"
      onClick={startSignIn}
      disabled={disabled || loading || (Boolean(GOOGLE_CLIENT_ID) && !ready)}
      aria-busy={loading || (Boolean(GOOGLE_CLIENT_ID) && !ready)}
    >
      <span className="guest-icon" aria-hidden="true">G</span>
      {loading
        ? 'Connecting to Google…'
        : ready
          ? 'Continue with Google'
          : !GOOGLE_CLIENT_ID || setupError
            ? 'Google sign-in unavailable'
            : 'Loading Google sign-in…'}
    </button>
  )
}

export default GoogleSignInButton
