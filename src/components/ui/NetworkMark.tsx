const nodes = [[40, 50], [150, 22], [262, 55], [280, 160], [240, 262], [55, 250]]

export function NetworkMark() {
  return (
    <svg viewBox="0 0 310 300" className="mx-auto w-full max-w-sm" aria-hidden>
      {nodes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1="155" y1="150" x2={x} y2={y} className="stroke-line" strokeWidth="2" />
          <circle cx={x} cy={y} r="10" className="fill-text" />
        </g>
      ))}
      <circle cx="155" cy="150" r="30" className="fill-accent" />
    </svg>
  )
}
