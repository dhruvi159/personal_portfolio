import type { Contact, Personal } from '../../types';
import './SiteFooter.css';

interface SiteFooterProps {
  contact: Contact;
  headline: string;
  personal: Personal;
}

export default function SiteFooter({ contact, headline, personal }: SiteFooterProps) {
  return (
    <footer className="site-footer" id="contact">
      <h2>{headline}</h2>
      <nav aria-label="Contact Dhruvi">
        {contact.email && (
          <a href={`mailto:${contact.email}`} aria-label="Email Dhruvi Lolariya">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="2" y="4" width="20" height="16" rx="2" /><path d="M3 6l9 7 9-7" />
            </svg>
          </a>
        )}
        <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Dhruvi Lolariya on LinkedIn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path fillRule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Zm1.3 8.4V20h3.2V9.4Zm1.6-5.3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 1 0 0-3.8ZM10 9.4V20h3.2v-5.4c0-3.5 4-3.5 4-.1V20h3.2v-6c0-5.8-5.2-5.9-7.3-3.2V9.4Z" />
          </svg>
        </a>
        <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="Dhruvi Lolariya on GitHub">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.79-.26.79-.56v-2.16c-3.23.7-3.91-1.37-3.91-1.37-.53-1.35-1.29-1.7-1.29-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.75.41-1.26.74-1.55-2.58-.3-5.29-1.29-5.29-5.74 0-1.27.45-2.31 1.2-3.12-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.19a11.1 11.1 0 0 1 5.83 0c2.22-1.5 3.2-1.19 3.2-1.19.64 1.6.24 2.78.12 3.08.75.81 1.2 1.85 1.2 3.12 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
          </svg>
        </a>
      </nav>
      <div className="site-footer__credits text-caption">
        <small>&copy; {personal.year} {personal.name}</small>
        <span>{personal.volume}</span>
        <a href="#index">Back to top <span aria-hidden="true">&uarr;</span></a>
      </div>
    </footer>
  );
}
