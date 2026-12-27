import { Link } from 'react-router-dom'
import { getCertificateFileUrl } from '../api/certificates'
import useExperiences from './useExperiences'
import './HomeSections.css'

function CertificatePreview({ certificate }) {
  const url = getCertificateFileUrl(certificate)
  if (certificate.fileType === 'application/pdf') {
    return (
      <iframe
        src={`${url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
        title={`${certificate.title} certificate`}
        loading="lazy"
      />
    )
  }

  return (
    <img
      src={url}
      alt={`${certificate.title} certificate`}
      loading="lazy"
    />
  )
}

function HomeCertificates({ certificates, status, error, retry }) {
  return (
    <section className="home-section home-certificates-section" aria-labelledby="home-certificates-title">
      <div className="home-section-heading">
        <div>
          <span>Learning milestones</span>
          <h2 id="home-certificates-title">My Certificates</h2>
        </div>
        <Link to="/certificates">View More <span aria-hidden="true">→</span></Link>
      </div>

      {status === 'loading' ? (
        <p className="home-section-message" role="status">Loading certificates…</p>
      ) : status === 'error' ? (
        <div className="home-section-message home-section-error" role="alert">
          <p>Unable to load certificates: {error}</p>
          <button type="button" onClick={retry}>Try again</button>
        </div>
      ) : (
        <div className="home-certificate-grid">
          {certificates.slice(0, 3).map((certificate) => (
            <article className="home-certificate-card" key={certificate.id}>
              <div className="home-certificate-preview">
                <CertificatePreview certificate={certificate} />
              </div>
              <div>
                <span>{certificate.issuingOrganization}</span>
                <h3>{certificate.title}</h3>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function HomeExperience() {
  const { experiences, status, error, retry } = useExperiences()

  return (
    <section className="home-section home-experience-section" aria-labelledby="home-experience-title">
      <div className="home-section-heading">
        <div>
          <span>My journey</span>
          <h2 id="home-experience-title">Experience</h2>
        </div>
        <Link to="/experience">View More <span aria-hidden="true">→</span></Link>
      </div>

      {status === 'loading' ? (
        <p className="home-section-message" role="status">Loading experience…</p>
      ) : status === 'error' ? (
        <div className="home-section-message home-section-error" role="alert">
          <p>Unable to load experience: {error}</p>
          <button type="button" onClick={retry}>Try again</button>
        </div>
      ) : (
        <div className="home-experience-list">
          {experiences.slice(0, 3).map((experience, index) => (
            <article key={experience._id || `${experience.role}-${experience.companyName}-${index}`}>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{experience.role}</h3>
                <p>{experience.companyName}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

function HomeContactCTA() {
  return (
    <section className="home-contact-cta" aria-labelledby="home-contact-title">
      <div>
        <span>Let&apos;s work together</span>
        <h2 id="home-contact-title">Have a project in mind?</h2>
        <p>Let&apos;s connect and turn your next idea into a polished digital experience.</p>
      </div>
      <Link to="/contacts">Get in Touch <span aria-hidden="true">→</span></Link>
    </section>
  )
}

function HomeSections({ certificates, certificateStatus, certificateError, retryCertificates }) {
  return (
    <div className="home-sections">
      <HomeExperience />
      <HomeCertificates
        certificates={certificates}
        status={certificateStatus}
        error={certificateError}
        retry={retryCertificates}
      />
      <HomeContactCTA />
    </div>
  )
}

export default HomeSections
