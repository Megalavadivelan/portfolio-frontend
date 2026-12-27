import { Link } from 'react-router-dom'
import ProjectCard from './ProjectCard'
import useProjects from './useProjects'
import SkillLogo from './SkillLogo'

const skills = ['HTML', 'CSS', 'JS', 'Node JS', 'Express JS', 'React JS', 'Python', 'Git & GitHub']

function PortfolioOverview() {
  const { projects, status, error, retry } = useProjects()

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
        <div className="overview-illustration" aria-hidden="true">&lt;/&gt;</div>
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
        <div className="overview-project-list">
          {status === 'loading' && <p className="overview-project-message" role="status">Loading projects…</p>}
          {status === 'error' && (
            <div className="overview-project-message" role="alert">
              <span>Unable to load projects: {error}</span>
              <button type="button" onClick={retry}>Retry</button>
            </div>
          )}
          {status === 'success' && projects.length === 0 && (
            <p className="overview-project-message" role="status">No projects are available yet.</p>
          )}
          {status === 'success' && projects.map((project) => (
            <ProjectCard compact project={project} key={project.id} />
          ))}
        </div>
      </article>
    </section>
  )
}

export default PortfolioOverview

