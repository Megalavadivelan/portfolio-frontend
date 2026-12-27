import { useCallback, useEffect, useRef, useState } from 'react'
import { getCertificateFileUrl, getCertificates } from '../api/certificates'
import './CertificatesPage.css'

function formatIssueDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('en', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date)
}

function CertificatePreview({ certificate, compact = false }) {
  const url = getCertificateFileUrl(certificate)
  if (certificate.fileType === 'application/pdf') {
    return (
      <iframe
        className={compact ? 'certificate-card-pdf' : 'certificate-modal-pdf'}
        src={`${url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
        title={`${certificate.title} certificate preview`}
        loading={compact ? 'lazy' : 'eager'}
      />
    )
  }

  return (
    <img
      className={compact ? 'certificate-card-image' : 'certificate-modal-image'}
      src={url}
      alt={`${certificate.title} certificate`}
      loading={compact ? 'lazy' : 'eager'}
    />
  )
}

function CertificatesPage() {
  const [certificates, setCertificates] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')
  const [retryKey, setRetryKey] = useState(0)
  const [selectedCertificate, setSelectedCertificate] = useState(null)
  const [isClosing, setIsClosing] = useState(false)
  const gridRef = useRef(null)
  const closeTimerRef = useRef(null)

  useEffect(() => {
    document.title = 'Certificates · Megala V Portfolio'
  }, [])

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

  useEffect(() => {
    if (status !== 'success') return undefined
    const cards = gridRef.current?.querySelectorAll('.certificate-card') ?? []
    if (cards.length === 0) return undefined

    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      cards.forEach((card) => card.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15 },
    )
    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [certificates, status])

  const closeCertificate = useCallback(() => {
    if (!selectedCertificate || isClosing) return
    setIsClosing(true)
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedCertificate(null)
      setIsClosing(false)
      closeTimerRef.current = null
    }, 180)
  }, [isClosing, selectedCertificate])

  useEffect(() => {
    if (!selectedCertificate) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') closeCertificate()
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [closeCertificate, selectedCertificate])

  useEffect(() => () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
  }, [])

  const retry = useCallback(() => {
    setStatus('loading')
    setError('')
    setRetryKey((key) => key + 1)
  }, [])

  return (
    <main className="certificates-page">
      <section className="certificates-hero" aria-labelledby="certificates-title">
        <div className="certificates-heading">
          <div className="certificate-title-medal" aria-hidden="true">
            <span>★</span>
          </div>
          <div className="certificate-title-copy">
            <h1 id="certificates-title">My <span>Certificates</span></h1>
            <p>A showcase of my certifications and achievements</p>
            <i aria-hidden="true" />
          </div>
        </div>
        <div className="certificates-hero-art" aria-hidden="true">
          <span className="certificate-diploma">▭<b>★</b></span>
          <span className="certificate-medal">★</span>
          <i className="certificate-spark spark-one">✦</i>
          <i className="certificate-spark spark-two">✦</i>
          <i className="certificate-spark spark-three">✦</i>
        </div>
      </section>

      <section className="certificates-content" aria-label="Certificate collection">
        {status === 'loading' ? (
          <div className="certificates-message" role="status">Loading certificates…</div>
        ) : status === 'error' ? (
          <div className="certificates-message certificates-message-error" role="alert">
            <p>Unable to load certificates: {error}</p>
            <button type="button" onClick={retry}>Try again</button>
          </div>
        ) : certificates.length === 0 ? (
          <div className="certificates-message" role="status">No certificates are available yet.</div>
        ) : (
          <div className="certificates-grid" ref={gridRef}>
            {certificates.map((certificate, index) => (
              <article
                className="certificate-card"
                key={certificate.id}
                style={{ '--certificate-delay': `${index * 80}ms` }}
              >
                <div className="certificate-card-preview">
                  <CertificatePreview certificate={certificate} compact />
                </div>
                <div className="certificate-card-content">
                  <span className="certificate-org-mark" aria-hidden="true">
                    {certificate.issuingOrganization.charAt(0)}
                  </span>
                  <div>
                    <h2>{certificate.title}</h2>
                    <p>{certificate.issuingOrganization}</p>
                    {certificate.issueDate && (
                      <time dateTime={certificate.issueDate}>{formatIssueDate(certificate.issueDate)}</time>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsClosing(false)
                      setSelectedCertificate(certificate)
                    }}
                  >
                    <span aria-hidden="true">◎</span> View Certificate <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <aside className="certificates-footer">
        <p><span aria-hidden="true">◉</span> Explore my GitHub for more projects and contributions!</p>
        <a href="https://github.com/Megalavadivelan" target="_blank" rel="noopener noreferrer">
          Visit My GitHub <span aria-hidden="true">→</span>
        </a>
      </aside>

      {selectedCertificate && (
        <div
          className={`certificate-modal-backdrop${isClosing ? ' is-closing' : ''}`}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeCertificate()
          }}
        >
          <section
            className="certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
          >
            <header>
              <div>
                <span>{selectedCertificate.issuingOrganization}</span>
                <h2 id="certificate-modal-title">{selectedCertificate.title}</h2>
              </div>
              <button type="button" onClick={closeCertificate} aria-label="Close certificate preview">
                ×
              </button>
            </header>
            <div className="certificate-modal-preview">
              <CertificatePreview certificate={selectedCertificate} />
            </div>
            <footer>
              <a
                className="certificate-download"
                href={getCertificateFileUrl(selectedCertificate, true)}
                download={selectedCertificate.fileName}
              >
                ↓ Download Certificate
              </a>
              <a
                href={getCertificateFileUrl(selectedCertificate)}
                target="_blank"
                rel="noreferrer"
              >
                Open in New Tab ↗
              </a>
            </footer>
          </section>
        </div>
      )}
    </main>
  )
}

export default CertificatesPage
