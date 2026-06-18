type LogoProps = {
  compact?: boolean
}

const letters = [
  ['K', 'text-brand-coral'],
  ['i', 'text-brand-sun'],
  ['d', 'text-brand-teal'],
  ['r', 'text-brand-lime'],
  ['o', 'text-brand-sky'],
  ['v', 'text-brand-violet'],
  ['e', 'text-brand-pink'],
] as const

export function Logo({ compact = false }: LogoProps) {
  return (
    <div
      className={`font-display font-black tracking-[-0.08em] ${
        compact ? 'text-4xl' : 'text-[3.35rem]'
      }`}
      aria-label="Kidrove"
    >
      {letters.map(([letter, className]) => (
        <span key={letter + className} className={className}>
          {letter}
        </span>
      ))}
    </div>
  )
}
