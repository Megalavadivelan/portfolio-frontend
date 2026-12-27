import { useEffect } from 'react'
import './ResumePage.css'

const resumeUrl = '/resume/Megala_V_Resume.pdf'

function ResumePage() {
  useEffect(() => {
    document.title = 'My Resume · Megala V Portfolio'
  }, [])

  return (
    <div className="subpage-content resume-page">
      <header className="resume-heading">
        <span className="resume-kicker">Professional profile</span>
        <h1>My Resume</h1>
        <p>Explore my professional profile, technical skills, education, and experience.</p>
      </header>

      <div className="resume-actions">
        <a className="resume-download" href={resumeUrl} download="Megala_V_Resume.pdf">
          <span aria-hidden="true">↓</span> Download Resume
        </a>
        <a className="resume-open" href={resumeUrl} target="_blank" rel="noreferrer">
          Open in New Tab <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="resume-viewer">
        <iframe
          src={`${resumeUrl}#toolbar=1&navpanes=0&scrollbar=1&view=FitH`}
          title="Megala V resume PDF"
        />
      </div>
    </div>
  )
}

export default ResumePage
