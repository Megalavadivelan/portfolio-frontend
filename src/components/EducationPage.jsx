import { useEffect } from 'react'
import '../styles/EducationPage.css'

const educationRecords = [
  {
    id: 'btech',
    title: 'B.Tech Computer Science and Engineering',
    institution: 'Rajiv Gandhi College of Engineering and Technology',
    result: 'CGPA: 8.4',
    duration: '2023 – 2027',
    icon: 'graduation',
  },
  {
    id: 'higher-secondary',
    title: 'Higher Secondary Education',
    institution: 'Vivekanandha Higher Secondary School',
    result: 'Percentage: 72%',
    duration: '2022 – 2023',
    icon: 'school',
  },
  {
    id: 'secondary',
    title: 'Secondary Education',
    institution: 'Vivekanandha Higher Secondary School',
    result: 'Percentage: All Pass',
    duration: '2020 – 2021',
    icon: 'school',
  },
]

function GraduationIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="m5 24 27-13 27 13-27 13L5 24Z" />
      <path d="M17 31v12c8 7 22 7 30 0V31L32 38 17 31Z" />
      <path d="M58 25v15" />
      <circle cx="58" cy="43" r="3" />
    </svg>
  )
}

function SchoolIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M8 27 22 16l14 11v26H8V27Z" />
      <path d="m30 29 13-12 13 12v24H30V29Z" />
      <path d="M18 53V39h9v14M39 32h3m8 0h3m-14 8h3m8 0h3" />
      <path d="M20 14V8h4v4" />
    </svg>
  )
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <rect x="3" y="5" width="14" height="12" rx="2" />
      <path d="M6 3v4m8-4v4M3 9h14m-10 3h2m3 0h2m-7 2h2" />
    </svg>
  )
}

function EducationArtwork() {
  return (
    <svg className="education-artwork" viewBox="0 0 320 230" role="img" aria-label="Graduation cap resting on books">
      <defs>
        <linearGradient id="education-cap" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#287df0" />
          <stop offset="1" stopColor="#073d9d" />
        </linearGradient>
        <linearGradient id="education-book" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#83d8ff" />
          <stop offset="1" stopColor="#1688e8" />
        </linearGradient>
        <linearGradient id="education-page" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d8efff" />
        </linearGradient>
        <filter id="education-art-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="7" stdDeviation="5" floodColor="#2379c5" floodOpacity=".18" />
        </filter>
      </defs>
      <ellipse cx="160" cy="171" rx="116" ry="25" fill="#6fc8ff" opacity=".12" />
      <ellipse cx="160" cy="126" rx="121" ry="38" fill="none" stroke="#81d5ff" strokeWidth="3" opacity=".48" transform="rotate(-8 160 126)" />
      <path d="M53 139c32-42 178-61 224-17" fill="none" stroke="#a9e3ff" strokeWidth="3" opacity=".65" />
      <g filter="url(#education-art-shadow)">
        <path d="m66 154 153-17 42 17-153 25-42-13Z" fill="url(#education-page)" stroke="#45a9ed" strokeWidth="3" />
        <path d="m66 154 153-17v13L67 168v-14Z" fill="url(#education-book)" />
        <path d="m108 178 153-23v14l-153 25-42-13v-14l42 11Z" fill="#1477d7" />
        <path d="m108 178 153-23 23 11-155 27-21-5v-10Z" fill="url(#education-page)" stroke="#4aa5e7" strokeWidth="3" />
        <path d="m74 129 139-22 39 15-141 24-37-11Z" fill="url(#education-page)" stroke="#5aa9e7" strokeWidth="3" />
        <path d="m74 129 139-22v12L75 142l-1-13Z" fill="#68bdf5" />
        <path d="m84 113 76-37 84 34-82 40-78-37Z" fill="url(#education-cap)" />
        <path d="m84 113 78 37v11l-78-36v-12Z" fill="#0b4eb3" />
        <path d="m162 150 82-40v11l-82 40v-11Z" fill="#063a91" />
        <path d="m160 114 7 2 47 19v-7l-47-19-7 2Z" fill="#ffca42" />
        <path d="M213 135v27" stroke="#ffbf24" strokeWidth="4" />
        <path d="m213 160-7 13h14l-7-13Z" fill="#ffbd26" />
        <ellipse cx="160" cy="113" rx="7" ry="3" fill="#0b469e" />
      </g>
      <path d="m51 93 4 9 9 4-9 4-4 9-4-9-9-4 9-4 4-9Zm224-28 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z" fill="#48aaff" opacity=".85" />
    </svg>
  )
}

