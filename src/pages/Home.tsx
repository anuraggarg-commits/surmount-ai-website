import { Link } from 'react-router-dom'
import { PageTransition } from '../components/ui/PageTransition'
import { FadeUp } from '../components/ui/FadeUp'
import { Button } from '../components/ui/Button'
import { SectionHeader } from '../components/ui/SectionHeader'
import { TOOLS } from '../data/site'
import './home.css'

export function Home() {
  return (
    <PageTransition>
      {/* ---------- Hero ---------- */}
      <section className="hero dot-grid" aria-labelledby="hero-heading">
        <div className="container hero__inner">
          <FadeUp className="hero__copy">
            <span className="eyebrow">// IT advisory · open-source AI tooling</span>
            <h1 id="hero-heading" className="hero__title">
              Surmount&nbsp;<span className="hero__accent">AI</span>
            </h1>
            <p className="hero__tagline">
              Let&apos;s surmount what&apos;s slowing you down.
            </p>
            <p className="hero__desc">
              We help businesses solve their IT and organisational challenges and by the way, we are AI Consultants as well.  
            </p>
            <div className="hero__actions">
              <Button to="/offerings" variant="on-ink" size="lg">
                See Offerings
              </Button>
              <Button to="/founders" variant="outline" size="lg">
                Meet the Team
              </Button>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ---------- IT Consulting & Advisory (first) ---------- */}
      <section className="section" aria-labelledby="advisory-heading">
        <div className="container">
          <FadeUp>
            <div className="advisory-band">
              <div className="advisory-band__copy">
                <span className="eyebrow">// it consulting &amp; advisory</span>
                <h2 id="advisory-heading" className="advisory-band__title">
                  Strategy &amp; growth consulting for tech startups
                </h2>
                <p className="advisory-band__lead">
                  Our core practice. Hands-on advisory on strategy, product
                  direction, and a growth motion that actually compounds — from
                  people who have shipped real systems. We work inside your team,
                  not from the sidelines.
                </p>
                <ul className="feature-list">
                  <li>Strategy &amp; positioning for early and growth-stage startups</li>
                  <li>Product and technical direction reviews</li>
                  <li>Go-to-market and growth motion design</li>
                </ul>
                <div className="advisory-band__actions">
                  <Button to="/offerings" variant="primary">
                    Explore advisory
                  </Button>
                  <Button to="/contact" variant="ghost">
                    Start a conversation
                  </Button>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ---------- Open-source tools (lower) ---------- */}
      <section className="section section--subtle" aria-labelledby="tools-heading">
        <div className="container">
          <FadeUp>
            <SectionHeader
              eyebrow="// also: open source"
              heading="Tools we build along the way"
              sub="Free, inspectable utilities that fix the hard parts of MLOps and CI/CD — born from problems we kept hitting ourselves."
              align="center"
            />
          </FadeUp>

          <div className="tools-grid">
            {TOOLS.map((tool, index) => (
              <FadeUp key={tool.id} delay={0.08 * (index + 1)}>
                <article className="card card--tool">
                  <span className="eyebrow">// {tool.id}</span>
                  <h3 className="card__title">{tool.name}</h3>
                  <p className="card__text">{tool.tagline}</p>
                  <code className="card__command">{tool.command}</code>
                  <Link
                    to="/offerings"
                    className="card__link"
                    aria-label={`Learn more about ${tool.name}`}
                  >
                    Learn more <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Why Surmount ---------- */}
      <section className="section section--subtle" aria-labelledby="why-heading">
        <div className="container">
          <FadeUp>
            <SectionHeader
              eyebrow="// why surmount"
              heading="Built by people who do the work"
              align="center"
            />
          </FadeUp>

          <div className="why">
            <FadeUp className="why__card">
              <span className="why__stat">01</span>
              <span className="why__stat-label eyebrow eyebrow--muted">
                Strategy → execution
              </span>
              <h3 className="why__title">Advisory grounded in engineering</h3>
              <p>
                Our strategy advice comes from people who have shipped real
                systems. We translate boardroom goals into technical reality —
                and back again — without the hand-waving.
              </p>
            </FadeUp>

            <FadeUp className="why__card" delay={0.1}>
              <span className="why__stat">02</span>
              <span className="why__stat-label eyebrow eyebrow--muted">
                Open by default
              </span>
              <h3 className="why__title">Open source, by default</h3>
              <p>
                env-doctor and Auto Anchor are free, inspectable, and built to
                earn trust. We solve our own pain in the open so your team can
                build on something real.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ---------- CTA banner ---------- */}
      <section className="cta-banner" aria-labelledby="cta-heading">
        <div className="container cta-banner__inner">
          <FadeUp>
            <h2 id="cta-heading" className="cta-banner__title">
              Ready to move faster?
            </h2>
            <p className="cta-banner__sub">
              Advisory engagement or a question about our tools — we read every
              message.
            </p>
            <Button to="/contact" variant="on-ink" size="lg">
              Get in Touch
            </Button>
          </FadeUp>
        </div>
      </section>
    </PageTransition>
  )
}
