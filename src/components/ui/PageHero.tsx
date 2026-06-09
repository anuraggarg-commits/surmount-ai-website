import { FadeUp } from './FadeUp'
import './page-hero.css'

type Props = {
  eyebrow: string
  title: string
  sub?: string
}

export function PageHero({ eyebrow, title, sub }: Props) {
  return (
    <section className="page-hero dot-grid">
      <div className="container page-hero__inner">
        <FadeUp>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="page-hero__title">{title}</h1>
          {sub ? <p className="page-hero__sub">{sub}</p> : null}
        </FadeUp>
      </div>
    </section>
  )
}