function HighlightIcon({ type }) {
  if (type === 'trophy') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M10 5h12v7a6 6 0 0 1-12 0V5Zm0 3H5v3a6 6 0 0 0 6 6m11-9h5v3a6 6 0 0 1-6 6m-5 4v5m-6 2h12m-9-7h6v5h-6z" />
      </svg>
    )
  }
  if (type === 'chart') {
    return (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d="M5 26h23M8 23v-7h5v7m3 0V11h5v12m3 0V6h5v17M6 11l7-5 6 4 8-7" />
        <path d="M23 3h4v4" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4 7c5-2 9-1 12 2v19c-3-3-7-4-12-2V7Zm24 0c-5-2-9-1-12 2v19c3-3 7-4 12-2V7Z" />
      <path d="M8 12c2 0 4 .3 5 1m-5 4c2 0 4 .3 5 1m11-6c-2 0-4 .3-5 1m5 4c-2 0-4 .3-5 1" />
    </svg>
  )
}

function EducationPage() {
  useEffect(() => {
    const elements = document.querySelectorAll('.education-reveal')
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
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
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <main className="education-page" aria-labelledby="education-title">
      <div className="education-background" aria-hidden="true">
        <span className="education-dot-pattern education-dot-pattern-top" />
        <span className="education-dot-pattern education-dot-pattern-bottom" />
        <span className="education-background-ring education-background-ring-left" />
        <span className="education-background-ring education-background-ring-right" />
        <span className="education-background-particle education-particle-one" />
        <span className="education-background-particle education-particle-two" />
      </div>

      <header className="education-heading education-reveal">
        <span className="education-journey-badge">
          <GraduationIcon />
          My Journey
        </span>
        <h1 id="education-title">Education</h1>
        <span className="education-heading-rule" aria-hidden="true" />
        <p>My academic journey and qualifications</p>
      </header>

      <div className="education-layout">
        <aside className="education-journey-card education-reveal" aria-label="Academic achievement">
          <EducationArtwork />
          <p className="education-quote">
            Learning today...<br />
            Building a better tomorrow.
          </p>
          <span className="education-star-rule" aria-hidden="true">✦</span>
          <div className="education-score">
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <rect x="5" y="25" width="10" height="18" rx="3" />
              <rect x="19" y="16" width="10" height="27" rx="3" />
              <rect x="33" y="7" width="10" height="36" rx="3" />
            </svg>
            <span>
              <small>CGPA</small>
              <strong>8.4 <b>/ 10</b></strong>
            </span>
          </div>
        </aside>

        <section className="education-details" aria-label="Education details">
          <div className="education-timeline" aria-hidden="true" />
          {educationRecords.map((record, index) => (
            <article
              className="education-record education-reveal"
              key={record.id}
              style={{ '--education-order': index }}
            >
              <span className="education-record-icon">
                {record.icon === 'graduation' ? <GraduationIcon /> : <SchoolIcon />}
              </span>
              <div className="education-record-copy">
                <h2>{record.title}</h2>
                <p className="education-institution">{record.institution}</p>
                <p className="education-result">{record.result}</p>
              </div>
              <span className="education-duration">
                <CalendarIcon />
                {record.duration}
              </span>
            </article>
          ))}

          <section className="education-highlights education-reveal" aria-labelledby="education-highlights-title">
            <h2 id="education-highlights-title">
              <span aria-hidden="true">★</span>
              Key Highlights
            </h2>
            <div className="education-highlight-list">
              <article className="education-highlight">
                <HighlightIcon type="book" />
                <p><strong>B.Tech CSE</strong><span>Current Degree</span></p>
              </article>
              <article className="education-highlight">
                <HighlightIcon type="trophy" />
                <p><strong>8.4 CGPA</strong><span>Overall Performance</span></p>
              </article>
              <article className="education-highlight">
                <HighlightIcon type="chart" />
                <p><strong>Strong Academic Base</strong><span>for a Tech Career</span></p>
              </article>
            </div>
          </section>
        </section>
      </div>
    </main>
  )
}

export default EducationPage
