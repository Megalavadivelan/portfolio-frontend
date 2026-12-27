import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import aboutHeroIllustration from '../assets/about-hero-illustration.png'
import '../styles/AboutPage.css'

const skills = [
  ['HTML', 100, '5'],
  ['CSS', 100, '3'],
  ['React JS', 90, '⚛'],
  ['Node JS', 80, 'N'],
  ['Express JS', 80, 'E'],
  ['SQL', 80, 'SQL'],
  ['Git & GitHub', 60, 'GH'],
  ['Python', 50, 'Py'],
  ['MongoDB', 50, 'DB'],
  ['JavaScript', 40, 'JS'],
  ['n8n', 30, 'n8n'],
]

const education = [
  {
    years: '2023 – 2027',
    degree: 'B.Tech Computer Science and Engineering',
    school: 'Rajiv Gandhi College of Engineering and Technology',
    result: 'CGPA: 8.4',
  },
  {
    years: '2022 – 2023',
    degree: 'Higher Secondary Education',
    school: 'Vivekanandha Higher Secondary School',
    result: 'Percentage: 72%',
  },
  {
    years: '2020 – 2021',
    degree: 'Secondary Education',
    school: 'Vivekanandha Higher Secondary School',
    result: 'Result: All Pass',
  },
]

const interests = [
  ['</>', 'Full-Stack Development'],
  ['AI', 'Artificial Intelligence'],
  ['ML', 'Machine Learning'],
  ['✧', 'Exploring New Technologies'],
  ['⌘', 'Problem Solving'],
]

