import InvitationPage from './InvitationPage'
import { templates, sample } from './template-data'
import './gallery.css'

export default function TemplatePreview() {
  const param = window.location.pathname.split('/')[2]
  const templateId = templates.some(t => t.id === param) ? param : '1'
  return (
    <>
      <InvitationPage invitation={{ ...sample, templateId }} />
      <nav className="preview-bar">
        <a href="/templates">{'\u2190'} Template lain</a>
        <a href={`/create?template=${templateId}`}>Gunakan desain ini</a>
      </nav>
    </>
  )
}

