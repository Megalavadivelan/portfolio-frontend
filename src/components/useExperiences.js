import { useCallback, useEffect, useState } from 'react'
import { getExperiences } from '../api/experiences'

function useExperiences() {
  const [experiences, setExperiences] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    let active = true
    getExperiences()
      .then((items) => {
        if (!active) return
        setExperiences(items)
        setStatus('success')
      })
      .catch((requestError) => {
        if (!active) return
        setError(requestError.message || 'Unable to load experience.')
        setStatus('error')
      })

    return () => {
      active = false
    }
  }, [retryKey])

  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setRetryKey((key) => key + 1)
  }, [])

  return { experiences, status, error, retry }
}

export default useExperiences
