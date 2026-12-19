import { useEffect, useMemo, useState } from 'react'
import { skillsApi } from '../api/skills'
import SkillLogo from './SkillLogo'
import '../styles/SkillsPage.css'

const CATEGORIES = [
  { id: 'programming', label: 'Programming Languages', icon: '</>' },
  { id: 'frontend', label: 'Frontend Development', icon: '▣' },
  { id: 'backend', label: 'Backend Development', icon: '≡' },
  { id: 'database', label: 'Database', icon: '◉' },
  { id: 'ai', label: 'AI', icon: '✦' },
  { id: 'others', label: 'Others', icon: '★' },
]

const FALLBACK_SKILLS = [
  { name: 'Python', category: 'programming', proficiency: 50 },
  { name: 'JavaScript', category: 'programming', proficiency: 40 },
  { name: 'HTML', category: 'frontend', proficiency: 100 },
  { name: 'CSS', category: 'frontend', proficiency: 100 },
  { name: 'React.js', category: 'frontend', proficiency: 90 },
  { name: 'Node.js', category: 'backend', proficiency: 80 },
  { name: 'Express.js', category: 'backend', proficiency: 80 },
  { name: 'MongoDB', category: 'database', proficiency: 50 },
  { name: 'SQL', category: 'database', proficiency: 80 },
  { name: 'n8n', category: 'ai', proficiency: 30 },
  { name: 'Git & GitHub', category: 'others', proficiency: 60 },
]

const ORBIT_POSITIONS = [
  ['8%', '27%'],
  ['32%', '10%'],
  ['66%', '10%'],
  ['93%', '27%'],
  ['93%', '51%'],
  ['93%', '73%'],
  ['68%', '90%'],
  ['44%', '88%'],
  ['20%', '85%'],
  ['7%', '53%'],
  ['34%', '88%'],
]

const ALLOWED_NAMES = new Set(FALLBACK_SKILLS.map((skill) => skill.name.toLowerCase()))
const SKILL_ALIASES = {
  js: 'JavaScript',
  'node js': 'Node.js',
  'express js': 'Express.js',
  'react js': 'React.js',
  github: 'Git & GitHub',
  'git github': 'Git & GitHub',
}

function normalizeCategory(value) {
  const category = String(value || '').trim().toLowerCase()
  if (['programming', 'programming languages', 'language', 'languages'].includes(category)) return 'programming'
  if (['frontend', 'frontend development', 'front-end', 'front end'].includes(category)) return 'frontend'
  if (['backend', 'backend development', 'back-end', 'back end'].includes(category)) return 'backend'
  if (['database', 'databases', 'db'].includes(category)) return 'database'
  if (['ai', 'artificial intelligence', 'tools & cloud', 'tools', 'cloud'].includes(category)) return 'ai'
  if (['others', 'other', 'additional'].includes(category)) return 'others'
  return ''
}

function normalizeProficiency(value) {
  if (value === undefined || value === null || value === '') return null
  const match = String(value).match(/-?\d+(?:\.\d+)?/)
  if (!match) return null
  const number = Number(match[0])
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : null
}

function normalizeSkill(record) {
  const name = record?.name || record?.skillName || record?.title || record?.skill
  const category = normalizeCategory(record?.category || record?.categoryName || record?.skillCategory)
  if (!name || !category) return null

  const rawName = String(name).trim()
  const normalizedKey = rawName.toLowerCase()
  const normalizedName = SKILL_ALIASES[normalizedKey] || rawName
  const canonicalKey = normalizedName.toLowerCase()
  if (!ALLOWED_NAMES.has(canonicalKey) && category !== 'others') return null

  const proficiency = normalizeProficiency(
    record?.proficiency ??
      record?.proficiencyPercentage ??
      record?.percentage ??
      record?.levelPercentage ??
      record?.level,
  )

  return {
    id: record?._id || record?.id || `${category}-${canonicalKey}`,
    name: normalizedName,
    category,
    proficiency,
  }
}

function deduplicateSkills(skills) {
  const byName = new Map()
  skills.forEach((skill) => {
    const key = skill.name.toLowerCase()
    if (!byName.has(key)) byName.set(key, skill)
  })
  return [...byName.values()]
}

