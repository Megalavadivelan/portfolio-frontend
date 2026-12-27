import { Link } from 'react-router-dom'

function ExternalLink({ href, children }) {
  if (!href) return null
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function ProjectDetails({ project }) {
  return (
    <section className="project-details" aria-labelledby="project-details-title">
      <Link className="project-details-back" to="/projects">← All Projects</Link>
      <article className="project-details-card">
        <img src={project.poster} alt={`${project.title} project poster`} />
        <div className="project-details-content">
          <h1 id="project-details-title">{project.title}</h1>
          <p>{project.description || 'Description not provided.'}</p>
          {project.duration && (
            <div className="project-details-section">
              <h2>Project Duration</h2>
              <p>{project.duration}</p>
            </div>
          )}
          {project.technologies.length > 0 && (
            <div className="project-details-section">
              <h2>Technologies Used</h2>
              <ul className="project-details-tags">
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          )}
          {project.features.length > 0 && (
            <div className="project-details-section">
              <h2>Features</h2>
              <ul className="project-details-features">
                {project.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
            </div>
          )}
          <div className="project-details-links">
            <ExternalLink href={project.frontendGithubUrl}>Frontend Repository</ExternalLink>
            <ExternalLink href={project.backendGithubUrl}>Backend Repository</ExternalLink>
            <ExternalLink href={project.githubUrl}>GitHub Repository</ExternalLink>
            <ExternalLink href={project.liveUrl}>Live Demo</ExternalLink>
          </div>
        </div>
      </article>
    </section>
  )
}

export default ProjectDetails
