import { useCallback, useEffect, useState } from 'react'
import { getCertificates } from '../api/certificates'

function useCertificates() {
  const [certificates, setCertificates] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getCertificates({ signal: controller.signal })
      .then((items) => {
        setCertificates(items)
        setStatus('success')
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return
        setError(requestError.message || 'Unable to load certificates.')
        setStatus('error')
      })

    return () => controller.abort()
  }, [retryKey])

  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setRetryKey((key) => key + 1)
  }, [])

  return { certificates, status, error, retry }
}

export default useCertificates
