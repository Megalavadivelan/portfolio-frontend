const skills = [
  ['HTML', 'Markup'],
  ['CSS', 'Styling'],
  ['JS', 'Language'],
  ['Node JS', 'Backend'],
  ['Express JS', 'Framework'],
  ['React JS', 'Frontend'],
  ['Python', 'Language'],
  ['Git & GitHub', 'Tools'],
]

const projects = [
  'Eventora',
  'Max - Fashion Store',
  'Ocean Academy',
  'Florist',
  'Spotify',
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading reveal">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function PlaceholderCard({ title, text }) {
  return (
    <div className="placeholder-card reveal">
      <span className="placeholder-icon">＋</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export function SkillsSection() {
  return (
    <section className="portfolio-section" id="skills">
      <SectionHeading eyebrow="What I use" title="My Skills" text="A focused set of technologies I use to build web experiences." />
      <div className="skills-grid">
        {skills.map(([name, category], index) => (
          <article className="skill-card reveal" key={name} style={{ '--delay': `${index * 45}ms` }}>
            <span className={`skill-logo skill-logo-${name.toLowerCase().replace(/[^a-z]/g, '')}`}>
              <SkillLogo skill={name} />
            </span>
            <h3>{name}</h3>
            <p>{category}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ProjectsSection() {
  return (
    <section className="portfolio-section" id="projects">
      <SectionHeading eyebrow="Selected work" title="My Projects" text="Project titles supplied for this portfolio." />
      <div className="projects-grid">
        {projects.map((title, index) => (
          <article className="project-card reveal" key={title} style={{ '--delay': `${index * 55}ms` }}>
            <div className={`project-preview project-${index}`}>
              <span>{title.slice(0, 1)}</span>
              <i />
            </div>
            <div className="project-content">
              <span className="project-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>Project description and technologies are awaiting details.</p>
              <div className="project-tags">
                <span>Details pending</span>
              </div>
              <div className="project-links">
                <button type="button" disabled>GitHub link pending</button>
                <button type="button" disabled>Live demo pending</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ExperienceSection() {
  return (
    <section className="portfolio-section" id="experience">
      <SectionHeading eyebrow="My journey" title="Experience" />
      <div className="timeline">
        <PlaceholderCard title="Experience details pending" text="Add organization, role, duration, description and technologies." />
      </div>
    </section>
  )
}

export function CertificationsSection() {
  return (
    <section className="portfolio-section" id="certifications">
      <SectionHeading eyebrow="Learning milestones" title="Certifications" />
      <div className="certification-grid">
        <PlaceholderCard title="Certification details pending" text="Add certificate title, organization, date and certificate preview." />
      </div>
    </section>
  )
}

import SkillLogo from './SkillLogo'

