import './PortfolioContact.css'

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/', icon: 'github' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/megalav', icon: 'linkedin' },
  { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
]

function ContactMark({ type }) {
  if (type === 'mail') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5" width="17" height="14" rx="3" />
        <path d="m5 7 7 5.5L19 7" />
      </svg>
    )
  }
  if (type === 'location') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 10.1c0 5-7 11-7 11s-7-6-7-11a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    )
  }
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="linkedin-mark" d="M5 9v10M5 5.5v.1M10 19v-5.3c0-2.7 5-3 5 0V19M10 10v9M3.5 3.5h17v17h-17z" />
      </svg>
    )
  }
  if (type === 'github') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.2a8.8 8.8 0 0 0-2.8 17.1c.4.1.6-.2.6-.4v-1.6c-2.5.5-3-1-3-1-.4-1-1-1.3-1-1.3-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.7.1-.6.3-1 .6-1.2-2-.2-4.1-1-4.1-4.4 0-1 .4-1.8.9-2.4-.1-.2-.4-1.1.1-2.3 0 0 .7-.2 2.4.9a8.2 8.2 0 0 1 4.4 0c1.7-1.1 2.4-.9 2.4-.9.5 1.2.2 2.1.1 2.3.6.6.9 1.4.9 2.4 0 3.4-2.1 4.2-4.1 4.4.3.3.6.8.6 1.6v2.4c0 .2.2.5.6.4A8.8 8.8 0 0 0 12 3.2Z" />
      </svg>
    )
  }
  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle className="instagram-dot" cx="17.5" cy="6.8" r="1" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 7.2a2.7 2.7 0 0 0-1.9-1.9C17.4 4.8 12 4.8 12 4.8s-5.4 0-7.1.5A2.7 2.7 0 0 0 3 7.2a28 28 0 0 0-.5 4.8 28 28 0 0 0 .5 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.1.5 7.1.5s5.4 0 7.1-.5a2.7 2.7 0 0 0 1.9-1.9 28 28 0 0 0 .5-4.8 28 28 0 0 0-.5-4.8Z" />
      <path className="youtube-play" d="m10 15.5 5-3.5-5-3.5z" />
    </svg>
  )
}

