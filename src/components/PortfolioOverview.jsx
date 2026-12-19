const skills = ['HTML', 'CSS', 'JS', 'Node JS', 'Express JS', 'React JS', 'Python', 'Git & GitHub']

function PortfolioOverview() {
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
          <a href="/projects">View All →</a>
        </div>
        <div className="overview-project-preview">
          <div>
            <span>Eventora</span>
            <small>Project details pending</small>
          </div>
          <b>E</b>
        </div>
        <div className="overview-dots"><i /><i /><i /></div>
      </article>
    </section>
  )
}

export default PortfolioOverview
import SkillLogo from './SkillLogo'

