import { PageTransition } from '../components/ui/PageTransition'
import { PageHero } from '../components/ui/PageHero'
import { FadeUp } from '../components/ui/FadeUp'
import { FOUNDERS } from '../data/site'
import './founders.css'

export function Founders() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="// the team"
        title="Founders"
        sub="A small team that believes good advice and good tooling come from the same place — actually doing the work."
      />

      <section className="section">
        <div className="container">
          {FOUNDERS.map((founder, index) => (
            <FadeUp key={founder.name} delay={0.06 * index}>
              <article className="founder">
                <aside className="founder__aside">
                  {founder.photo ? (
                    <img
                      src={founder.photo}
                      alt={`Portrait of ${founder.name}`}
                      className="founder__photo"
                      width={120}
                      height={120}
                      loading="lazy"
                    />
                  ) : (
                    <div className="founder__avatar" aria-hidden="true">
                      {founder.initials}
                    </div>
                  )}
                  <h2 className="founder__name">{founder.name}</h2>
                  <span className="founder__role eyebrow">{founder.role}</span>
                  <p className="founder__location">
                    <span aria-hidden="true">◍</span> {founder.location}
                  </p>
                  <a
                    href={founder.linkedin}
                    className="founder__link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${founder.name} on LinkedIn`}
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>

                  <div className="founder__credentials">
                    <span className="eyebrow eyebrow--muted">// credentials</span>
                    <ul>
                      {founder.credentials.map((credential) => (
                        <li key={credential}>{credential}</li>
                      ))}
                    </ul>
                  </div>
                </aside>

                <div className="founder__main">
                  <p className="founder__tagline">{founder.tagline}</p>

                  <div className="founder__bio">
                    {founder.bio.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </div>

                  <div className="founder__group">
                    <span className="eyebrow eyebrow--muted">// expertise</span>
                    <ul className="founder__tags">
                      {founder.expertise.map((item) => (
                        <li key={item} className="founder__tag">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="founder__group">
                    <span className="eyebrow eyebrow--muted">// experience</span>
                    <ul className="founder__roles">
                      {founder.experience.map((role) => (
                        <li key={`${role.title}-${role.company}`} className="founder__role-item">
                          <span className="founder__role-title">{role.title}</span>
                          <span className="founder__role-company">{role.company}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* Mission strip */}
      <section className="mission">
        <div className="container">
          <FadeUp>
            <span className="eyebrow">// why we exist</span>
            <p className="mission__text">
              Surmount AI exists to close the gap between strategy and execution.
              We advise tech startups like operators, and we build open-source
              tools that remove the friction we kept hitting ourselves — so teams
              can spend their energy on the problems that matter.
            </p>
          </FadeUp>
        </div>
      </section>
    </PageTransition>
  )
}
