import './terminal.css'

export type TerminalLine = {
  /** Command shown after the prompt. */
  command: string
  /** Optional muted output line beneath the command. */
  output?: string
}

type Props = {
  title?: string
  lines: TerminalLine[]
  className?: string
}

export function Terminal({ title = 'surmount — zsh', lines, className = '' }: Props) {
  return (
    <div className={`terminal ${className}`.trim()} role="img" aria-label={title}>
      <div className="terminal__bar">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--amber" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">{title}</span>
      </div>
      <div className="terminal__body">
        {lines.map((line) => (
          <div key={line.command} className="terminal__line">
            <code className="terminal__command">
              <span className="terminal__prompt">$</span>
              {line.command.replace(/^\$\s*/, ' ')}
            </code>
            {line.output ? (
              <span className="terminal__output">{line.output}</span>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  )
}
