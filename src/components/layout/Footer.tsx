import { Link } from 'react-router-dom'
import { NAV_LINKS, TOOLS, CONTACT } from '../../data/site'
import './footer.css'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <span className="footer__wordmark">
            Surmount<span className="footer__dot">.</span>AI
          </span>
          <p className="footer__blurb">
            IT advisory &amp; consulting for tech startups, plus open-source AI
            tooling for MLOps and CI/CD.
          </p>
        </div>

        <nav className="footer__col" aria-label="Footer navigation">
          <h3 className="footer__heading eyebrow eyebrow--on-ink">Navigate</h3>
          <ul>
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="footer__link">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/contact" className="footer__link">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="footer__col">
          <h3 className="footer__heading eyebrow eyebrow--on-ink">Open Source</h3>
          <ul>
            {TOOLS.map((tool) => (
              <li key={tool.id}>
                <a
                  href={tool.repoUrl}
                  className="footer__link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {tool.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading eyebrow eyebrow--on-ink">Connect</h3>
          <ul>
            <li>
              <a href={`mailto:${CONTACT.email}`} className="footer__link">
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a
                href={CONTACT.linkedin}
                className="footer__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            {/* <li>
              <a
                href={CONTACT.github}
                className="footer__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li> */}
          </ul>
        </div>
      </div>

      <div className="container footer__bar">
        <span>© {year} Surmount AI. All rights reserved.</span>
        <span className="footer__bar-mono">Built for engineers.</span>
      </div>
    </footer>
  )
}
