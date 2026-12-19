import { projects } from '../data/projects.data'
import ProjectsIllustration from './ProjectsIllustration'
import '../styles/ProjectsPage.css'

const EMPTY_PROJECT_SLOTS = 6

function PortfolioProjects() {
  return (
    <main className="projects-page" aria-label="Projects page">
      <section className="projects-hero" aria-labelledby="projects-title">
        <ProjectsIllustration />
        <div className="projects-hero-copy">
          <span className="projects-badge"><span aria-hidden="true">★</span> My Works &amp; Creation</span>
          <h1 id="projects-title">My <span>Projects</span></h1>
          <h2 className="projects-learning-line">Learn <i>•</i> Build <i>•</i> Innovate</h2>
        </div>
      </section>

      <section className="projects-content" aria-label="Project collection">
        {projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>
                {project.image && <img src={project.image} alt="" />}
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>
                  {project.techStack.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <div className="project-card-links">
                  {project.githubUrl && <a href={project.githubUrl}>GitHub</a>}
                  {project.liveUrl && <a href={project.liveUrl}>Live Demo ↗</a>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="projects-grid projects-slot-grid" role="status">
            {Array.from({ length: EMPTY_PROJECT_SLOTS }, (_, index) => (
              <article className="project-slot-card" key={`project-slot-${index + 1}`}>
                <span className="project-slot-plus" aria-hidden="true">+</span>
                <h2>Project Slot — Coming Soon</h2>
                <p>Empty space reserved for your upcoming project</p>
                <button type="button" disabled>[ Add Project ]</button>
              </article>
            ))}
          </div>
        )}
      </section>

      <aside className="projects-github-banner">
        <span className="projects-banner-rocket" aria-hidden="true">🚀</span>
        <div>
          <h2>More Projects?</h2>
          <p>Explore my GitHub for more open-source work and contributions!</p>
        </div>
        <a href="https://github.com/Megalavadivelan" target="_blank" rel="noreferrer">
          <span aria-hidden="true">◉</span> Visit My GitHub <span aria-hidden="true">→</span>
        </a>
      </aside>
    </main>
  )
}

export default PortfolioProjects
