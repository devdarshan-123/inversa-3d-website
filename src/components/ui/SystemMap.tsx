import { services } from '../../data/content'

/**
 * Software architecture diagram — every capability is a node wired into one
 * central system spine, with data flowing along the links. Pure monochrome,
 * no 3D cost. The hovered service lights up its node.
 */
export function SystemMap({ active }: { active: number | null }) {
  const W = 380
  const H = 560
  const coreX = W / 2
  const top = 56
  const bottom = H - 56
  const n = services.length
  const nodes = services.map((s, i) => {
    const y = top + ((bottom - top) * i) / (n - 1)
    const side = i % 2 === 0 ? -1 : 1
    const x = coreX + side * (78 + (i % 3) * 14)
    return { ...s, x, y, side }
  })

  return (
    <div className="glass relative h-full w-full overflow-hidden rounded-2xl border border-white-08">
      {/* faint blueprint grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute left-4 top-4 font-mono text-[0.6rem] uppercase tracking-eyebrow text-white-40">
        System architecture
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
        {/* central spine */}
        <line x1={coreX} y1={top - 8} x2={coreX} y2={bottom + 8} stroke="#fff" strokeOpacity="0.16" strokeWidth="1" />
        <circle cx={coreX} cy={top - 8} r="3" fill="#fff" fillOpacity="0.6" />
        <circle cx={coreX} cy={bottom + 8} r="3" fill="#fff" fillOpacity="0.6" />

        {nodes.map((node, i) => {
          const on = active === i
          const midX = (coreX + node.x) / 2
          return (
            <g key={node.id}>
              {/* connector with flowing data */}
              <path
                d={`M ${coreX} ${node.y} C ${midX} ${node.y}, ${midX} ${node.y}, ${node.x} ${node.y}`}
                fill="none"
                stroke="#fff"
                strokeOpacity={on ? 0.7 : 0.22}
                strokeWidth="1"
                className="link-flow"
                style={{ transition: 'stroke-opacity 0.4s' }}
              />
              {/* node */}
              <circle
                cx={node.x}
                cy={node.y}
                r={on ? 7 : 4.5}
                fill={on ? '#fff' : '#0a0a0a'}
                stroke="#fff"
                strokeOpacity={on ? 1 : 0.5}
                strokeWidth="1"
                style={{ transition: 'r 0.35s cubic-bezier(0.16,1,0.3,1), fill 0.35s' }}
              />
              {on && <circle cx={node.x} cy={node.y} r="13" fill="none" stroke="#fff" strokeOpacity="0.35" />}
              {/* label */}
              <text
                x={node.side === -1 ? node.x - 12 : node.x + 12}
                y={node.y + 3.5}
                textAnchor={node.side === -1 ? 'end' : 'start'}
                className="font-mono"
                fontSize="9"
                letterSpacing="0.5"
                fill="#fff"
                fillOpacity={on ? 0.95 : 0.5}
                style={{ transition: 'fill-opacity 0.35s' }}
              >
                {node.title}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
