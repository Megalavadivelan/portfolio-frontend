import { Link } from 'react-router-dom'

function ProjectCard({ project, compact = false }) {
  return (
    <article className={`project-card${compact ? ' project-card-compact' : ''}`}>
      <img src={project.poster} alt={`${project.title} project poster`} />
      {compact ? (
        <div className="project-card-compact-content">
          <h3>{project.title}</h3>
          <div className="project-card-compact-actions">
            <Link to={`/projects/${encodeURIComponent(project.id)}`}>View More</Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
            )}
          </div>
        </div>
      ) : (
        <div className="project-card-content">
          <h3>{project.title}</h3>
          <div className="project-card-actions">
            <Link to={`/projects/${encodeURIComponent(project.id)}`}>View More</Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                Live Demo
              </a>
            )}
          </div>
        </div>
      )}
    </article>
  )
}

export default ProjectCard
