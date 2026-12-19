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

function finishSignIn(flow, errorMessage) {
  if (activeSignIn !== flow || !flow.processing) return

  flow.processing = false
  flow.setLoading(false)
  flow.onLoadingChange(false)

  if (errorMessage) {
    flow.started = false
    flow.onError(errorMessage)
  } else {
    flow.submitted = true
  }
}

function handleGoogleCredential(credentialResponse) {
  const flow = activeSignIn
  if (!flow || !flow.started || flow.processing || flow.submitted) return

  const credential = credentialResponse?.credential
  if (!credential) {
    flow.started = false
    flow.onError('Google did not return a sign-in credential. Please try again.')
    return
  }

  flow.processing = true
  flow.setLoading(true)
  flow.onLoadingChange(true)

  Promise.resolve(flow.onCredential(credential))
    .then(() => finishSignIn(flow))
    .catch((error) => {
      finishSignIn(flow, error.message || 'Google sign-in failed. Please try again.')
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
  })
  initializedClientId = GOOGLE_CLIENT_ID
}

function GoogleSignInButton({ disabled, onCredential, onError, onLoadingChange }) {
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')
  const containerRef = useRef(null)
  const ownerRef = useRef({})
  const onCredentialRef = useRef(onCredential)
  const onErrorRef = useRef(onError)
  const onLoadingChangeRef = useRef(onLoadingChange)
  const setLoadingRef = useRef(setLoading)

  useEffect(() => {
    onCredentialRef.current = onCredential
    onErrorRef.current = onError
    onLoadingChangeRef.current = onLoadingChange
  }, [onCredential, onError, onLoadingChange])

  useEffect(() => {
    const owner = ownerRef.current
    const container = containerRef.current
    let effectActive = true
    let resizeObserver
    let renderedWidth = 0

    if (!GOOGLE_CLIENT_ID) {
      const message = 'Google sign-in is not configured for this application.'
      onErrorRef.current(message)
    } else {
      loadGoogleIdentity()
        .then((identity) => {
          if (!effectActive) return
          initializeGoogleIdentity(identity)

          if (activeSignIn && activeSignIn.owner !== owner) {
            throw new Error('Another Google sign-in is already active.')
          }

          const flow = {
            owner,
            started: false,
            processing: false,
            submitted: false,
            onCredential: (credential) => onCredentialRef.current(credential),
            onError: (message) => onErrorRef.current(message),
            onLoadingChange: (value) => onLoadingChangeRef.current(value),
            setLoading: (value) => setLoadingRef.current(value),
          }
          activeSignIn = flow

          const renderButton = () => {
            if (!container || !effectActive) return

            const width = Math.min(
              400,
              Math.floor(container.getBoundingClientRect().width),
            )
            if (!width || width === renderedWidth) return

            container.replaceChildren()
            identity.renderButton(container, {
              type: 'standard',
              theme: 'outline',
              size: 'large',
              text: 'continue_with',
              shape: 'rectangular',
              logo_alignment: 'left',
              width,
              click_listener: () => {
                if (flow.processing || flow.submitted) return
                flow.started = true
                flow.onError('')
              },
            })
            renderedWidth = width
            setReady(true)
          }

          renderButton()
          if (window.ResizeObserver) {
            resizeObserver = new ResizeObserver(renderButton)
            if (container) resizeObserver.observe(container)
          }
        })
        .catch((error) => {
          if (!effectActive) return
          const message = error.message || 'Google sign-in failed to initialize.'
          setLoadError(message)
          onErrorRef.current(message)
        })
    }

    return () => {
      effectActive = false
      resizeObserver?.disconnect()
      if (activeSignIn?.owner === owner) activeSignIn = undefined
      container?.replaceChildren()
    }
  }, [])

  useEffect(() => {
    setLoadingRef.current = setLoading
  }, [setLoading])

  return (
    <div className="google-signin-area">
      <div
        className="google-signin-widget"
        ref={containerRef}
        aria-hidden={!ready}
        aria-busy={loading}
        aria-disabled={disabled || loading}
        style={{
          visibility: ready ? 'visible' : 'hidden',
          opacity: disabled || loading ? 0.65 : 1,
          pointerEvents: disabled || loading ? 'none' : 'auto',
        }}
      />
      {!ready && (
        <button
          className="guest-button google-signin-placeholder"
          type="button"
          disabled
          aria-busy="true"
        >
          <span className="guest-icon" aria-hidden="true">G</span>
          {!GOOGLE_CLIENT_ID || loadError
            ? 'Google sign-in unavailable'
            : 'Loading Google sign-in…'}
        </button>
      )}
      {loading && (
        <span className="google-signin-status" role="status">
          Signing in with Google…
        </span>
      )}
    </div>
  )
}

export default GoogleSignInButton