function ContactIllustration() {
  return (
    <svg
      className="connect-illustration"
      viewBox="0 0 640 500"
      role="img"
      aria-label="A glowing blue envelope with a letter, paper airplane, chat bubble and phone"
    >
      <defs>
        <radialGradient id="connect-glow">
          <stop stopColor="#4dd8ff" stopOpacity=".4" />
          <stop offset="1" stopColor="#6daaff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="connect-envelope" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#55d5ff" />
          <stop offset=".48" stopColor="#168dff" />
          <stop offset="1" stopColor="#3755e8" />
        </linearGradient>
        <linearGradient id="connect-flap" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#84edff" />
          <stop offset=".55" stopColor="#299eff" />
          <stop offset="1" stopColor="#475bf0" />
        </linearGradient>
        <linearGradient id="connect-paper" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff" />
          <stop offset="1" stopColor="#dff5ff" />
        </linearGradient>
        <linearGradient id="connect-phone" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#263c93" />
          <stop offset=".5" stopColor="#1377e8" />
          <stop offset="1" stopColor="#57d8ff" />
        </linearGradient>
        <filter id="connect-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#146cc9" floodOpacity=".24" />
        </filter>
        <filter id="connect-soft-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <ellipse cx="320" cy="284" rx="250" ry="176" fill="url(#connect-glow)" />
      <g className="connect-orbit connect-orbit-back" fill="none">
        <ellipse cx="320" cy="284" rx="232" ry="106" stroke="#53d8ff" strokeOpacity=".72" strokeWidth="2" />
        <ellipse cx="320" cy="284" rx="208" ry="88" stroke="#8feaff" strokeOpacity=".68" strokeWidth="1.5" />
      </g>
      <g className="connect-orbit connect-orbit-front" fill="none">
        <ellipse cx="320" cy="284" rx="244" ry="116" stroke="#168cff" strokeOpacity=".35" strokeWidth="1.5" />
      </g>
      <ellipse cx="320" cy="376" rx="192" ry="28" fill="#148dff" opacity=".14" filter="url(#connect-soft-glow)" />

      <g filter="url(#connect-shadow)">
        <path d="M171 232 320 329l149-97v139q0 17-17 17H188q-17 0-17-17Z" fill="url(#connect-envelope)" />
        <rect x="238" y="111" width="164" height="221" rx="18" fill="url(#connect-paper)" />
        <path d="M256 126h128a11 11 0 0 1 11 11v5H245v-5a11 11 0 0 1 11-11Z" fill="#fff" opacity=".65" />
        <text x="320" y="260" textAnchor="middle" fill="#117fea" fontFamily="Arial, sans-serif" fontSize="104" fontWeight="700">@</text>
        <path d="m171 232 149 113 149-113-149 160Z" fill="url(#connect-flap)" />
        <path d="m171 232 105 85-105 54ZM469 232l-105 85 105 54Z" fill="#82e6ff" opacity=".58" />
        <path d="m171 232 149 108 149-108" fill="none" stroke="#d3f8ff" strokeOpacity=".8" strokeWidth="3" />
      </g>

      <g className="connect-float-bubble" filter="url(#connect-shadow)">
        <path d="M111 104a22 22 0 0 1 22-22h77a22 22 0 0 1 22 22v31a22 22 0 0 1-22 22h-35l-25 20 5-20h-22a22 22 0 0 1-22-22Z" fill="url(#connect-envelope)" />
        <circle cx="157" cy="119" r="5" fill="#fff" />
        <circle cx="178" cy="119" r="5" fill="#fff" />
        <circle cx="199" cy="119" r="5" fill="#fff" />
      </g>

      <g className="connect-plane" filter="url(#connect-shadow)">
        <path d="m453 82 110-49-43 111-22-42-45-20Z" fill="url(#connect-envelope)" />
        <path d="m453 82 67 20 43-69Z" fill="#d9f9ff" opacity=".8" />
        <path d="m520 102-8 42 21-32" fill="#1779e8" />
      </g>

      <g className="connect-phone" transform="rotate(12 510 303)" filter="url(#connect-shadow)">
        <rect x="465" y="203" width="96" height="174" rx="20" fill="url(#connect-phone)" stroke="#d9f7ff" strokeWidth="3" />
        <rect x="474" y="218" width="78" height="144" rx="12" fill="#f3fbff" />
        <rect x="497" y="209" width="32" height="4" rx="2" fill="#b9eaff" />
        <circle cx="513" cy="257" r="19" fill="#caeaff" />
        <circle cx="513" cy="251" r="7" fill="#2388ee" />
        <path d="M500 271q13-17 26 0" fill="#2388ee" />
        <rect x="488" y="288" width="50" height="6" rx="3" fill="#318fe8" />
        <rect x="484" y="303" width="58" height="4" rx="2" fill="#b2d8f8" />
        <rect x="484" y="314" width="47" height="4" rx="2" fill="#b2d8f8" />
        <rect x="484" y="333" width="58" height="17" rx="8.5" fill="#168cff" />
      </g>

      <g className="connect-sparkles" fill="#2d9dff">
        <path d="M94 221q12-2 14-14 2 12 14 14-12 2-14 14-2-12-14-14Z" />
        <path d="M495 174q8-1 9-9 1 8 9 9-8 1-9 9-1-8-9-9Z" />
        <path d="M375 73q7-1 8-8 1 7 8 8-7 1-8 8-1-7-8-8Z" />
        <circle cx="132" cy="242" r="3" />
        <circle cx="444" cy="162" r="3" />
        <circle cx="565" cy="188" r="2.5" />
      </g>
    </svg>
  )
}

function PortfolioContact() {
  return (
    <section className="connect-page" aria-labelledby="connect-title">
      <span className="connect-orb connect-orb-top" aria-hidden="true" />
      <span className="connect-orb connect-orb-bottom" aria-hidden="true" />
      <span className="connect-dots connect-dots-top" aria-hidden="true" />
      <span className="connect-dots connect-dots-bottom" aria-hidden="true" />

      <div className="connect-layout">
        <div className="connect-copy">
          <span className="connect-badge">
            <span aria-hidden="true">✦</span>
            Contact Me
          </span>
          <h1 id="connect-title">
            Let&apos;s <span>Connect</span>
          </h1>
          <p className="connect-subtitle">
            <span />
            Have a project in mind? Let&apos;s talk!
            <span />
          </p>
          <p className="connect-description">
            I&apos;m always open to discussing new opportunities, collaborations,
            or just a friendly chat. <span aria-label="blue heart">💙</span>
          </p>

          <div className="connect-info-cards">
            <a className="connect-info-card" href="mailto:megalav2112@gmail.com">
              <span className="connect-info-icon"><ContactMark type="mail" /></span>
              <span className="connect-info-copy">
                <b>Email Me</b>
                <span>megalav2112@gmail.com</span>
              </span>
            </a>
            <div className="connect-info-card">
              <span className="connect-info-icon"><ContactMark type="location" /></span>
              <span className="connect-info-copy">
                <b>Location</b>
                <span>Puducherry, India</span>
              </span>
            </div>
            <a
              className="connect-info-card"
              href="https://www.linkedin.com/in/megalav"
              target="_blank"
              rel="noreferrer"
            >
              <span className="connect-info-icon"><ContactMark type="linkedin" /></span>
              <span className="connect-info-copy">
                <b>LinkedIn</b>
                <span>www.linkedin.com/in/megalav</span>
              </span>
            </a>
          </div>

          <div className="connect-social">
            <div className="connect-social-label"><span />Follow Me<span /></div>
            <nav className="connect-social-links" aria-label="Social media">
              {socialLinks.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                >
                  <ContactMark type={icon} />
                </a>
              ))}
            </nav>
          </div>
        </div>

        <figure className="connect-art">
          <ContactIllustration />
        </figure>
      </div>
    </section>
  )
}

export default PortfolioContact