function SkillCard({ skill, index }) {
  const percentage = skill.proficiency ?? null
  return (
    <article className="skills-card" style={{ '--skill-delay': `${index * 55}ms` }}>
      <div className="skills-card-logo">
        <SkillLogo skill={skill.name} />
      </div>
      <div className="skills-card-copy">
        <h3>{skill.name}</h3>
        {percentage === null ? (
          <p className="skills-card-pending">Proficiency pending in Admin</p>
        ) : (
          <>
            <div className="skills-progress" aria-label={`${skill.name} proficiency: ${percentage}%`}>
              <span style={{ '--progress': `${percentage}%` }} />
            </div>
            <b>{percentage}%</b>
          </>
        )}
      </div>
    </article>
  )
}

function CountUpValue({ value, suffix = '', delay }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let frameId
    const startsAt = performance.now() + delay
    const duration = 850

    const updateCount = (now) => {
      const progress = Math.min(1, Math.max(0, (now - startsAt) / duration))
      const easedProgress = 1 - (1 - progress) ** 3
      setCount(Math.round(value * easedProgress))
      if (progress < 1) frameId = requestAnimationFrame(updateCount)
    }

    frameId = requestAnimationFrame(updateCount)
    return () => cancelAnimationFrame(frameId)
  }, [delay, value])

  return <b aria-label={`${value}${suffix}`}>{count}{suffix}</b>
}

function LaptopIllustration() {
  return (
    <div className="skills-laptop-stage" aria-label="VS Code laptop surrounded by floating technology logos">
      <div className="skills-orbit-glow" />
      {FALLBACK_SKILLS.map((skill, index) => (
        <div
          className="skills-orbit-track"
          key={skill.name}
          style={{
            '--orbit-delay': `${index * -0.47}s`,
            '--orbit-duration': `${4.8 + (index % 4) * 0.55}s`,
            '--orbit-x': ORBIT_POSITIONS[index][0],
            '--orbit-y': ORBIT_POSITIONS[index][1],
            '--logo-size': `${44 + (index % 3) * 8}px`,
          }}
          aria-hidden="true"
        >
          <div className="skills-orbit-logo">
            <SkillLogo skill={skill.name} />
          </div>
        </div>
      ))}
      <div className="skills-laptop">
        <div className="skills-laptop-screen">
          <div className="skills-laptop-camera" />
          <div className="skills-vscode-window">
            <div className="skills-vscode-titlebar">
              <div className="skills-vscode-controls"><i /><i /><i /></div>
              <span>portfolio — skills</span>
              <span className="skills-vscode-title-actions">⌕　⌘</span>
            </div>
            <div className="skills-vscode-workspace">
              <aside className="skills-vscode-activity" aria-hidden="true">
                <span>▤</span><span>⌕</span><span>⑂</span><span>◉</span>
              </aside>
              <aside className="skills-vscode-explorer" aria-hidden="true">
                <b>EXPLORER</b>
                <span className="skills-vscode-folder">⌄ portfolio</span>
                <span className="skills-vscode-file active">⚛ skills.jsx</span>
                <span className="skills-vscode-file">◈ app.py</span>
                <span className="skills-vscode-file">JS index.js</span>
                <span className="skills-vscode-file">◇ styles.css</span>
              </aside>
              <div className="skills-vscode-editor">
                <div className="skills-vscode-tabs">
                  <span className="active">⚛ skills.jsx</span>
                  <span>◈ app.py</span>
                </div>
                <div className="skills-vscode-code" aria-hidden="true">
                  <div><i>1</i><code><span className="token-purple">import</span> React <span className="token-purple">from</span> <em>&apos;react&apos;</em></code></div>
                  <div><i>2</i><code><span className="token-blue">const</span> skills = [</code></div>
                  <div><i>3</i><code>  <em>&apos;React&apos;</em>, <em>&apos;Node.js&apos;</em>,</code></div>
                  <div><i>4</i><code>  <em>&apos;Python&apos;</em>, <em>&apos;SQL&apos;</em></code></div>
                  <div><i>5</i><code>]</code></div>
                  <div><i>6</i><code><span className="token-purple">export default</span> <span className="token-yellow">function</span> App() {'{'}</code></div>
                  <div><i>7</i><code>  <span className="token-purple">return</span> <span className="token-blue">&lt;Learn</span> build innovate<span className="token-blue"> /&gt;</span></code></div>
                  <div><i>8</i><code>{'}'}</code></div>
                </div>
              </div>
            </div>
            <div className="skills-vscode-status">
              <span>⑂ main　✓ Ready</span><span>Ln 8, Col 1　UTF-8</span>
            </div>
          </div>
        </div>
        <div className="skills-laptop-base">
          <span />
        </div>
      </div>
      <div className="skills-orbit-ring ring-one" />
      <div className="skills-orbit-ring ring-two" />
    </div>
  )
}

