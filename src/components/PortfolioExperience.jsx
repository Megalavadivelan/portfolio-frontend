import { useEffect, useState } from 'react'
import { getExperiences } from '../api/experiences'
import '../styles/ExperiencePage.css'

function ExperienceIllustration({ company }) {
  const name = String(company || '').toLowerCase()

  if (name.includes('ocean academy')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="m6 24 26-12 26 12-26 12L6 24Z" />
        <path d="M17 29v13c8 8 22 8 30 0V29M57 25v15" />
        <circle cx="57" cy="43" r="3" />
      </svg>
    )
  }

  if (name.includes('codsoft')) {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path d="m22 17-17 15 17 15M42 17l17 15-17 15M37 11 27 53" />
      </svg>
    )
  }

  if (name.includes('cognifyz')) {
    return <span className="experience-company-letter" aria-hidden="true">C</span>
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <rect x="11" y="12" width="42" height="32" rx="4" />
      <path d="M6 51h52l-5 5H11l-5-5Z" />
      <path d="M18 38h28" />
    </svg>
  )
}

function formatExperienceDate(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}

function getExperienceDuration(experience) {
  const start = formatExperienceDate(experience.startDate)
  const end = formatExperienceDate(experience.endDate)
  if (start) return `${start} – ${end || 'Present'}`
  return experience.duration || 'Dates not specified'
}

function getDescriptionBullets(experience) {
  const description = experience.description ?? experience.bullets ?? []
  const lines = Array.isArray(description)
    ? description
    : String(description).split(/\r?\n/)

  return lines
    .map((line) => String(line).replace(/^\s*(?:[-*•]|\d+[.)])\s*/, '').trim())
    .filter(Boolean)
}

function sortExperiences(experiences) {
  return experiences
    .map((experience, index) => ({ experience, index }))
    .sort((left, right) => {
      const leftOrder = Number.isFinite(left.experience.displayOrder)
        ? left.experience.displayOrder
        : Number.MAX_SAFE_INTEGER
      const rightOrder = Number.isFinite(right.experience.displayOrder)
        ? right.experience.displayOrder
        : Number.MAX_SAFE_INTEGER

      return leftOrder - rightOrder || left.index - right.index
    })
    .map(({ experience }) => experience)
}

function PortfolioExperience() {
  const [experiences, setExperiences] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  const loadExperiences = async () => {
    try {
      const results = await getExperiences()
      setExperiences(sortExperiences(results))
      setStatus('ready')
    } catch (requestError) {
      setError(requestError.message || 'Unable to load experience details.')
      setStatus('error')
    }
  }

  useEffect(() => {
    let active = true
    getExperiences().then(
      (results) => {
        if (!active) return
        setExperiences(sortExperiences(results))
        setStatus('ready')
      },
      (requestError) => {
        if (!active) return
        setError(requestError.message || 'Unable to load experience details.')
        setStatus('error')
      },
    )

    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (status !== 'ready') return undefined

    const rows = document.querySelectorAll('.experience-row')
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      rows.forEach((row) => row.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px' },
    )

    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [status, experiences])

  return (
    <main className="experience-page" aria-label="Experience page">
      <div className="experience-background" aria-hidden="true">
        <span className="experience-particle experience-particle-1" />
        <span className="experience-particle experience-particle-2" />
        <span className="experience-particle experience-particle-3" />
        <span className="experience-particle experience-particle-4" />
        <span className="experience-particle experience-particle-5" />
        <span className="experience-particle experience-particle-6" />
        <span className="experience-particle experience-particle-7" />
        <span className="experience-particle experience-particle-8" />
      </div>
      <header className="experience-heading">
        <h1 id="experience-title">Experience</h1>
        <span aria-hidden="true" />
      </header>

      {status === 'loading' && (
        <div className="experience-state" role="status">Loading experience…</div>
      )}
      {status === 'error' && (
        <div className="experience-state experience-state-error" role="alert">
          <p>Experience details could not be loaded.</p>
          <span>{error}</span>
          <button
            type="button"
            onClick={() => {
              setStatus('loading')
              setError('')
              void loadExperiences()
            }}
          >
            Try again
          </button>
        </div>
      )}
      {status === 'ready' && experiences.length === 0 && (
        <div className="experience-state experience-empty">
          <span className="experience-empty-mark" aria-hidden="true">◇</span>
          <h2>Experience coming soon</h2>
          <p>Work and internship details will appear here when available.</p>
        </div>
      )}
      {status === 'ready' && experiences.length > 0 && (
        <div className="experience-timeline">
          {experiences.map((experience, index) => {
            const bullets = getDescriptionBullets(experience)
            return (
              <article
                className={`experience-row experience-reveal ${index % 2 === 0 ? 'experience-row-left' : 'experience-row-right'}`}
                key={experience._id || `${experience.companyName}-${experience.role}-${index}`}
              >
                <span className="experience-timeline-dot" aria-hidden="true" />
                <section className="experience-card">
                  <div className="experience-icon">
                    <ExperienceIllustration company={experience.companyName} />
                  </div>
                  <div className="experience-card-content">
                    <span className="experience-type">{experience.type || 'Work Experience'}</span>
                    <h2>{experience.role}</h2>
                    <p className="experience-date">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <rect x="3" y="5" width="14" height="12" rx="2" />
                        <path d="M6 3v4M14 3v4M3 9h14" />
                      </svg>
                      {getExperienceDuration(experience)}
                    </p>
                    <p className="experience-company">
                      <svg viewBox="0 0 20 20" aria-hidden="true">
                        <path d="M4 17V5l6-3 6 3v12M2 17h16M7 7h1m4 0h1M7 10h1m4 0h1m-6 7v-4h4v4" />
                      </svg>
                      {experience.companyName}
                    </p>
                    <ul className="experience-description">
                      {(bullets.length ? bullets : ['Description not provided.']).map((bullet, bulletIndex) => (
                        <li key={`${bulletIndex}-${bullet}`}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              </article>
            )
          })}
        </div>
      )}

    </main>
  )
}

export default PortfolioExperience
