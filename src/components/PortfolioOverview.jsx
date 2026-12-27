import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import SkillLogo from './SkillLogo'

const skills = ['HTML', 'CSS', 'JS', 'Node JS', 'Express JS', 'React JS', 'Python', 'Git & GitHub']

function FeaturedProjectSlider({ projects, status, error, retry }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const activeIndex = currentIndex >= projects.length ? 0 : currentIndex

  useEffect(() => {
    if (paused || projects.length <= 1) return undefined
    const timer = window.setInterval(() => {
      setCurrentIndex((index) => (index + 1) % projects.length)
    }, 4000)
    return () => window.clearInterval(timer)
  }, [paused, projects.length])

  const previous = () => {
    setCurrentIndex((index) => (index - 1 + projects.length) % projects.length)
  }
  const next = () => {
    setCurrentIndex((index) => (index + 1) % projects.length)
  }

  if (status === 'loading') {
    return <p className="overview-project-message" role="status">Loading projects…</p>
  }
  if (status === 'error') {
    return (
      <div className="overview-project-message" role="alert">
        <span>Unable to load projects: {error}</span>
        <button type="button" onClick={retry}>Retry</button>
      </div>
    )
  }
  if (projects.length === 0) {
    return <p className="overview-project-message" role="status">No projects are available yet.</p>
  }

  return (
    <div
      className="featured-project-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="featured-project-viewport">
        <div
          className="featured-project-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          aria-live="polite"
        >
          {projects.map((project) => (
            <article className="featured-project-card" key={project.id}>
              {project.poster && <img src={project.poster} alt={`${project.title} project poster`} />}
              <div>
                <span>Featured project</span>
                <h3>{project.title}</h3>
                {project.description && <p>{project.description}</p>}
                <div>
                  <Link to={`/projects/${encodeURIComponent(project.id)}`}>View More</Link>
                  {project.liveUrl
                    ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">Live Demo</a>
                    : <button type="button" disabled>Live Demo</button>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="featured-project-controls">
        <button type="button" onClick={previous} aria-label="Previous project">‹</button>
        <div>
          {projects.map((project, index) => (
            <button
              type="button"
              key={project.id}
              className={index === activeIndex ? 'active' : ''}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${project.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" onClick={next} aria-label="Next project">›</button>
      </div>
    </div>
  )
}

function PortfolioOverview({
  projects,
  projectStatus,
  projectError,
  retryProjects,
}) {

  return (
    <section className="portfolio-overview" aria-label="Portfolio overview">
      <article className="overview-card overview-about reveal">
        <div className="overview-card-heading">
          <span>👤</span>
          <h2>About Me</h2>
        </div>
        <p>
          Final Year Student Pursuing B.Tech in Computer Science and Engineering
          with a working knowledge of web development.
        </p>
        <div className="overview-note">Always eager to learn and grow ♥</div>
        <div className="overview-about-details">
          <div><span>Degree</span><b>B.Tech CSE (Final Year)</b></div>
          <div><span>Focus</span><b>AI, ML &amp; Full-Stack Web</b></div>
        </div>
        <div className="overview-about-tags" aria-label="Core interests">
          <span>React</span>
          <span>Python</span>
          <span>UI/UX</span>
        </div>
        <div className="overview-illustration" aria-hidden="true">&lt;/&gt;</div>
        <Link className="overview-about-link" to="/about">View More →</Link>
      </article>

      <article className="overview-card overview-skills reveal">
        <div className="overview-card-heading">
          <span>⚡</span>
          <h2>My Skills</h2>
          <a href="/skills">View All →</a>
        </div>
        <div className="overview-skills-grid">
          {skills.map((skill) => (
            <div key={skill}>
              <span className={`overview-skill-logo overview-skill-${skill.toLowerCase().replace(/[^a-z]/g, '')}`}>
                <SkillLogo skill={skill} />
              </span>
              <b>{skill}</b>
            </div>
          ))}
        </div>
      </article>

      <article className="overview-card overview-projects reveal">
        <div className="overview-card-heading">
          <span>▣</span>
          <h2>My Projects</h2>
          <Link to="/projects">View All →</Link>
        </div>
        <FeaturedProjectSlider
          projects={projects}
          status={projectStatus}
          error={projectError}
          retry={retryProjects}
        />
      </article>
    </section>
  )
}

export default PortfolioOverview

