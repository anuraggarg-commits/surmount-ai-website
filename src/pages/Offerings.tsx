import { PageTransition } from '../components/ui/PageTransition'
import { PageHero } from '../components/ui/PageHero'
import { FadeUp } from '../components/ui/FadeUp'
import { Button } from '../components/ui/Button'
import { Terminal } from '../components/ui/Terminal'
import { TOOLS } from '../data/site'
import './offerings.css'

export function Offerings() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="// what we build & advise"
        title="Offerings"
        sub="Two ways we move the needle: senior advisory for tech startups, and open-source tools that take the pain out of MLOps and CI/CD."
      />

      <div className="container">
        {/* ---------- Advisory ---------- */}
        <section className="offering offering--advisory" id="advisory">
          <FadeUp>
            <article className="advisory-card">
              <div className="advisory-card__body">
                <span className="eyebrow">// advisory</span>
                <h2 className="offering__title">Consulting &amp; strategy advisory</h2>
                <p className="offering__lead">
                  We partner with tech startups on the decisions that compound:
                  positioning, product direction, and a growth motion that holds
                  up under scrutiny. Practical, embedded, and grounded in
                  engineering reality.
                </p>
                <ul className="checklist">
                  <li>Strategy &amp; positioning for early and growth-stage startups</li>
                  <li>Product and technical direction reviews</li>
                  <li>Go-to-market and growth motion design</li>
                  <li>Hands-on, embedded engagements — not slide decks</li>
                </ul>
                <Button to="/contact" variant="primary">
                  Start a conversation
                </Button>
              </div>
            </article>
          </FadeUp>
        </section>

        {/* ---------- Tools ---------- */}
        {TOOLS.map((tool, index) => (
          <section className="offering" id={tool.id} key={tool.id}>
            <div className={`offering__split ${index % 2 === 1 ? 'offering__split--reverse' : ''}`}>
              <FadeUp className="offering__text">
                <span className="eyebrow">// open source</span>
                <h2 className="offering__title">{tool.name}</h2>
                <p className="offering__lead">{tool.tagline}</p>

                <div className="offering__block">
                  <h3 className="offering__sub">The problem</h3>
                  <p>{tool.problem}</p>
                </div>
                <div className="offering__block">
                  <h3 className="offering__sub">What it does</h3>
                  <p>{tool.solution}</p>
                </div>

                <ul className="checklist">
                  {tool.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <div className="stack">
                  {tool.stack.map((tech) => (
                    <span key={tech} className="stack__badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <Button href={tool.repoUrl} variant="outline">
                  View on GitHub <span aria-hidden="true">↗</span>
                </Button>
              </FadeUp>

              <FadeUp className="offering__visual" delay={0.1}>
                <Terminal
                  title={`${tool.id} — zsh`}
                  lines={[{ command: tool.command.replace(/^\$\s*/, '') }]}
                />
              </FadeUp>
            </div>
          </section>
        ))}
      </div>
    </PageTransition>
  )
}
