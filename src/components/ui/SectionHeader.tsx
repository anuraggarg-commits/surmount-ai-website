import './section-header.css'

type Props = {
  eyebrow?: string
  heading: string
  sub?: string
  align?: 'left' | 'center'
}

export function SectionHeader({ eyebrow, heading, sub, align = 'left' }: Props) {
  return (
    <header className={`section-header section-header--${align}`}>
      {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
      <h2 className="section-header__title">{heading}</h2>
      {sub ? <p className="section-header__sub">{sub}</p> : null}
    </header>
  )
}
