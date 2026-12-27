import profilePhoto from '../assets/photocoat.jpeg'
import { Link } from 'react-router-dom'

function PortfolioHero() {
  return (
    <section className="portfolio-hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span>✦</span> Welcome to my Portfolio</div>
        <h1>Hi, I&apos;m <span>Megala V</span> <b>👋</b></h1>
        <h2>Aspiring Software Engineer</h2>
        <p>
          Building innovative solutions with Code, Creativity and a passion for Technology.
        </p>
        <div className="hero-actions">
          <Link className="primary-action" to="/resume">View Resume <span>↓</span></Link>
          <a className="secondary-action" href="/contact">Contact Me <span>✉</span></a>
        </div>
      </div>

      <div className="hero-portrait">
        <div className="portrait-glow" />
        <div className="portrait-ring">
          <img src={profilePhoto} alt="Megala V" />
        </div>
        <span className="floating-tech floating-react">⚛</span>
        <span className="floating-tech floating-code">&lt;/&gt;</span>
        <span className="floating-tech floating-python">Py</span>
        <span className="floating-tech floating-git">Git</span>
        <div className="portrait-note">Dream. Code.<br />Create. <span>♥</span></div>
      </div>
    </section>
  )
}

export default PortfolioHero
