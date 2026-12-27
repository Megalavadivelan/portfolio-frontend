import { useCallback, useEffect, useState } from 'react'
import { getProjects } from '../api/projects'

function useProjects() {
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getProjects({ signal: controller.signal })
      .then((nextProjects) => {
        setProjects(nextProjects)
        setStatus('success')
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return
        setError(requestError.message || 'Unable to load projects.')
        setStatus('error')
      })

    return () => controller.abort()
  }, [retryKey])

  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setRetryKey((key) => key + 1)
  }, [])
  return { projects, status, error, retry }
}

export default useProjects
