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

export function AboutSection() {
  return (
    <section className="portfolio-section about-section" id="about">
      <article className="about-card reveal">
        <div className="about-content">
          <h2>A Little <span>About Me</span></h2>
          <p className="about-subtitle">LEARN <b>•</b> BUILD <b>•</b> INNOVATE</p>
          <div className="about-copy">
            <p>
              Hello! I&apos;m a passionate and enthusiastic final-year Computer Science and Engineering
              student with a strong interest in technology, software development, and Artificial
              Intelligence. I enjoy exploring new technologies, learning modern development tools,
              and transforming creative ideas into practical solutions.
            </p>
            <p>
              I have a keen interest in Full-Stack Web Development, Artificial Intelligence, Machine
              Learning, and Python programming. I enjoy working on projects that combine creativity,
              problem-solving, and technology to address real-world challenges. Through my academic
              projects and internship experiences, I have gained hands-on exposure to developing
              applications, understanding software development workflows, and working with different
              technologies.
            </p>
            <p>
              I have explored technologies such as HTML, CSS, JavaScript, React.js, Node.js, Express.js,
              MongoDB, and Python. I am also continuously expanding my knowledge of AI-powered
              applications and emerging technologies.
            </p>
            <p>
              I believe in continuous learning, consistency, and improving myself through practical
              experience. My goal is to become a skilled Software Engineer / AI Engineer, contribute
              to innovative projects, and build technology-driven solutions that make a meaningful impact.
            </p>
            <p>
              I&apos;m always excited to learn, experiment, collaborate, and turn new ideas into reality.
            </p>
          </div>
        </div>

        <div className="about-visual-column">
          <div className="about-illustration" aria-hidden="true">
            <div className="about-illustration-glow" />
            <div className="circuit circuit-one" />
            <div className="circuit circuit-two" />
            <div className="about-code-icon">&lt;/&gt;</div>
            <div className="about-ai-chip">
              <span>AI</span>
              <i /><i /><i /><i />
            </div>
            <div className="about-python-icon">
              <span className="python-head" />
              <span className="python-body" />
              <b />
            </div>
            <div className="about-laptop">
              <div className="about-laptop-screen">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="about-laptop-base" />
            </div>
            <div className="about-plant">
              <i /><i /><i /><i />
              <span />
            </div>
            <div className="about-books"><i /><i /></div>
            <span className="about-spark spark-a">✦</span>
            <span className="about-spark spark-b">✦</span>
          </div>

          <div className="about-pills" aria-label="Core skills">
            <span><b>&lt;/&gt;</b> Full-Stack Development</span>
            <span><b>AI</b> Artificial Intelligence</span>
            <span><b>Py</b> Python</span>
          </div>
        </div>
      </article>
    </section>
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

export function ResumeSection() {
  return (
    <section className="portfolio-section resume-section" id="resume">
      <div className="resume-card reveal">
        <div>
          <span>Resume</span>
          <h2>Want to know more about my journey?</h2>
          <p>Resume file and details have not been supplied yet.</p>
        </div>
        <button type="button" disabled>Resume pending</button>
      </div>
    </section>
  )
}
import SkillLogo from './SkillLogo'

