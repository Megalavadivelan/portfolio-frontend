import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import useProjects from './useProjects'
import ProjectCard from './ProjectCard'
import ProjectDetails from './ProjectDetails'
import ProjectsIllustration from './ProjectsIllustration'
import '../styles/ProjectsPage.css'

function PortfolioProjects() {
  const { projectId } = useParams()
  const { projects, status, error, retry } = useProjects()
  const selectedProject = projects.find((project) => project.id === projectId)

  useEffect(() => {
    document.title = selectedProject
      ? `${selectedProject.title} · Megala V Portfolio`
      : 'Projects · Megala V Portfolio'
  }, [selectedProject])

  if (projectId && status === 'success' && selectedProject) {
    return (
      <main className="projects-page" aria-label={`${selectedProject.title} project details`}>
        <ProjectDetails project={selectedProject} />
      </main>
    )
  }

  if (projectId && status === 'success') {
    return (
      <main className="projects-page" aria-label="Project not found">
        <div className="projects-message" role="status">
          <p>This project could not be found.</p>
          <Link to="/projects">Back to Projects</Link>
        </div>
      </main>
    )
  }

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
        {status === 'loading' ? (
          <div className="projects-message" role="status">Loading projects…</div>
        ) : status === 'error' ? (
          <div className="projects-message projects-message-error" role="alert">
            <p>Unable to load projects: {error}</p>
            <button type="button" onClick={retry}>Try again</button>
          </div>
        ) : projects.length > 0 ? (
          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.id} />
            ))}
          </div>
        ) : (
          <div className="projects-message" role="status">No projects are available yet.</div>
        )}
      </section>

      <aside className="projects-github-banner">
        <span className="projects-banner-rocket" aria-hidden="true">🚀</span>
        <div>
          <h2>More Projects?</h2>
          <p>Explore my GitHub for more open-source work and contributions!</p>
        </div>
        <a href="https://github.com/Megalavadivelan" target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">◉</span> Visit My GitHub <span aria-hidden="true">→</span>
        </a>
      </aside>
    </main>
  )
}

export default PortfolioProjects