function AboutPage() {
  const pageRef = useRef(null)

  useEffect(() => {
    const elements = pageRef.current?.querySelectorAll('.about-reveal') ?? []
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) {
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
    <main className="about-page" ref={pageRef} aria-labelledby="about-title">
      <div className="about-backdrop" aria-hidden="true">
        <div className="about-backdrop-glow" />
        <div className="about-backdrop-orbit" />
        <svg className="about-curve-lines" viewBox="0 0 1280 2200" preserveAspectRatio="none">
          <path d="M-80 210 C180 70 290 115 410 220 S680 330 820 205 1080 64 1370 160" />
          <path d="M-80 690 C190 555 260 690 410 650 S735 520 850 680 1120 785 1370 612" />
          <path d="M-80 1160 C180 1010 330 1130 460 1200 S760 1310 920 1160 1160 1030 1370 1170" />
          <path d="M-80 1660 C180 1510 310 1650 500 1720 S800 1820 940 1680 1170 1540 1370 1695" />
        </svg>
      </div>

      <div className="about-hero-container">
        <header className="about-hero about-reveal">
          <div className="about-hero-copy">
            <p className="about-intro-label"><span aria-hidden="true">✦</span> KNOW MORE ABOUT ME</p>
            <h1 id="about-title">About <span>Me</span></h1>
            <p className="about-subtitle">Aspiring Software Engineer | AI &amp; Full-Stack Developer</p>
            <div className="about-title-underline" aria-hidden="true" />
            <p className="about-introduction">
              I&apos;m Megala V, a passionate final-year B.Tech Computer Science and Engineering student,
              focused on building innovative solutions and exploring modern technologies in Software
              Development and Artificial Intelligence.
            </p>
            <a className="about-action" href="#about-journey">
              Explore My Journey <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div
            className="about-hero-art"
            aria-hidden="true"
            style={{ backgroundImage: `url(${aboutHeroIllustration})` }}
          >
            <span className="about-hero-pill about-hero-pill-cse">B.Tech CSE • 8.35 CGPA</span>
            <span className="about-hero-pill about-hero-pill-ai">AI &amp; Full-Stack</span>
            <span className="about-hero-pill about-hero-pill-stack">React &amp; Python</span>
          </div>
        </header>
      </div>

      <section className="about-who about-reveal" aria-labelledby="about-who-title">
        <div className="about-who-copy">
          <p className="about-section-kicker"><span aria-hidden="true">✦</span> A LITTLE ABOUT ME</p>
          <h2 id="about-who-title">Who <span>Am I?</span></h2>
          <p>
            I&apos;m a Computer Science Engineering student at Rajiv Gandhi College of Engineering
            and Technology, with a strong interest in Full-Stack Web Development, Artificial
            Intelligence, and Machine Learning. I enjoy learning new technologies, solving problems,
            and building practical applications.
          </p>
          <div className="about-role-labels" aria-label="Personal strengths">
            <span>Developer</span>
            <span>Problem Solver</span>
            <span>Tech Enthusiast</span>
          </div>
        </div>
        <div className="about-code-scene" aria-hidden="true">
          <svg viewBox="0 0 520 320">
            <defs>
              <linearGradient id="about-screen" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#0b2e75" />
                <stop offset="1" stopColor="#111b5c" />
              </linearGradient>
              <linearGradient id="about-screen-edge" x1="0" x2="1">
                <stop offset="0" stopColor="#18ddff" />
                <stop offset="1" stopColor="#8a56ff" />
              </linearGradient>
            </defs>
            <path className="about-code-arrow" d="M22 82 C82 42 106 70 126 92 M112 80 L128 93 L107 98" />
            <rect className="about-code-screen" x="104" y="36" width="354" height="220" rx="18" fill="url(#about-screen)" stroke="url(#about-screen-edge)" strokeWidth="4" />
            <path className="about-code-base" d="M83 267 H480 L451 289 H107 Z" fill="#111b55" stroke="#438fff" strokeWidth="3" />
            <circle cx="126" cy="59" r="4" fill="#41e7ff" />
            <circle cx="143" cy="59" r="4" fill="#4f9cff" />
            <circle cx="160" cy="59" r="4" fill="#a665ff" />
            <path className="about-code-line about-line-cyan" d="M145 99 H188 M161 124 H247 M145 149 H216 M161 174 H290 M145 199 H225" />
            <path className="about-code-line about-line-purple" d="M198 99 H285 M258 124 H355 M228 149 H319 M302 174 H375 M236 199 H337" />
            <path className="about-code-line about-line-blue" d="M293 99 H355 M366 124 H408 M330 149 H399 M383 174 H416 M349 199 H401" />
            <text x="247" y="282" className="about-code-logo">&lt; / &gt;</text>
          </svg>
          <span className="about-code-note">IDEAS INTO REALITY</span>
        </div>
      </section>

      <section className="about-journey about-reveal" id="about-journey" aria-labelledby="about-journey-title">
        <div className="about-journey-art" aria-hidden="true">
          <span className="about-journey-orbit" />
          <svg viewBox="0 0 460 330">
            <path className="about-journey-trail" d="M60 255 C115 180 196 285 275 205 S356 113 400 95" />
            <path d="M65 251 L77 237 L85 260 Z" fill="#47dfff" />
            <rect className="about-journey-screen" x="65" y="159" width="254" height="151" rx="13" fill="#0b194c" stroke="#3278ff" strokeWidth="3" transform="rotate(-7 192 235)" />
            <rect className="about-journey-screen-inner" x="82" y="175" width="220" height="113" rx="7" fill="#061337" transform="rotate(-7 192 235)" />
            <path className="about-code-line about-line-purple" d="M111 204 L155 198 M105 224 L197 213 M116 245 L177 238 M107 264 L226 250" />
            <path className="about-code-line about-line-cyan" d="M166 198 L204 194 M207 212 L256 207 M183 237 L244 231 M231 250 L272 246" />
            <path d="M328 89 C336 68 359 57 376 70 L390 84 L376 102 L355 105 L340 122 L326 114 L332 101 Z" fill="#792cff" stroke="#b57aff" strokeWidth="3" />
            <path d="M377 71 L397 48 L401 83 M340 121 L328 143 L351 126" fill="none" stroke="#43dcff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="408" cy="47" r="5" fill="#b57aff" />
          </svg>
          <span className="about-journey-code" aria-hidden="true">&lt;/&gt;</span>
        </div>
        <div className="about-journey-copy">
          <p className="about-section-kicker"><span aria-hidden="true">↗</span> ALWAYS MOVING FORWARD</p>
          <h2 id="about-journey-title">My <span>Journey</span></h2>
          <p>
            From a curious learner to an aspiring developer, my journey has been filled with
            continuous learning, building projects, and exploring new technologies. I aim to grow as
            a skilled Software Engineer and contribute to impactful innovations in the technology
            industry.
          </p>
          <Link className="about-action" to="/projects">
            View My Projects <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="about-skills about-reveal" aria-labelledby="about-skills-title">
        <div className="about-skills-copy">
          <p className="about-section-kicker"><span aria-hidden="true">▮</span> TOOLS I BUILD WITH</p>
          <h2 id="about-skills-title">My <span>Skills</span></h2>
          <p>A blend of technical and creative skills to build modern solutions.</p>
        </div>
        <ul className="about-skills-cloud" aria-label="Skills and proficiency">
          {skills.map(([name, level, symbol]) => (
            <li className="about-skill" key={name} style={{ '--skill-progress': `${level}%` }}>
              <span className="about-skill-ring"><span>{symbol}</span></span>
              <span className="about-skill-name">{name}</span>
              <span className="about-skill-level">{level}%</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-lower about-reveal" aria-label="Education and interests">
        <div className="about-education">
          <p className="about-section-kicker"><span aria-hidden="true">⌂</span> LEARNING MILESTONES</p>
          <h2>My <span>Education</span></h2>
          <ol className="about-education-timeline">
            {education.map((item) => (
              <li key={item.years}>
                <span className="about-timeline-dot" aria-hidden="true" />
                <div className="about-education-entry">
                  <span className="about-education-years">{item.years}</span>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                  <span className="about-education-result">{item.result}</span>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="about-interests" aria-labelledby="about-interests-title">
          <p className="about-section-kicker"><span aria-hidden="true">♡</span> THINGS THAT INSPIRE ME</p>
          <h2 id="about-interests-title">My <span>Interests</span></h2>
          <p className="about-interests-intro">Beyond coding, I love exploring new things and staying updated with the latest trends.</p>
          <ul className="about-interest-cloud">
            {interests.map(([symbol, label]) => (
              <li key={label}>
                <span aria-hidden="true">{symbol}</span>
                <span>{label}</span>
              </li>
            ))}
          </ul>
          <span className="about-interest-orbit" aria-hidden="true">✦</span>
        </div>
      </section>

      <section className="about-connect about-reveal" aria-labelledby="about-connect-title">
        <span className="about-connect-icon" aria-hidden="true">✉</span>
        <div>
          <p className="about-section-kicker">ONE GOOD CONVERSATION CAN START ANYTHING</p>
          <h2 id="about-connect-title">Let&apos;s <span>Connect!</span></h2>
          <p>Feel free to reach out for collaborations, opportunities, or just a tech conversation!</p>
        </div>
        <Link className="about-action about-connect-action" to="/contact">
          Get in Touch <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  )
}

export default AboutPage
