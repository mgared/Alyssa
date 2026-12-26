import { InstagramIcon, MailIcon } from '../components/Icons'
import { instagramUrl, site } from '../data/site'
import { useContent } from '../lib/content'

// Shown to visitors until the site is launched (see `launched` in data/site.js).
export default function ComingSoon() {
  const { contact } = useContent().content
  return (
    <main className="soon">
      <img className="soon__logo" src="/logo.png" alt={site.name} width="739" height="279" />
      <p className="soon__text">New website coming soon</p>
      <div className="footer__icons">
        <a href={instagramUrl(contact.instagramHandle)} target="_blank" rel="noreferrer" aria-label="Instagram">
          <InstagramIcon size={15} />
        </a>
        <a href={`mailto:${contact.email}`} aria-label="Email">
          <MailIcon size={15} />
        </a>
      </div>
      <p className="soon__contact">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        {contact.instagramHandle && (
          <>
            {' · '}
            <a href={instagramUrl(contact.instagramHandle)} target="_blank" rel="noreferrer">@{contact.instagramHandle}</a>
          </>
        )}
      </p>
    </main>
  )
}