function PortfolioSkills() {
  const [activeCategory, setActiveCategory] = useState('programming')
  const [skills, setSkills] = useState(FALLBACK_SKILLS)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    skillsApi
      .list()
      .then((records) => {
        if (!active) return
        const normalized = records.map(normalizeSkill).filter(Boolean)
        const liveSkills = deduplicateSkills(normalized)
        if (liveSkills.length > 0) {
          setSkills(liveSkills)
          setStatus('live')
          return
        }
        setSkills(FALLBACK_SKILLS)
        setStatus('fallback:No saved skills')
      })
      .catch((error) => {
        if (!active) return
        setSkills(FALLBACK_SKILLS)
        setStatus(`fallback:${error.message}`)
      })
    return () => {
      active = false
    }
  }, [])

  const visibleSkills = useMemo(
    () => skills.filter((skill) => skill.category === activeCategory),
    [activeCategory, skills],
  )
  const uniqueSkillCount = new Set(skills.map((skill) => skill.name.toLowerCase())).size
  const technologyCount = uniqueSkillCount > 10 ? '10+' : String(uniqueSkillCount)
  const technologyValue = Number.parseInt(technologyCount, 10)
  const statItems = [
    { icon: '</>', value: technologyValue, suffix: technologyCount.endsWith('+') ? '+' : '', label: 'Technologies' },
    { icon: '▣', value: 5, label: 'Projects' },
    { icon: '✧', value: 3, suffix: '+', label: 'Certifications' },
    { icon: '◇', value: 100, suffix: '%', label: 'Learning Mindset' },
  ]

  return (
    <main className="skills-page" aria-label="Skills page">
      <section className="skills-hero">
        <div className="skills-hero-copy">
          <div className="skills-kicker"><span>★</span> My Skills</div>
          <h1>My Technical <b>Skills</b></h1>
          <div className="skills-subtitle">Learn <i>•</i> Build <i>•</i> Innovate</div>
          <p>
            I have a strong foundation in modern technologies and constantly strive to enhance
            my skills to build innovative and impactful solutions.
          </p>
          <div className="skills-stats">
            {statItems.map((stat, index) => (
              <article
                key={stat.label}
                style={{
                  '--stat-delay': `${440 + index * 90}ms`,
                }}
              >
                <span>{stat.icon}</span>
                <div>
                  <CountUpValue value={stat.value} suffix={stat.suffix} delay={440 + index * 90} />
                  <p>{stat.label}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <LaptopIllustration />
      </section>

      <section className="skills-content">
        <div className="skills-tabs" role="tablist" aria-label="Skill categories">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              className={activeCategory === category.id ? 'active' : ''}
              type="button"
              role="tab"
              aria-selected={activeCategory === category.id}
              onClick={() => setActiveCategory(category.id)}
            >
              <span>{category.icon}</span>
              {category.label}
            </button>
          ))}
        </div>

        {status.startsWith('fallback') && (
          <p className="skills-data-note" role="status">
            Live skill data is unavailable. Showing the saved skill list.
          </p>
        )}

        <div className="skills-card-grid" key={activeCategory}>
          {visibleSkills.map((skill, index) => (
            <SkillCard skill={skill} index={index} key={skill.id || skill.name} />
          ))}
        </div>
        {visibleSkills.length === 0 && (
          <p className="skills-empty">No skills are assigned to this category yet.</p>
        )}
      </section>
    </main>
  )
}

export default PortfolioSkills
