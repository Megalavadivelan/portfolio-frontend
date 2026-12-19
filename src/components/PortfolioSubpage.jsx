import { useEffect } from 'react'
import PortfolioContact from './PortfolioContact'
import PortfolioProjects from './PortfolioProjects'
import PortfolioSkills from './PortfolioSkills'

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
      {isContactPage && <PortfolioContact />}
    </div>
  )
}

export default PortfolioSubpage
