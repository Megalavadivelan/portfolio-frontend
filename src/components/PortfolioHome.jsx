import { useEffect } from 'react'
import PortfolioHero from './PortfolioHero'
import PortfolioOverview from './PortfolioOverview'
import HomeSections from './HomeSections'
import useProjects from './useProjects'
import useCertificates from './useCertificates'

function PortfolioHome() {
  const {
    projects,
    status: projectStatus,
    error: projectError,
    retry: retryProjects,
  } = useProjects()
  const {
    certificates,
    status: certificateStatus,
    error: certificateError,
    retry: retryCertificates,
  } = useCertificates()

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.12 },
    )
    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <main>
        <PortfolioHero />
        <section className="portfolio-stats" aria-label="Portfolio statistics">
          <article className="stat-card reveal"><span>▣</span><div><b>{projectStatus === 'success' ? projects.length : '—'}</b><p>Projects Completed</p></div></article>
          <article className="stat-card reveal"><span>✧</span><div><b>{certificateStatus === 'success' ? certificates.length : '—'}</b><p>Certifications</p></div></article>
          <article className="stat-card reveal"><span>◇</span><div><b>8.4</b><p>CGPA</p></div></article>
        </section>
        <PortfolioOverview
          projects={projects}
          projectStatus={projectStatus}
          projectError={projectError}
          retryProjects={retryProjects}
        />
        <HomeSections
          certificates={certificates}
          certificateStatus={certificateStatus}
          certificateError={certificateError}
          retryCertificates={retryCertificates}
        />
      </main>
      <footer className="portfolio-footer">
        <p>© {new Date().getFullYear()} Megala V · Public Portfolio</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default PortfolioHome
