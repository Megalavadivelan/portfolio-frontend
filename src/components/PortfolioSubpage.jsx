import { useEffect } from 'react'
import PortfolioContact from './PortfolioContact'
import PortfolioProjects from './PortfolioProjects'
import PortfolioExperience from './PortfolioExperience'
import PortfolioSkills from './PortfolioSkills'
import AboutPage from './AboutPage'
import EducationPage from './EducationPage'

function PortfolioSubpage({ title }) {
  const isContactPage = title === 'Contact'

  useEffect(() => {
    document.title = `${title} · Megala V Portfolio`
  }, [title])

  return (
    <div
      className={`subpage-content${isContactPage ? ' contact-page-shell' : ''}`}
      aria-label={`${title} page`}
    >
      {title === 'Skills' && <PortfolioSkills />}
      {title === 'Projects' && <PortfolioProjects />}
      {title === 'Experience' && <PortfolioExperience />}
      {title === 'About' && <AboutPage />}
      {title === 'Education' && <EducationPage />}
      {isContactPage && <PortfolioContact />}
    </div>
  )
}

export default PortfolioSubpage
