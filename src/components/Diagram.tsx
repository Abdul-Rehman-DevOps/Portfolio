import type { DiagramKind } from '@/data/projects';

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4 } as const;
const HOT = { stroke: 'var(--accent)' } as const;
const T = (op = 1) => ({ font: '500 11px var(--f-mono), monospace', fill: 'currentColor', opacity: op });

function Box({ x, y, w, h, label, hot = false }: { x: number; y: number; w: number; h: number; label?: string; hot?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={7} strokeWidth={1.4} style={{ fill: 'var(--card)', stroke: hot ? 'var(--accent)' : 'currentColor' }} />
      {label ? (
        <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" style={{ ...T(), fill: hot ? 'var(--accent)' : 'currentColor' }}>
          {label}
        </text>
      ) : null}
    </g>
  );
}

/** Small schematic drawings, one per system. Line art in currentColor; the accent marks the live path. */
export default function Diagram({ kind }: { kind: DiagramKind }) {
  switch (kind) {
    case 'multicloud':
      return (
        <svg viewBox="0 0 400 140" role="img" aria-label="Git repository syncing to clusters on AWS, Azure and GCP">
          <Box x={10} y={50} w={86} h={40} label="git" hot />
          <path d="M96 70 C150 70 150 22 196 22" {...S} style={HOT} className="flow" />
          <path d="M96 70 H196" {...S} style={HOT} className="flow" />
          <path d="M96 70 C150 70 150 118 196 118" {...S} style={HOT} className="flow" />
          <Box x={196} y={4} w={110} h={36} label="EKS" />
          <Box x={196} y={52} w={110} h={36} label="AKS" />
          <Box x={196} y={100} w={110} h={36} label="GKE" />
          {[22, 70, 118].map((y) => (
            <g key={y}>
              <circle cx={326} cy={y} r={5} className="okf" />
              <text x={338} y={y + 4} style={T(0.8)}>synced</text>
            </g>
          ))}
        </svg>
      );
    case 'pipeline':
      return (
        <svg viewBox="0 0 400 120" role="img" aria-label="Pipeline with SAST, SCA, DAST and secrets gates before deploy">
          {['build', 'SAST', 'SCA', 'DAST', 'secrets'].map((l, i) => (
            <g key={l}>
              <Box x={4 + i * 66} y={40} w={56} h={36} label={l} />
              {i < 4 ? <path d={`M${60 + i * 66} 58 H${70 + i * 66}`} {...S} /> : null}
            </g>
          ))}
          <path d="M334 58 H352" {...S} style={HOT} className="flow" />
          <Box x={352} y={40} w={46} h={36} label="ship" hot />
          <text x={4} y={104} style={T(0.7)}>critical finding → build fails</text>
        </svg>
      );
    case 'gpu':
      return (
        <svg viewBox="0 0 400 140" role="img" aria-label="Containers scheduled onto GPU nodes for inference">
          <Box x={10} y={52} w={90} h={36} label="image" />
          <path d="M100 70 H150" {...S} style={HOT} className="flow" />
          <rect x={150} y={10} width={240} height={120} rx={10} {...S} strokeDasharray="3 5" />
          <text x={162} y={30} style={T(0.7)}>gpu node pool</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Box x={164 + i * 74} y={42} w={62} h={74} hot={i === 1} />
              {[0, 1, 2, 3].map((k) => (
                <rect
                  key={k}
                  x={172 + i * 74}
                  y={54 + k * 14}
                  width={46}
                  height={7}
                  rx={2}
                  style={{ fill: i === 1 ? 'var(--accent)' : 'currentColor', opacity: i === 1 ? 0.85 - k * 0.15 : 0.18 }}
                />
              ))}
            </g>
          ))}
        </svg>
      );
    case 'nodes':
      return (
        <svg viewBox="0 0 400 140" role="img" aria-label="Load balanced RPC endpoint in front of blockchain nodes">
          <Box x={150} y={6} w={100} h={34} label="RPC · LB" hot />
          {[40, 150, 260].map((x, i) => (
            <g key={x}>
              <path d={`M200 40 C200 70 ${x + 50} 70 ${x + 50} 96`} {...S} style={HOT} className="flow" />
              <Box x={x} y={96} w={100} h={36} label={`node-${i + 1}`} />
            </g>
          ))}
        </svg>
      );
    case 'onprem':
      return (
        <svg viewBox="0 0 400 140" role="img" aria-label="Cloud and on-premises clusters connected for one platform">
          <rect x={8} y={10} width={180} height={120} rx={10} {...S} strokeDasharray="3 5" />
          <rect x={212} y={10} width={180} height={120} rx={10} {...S} strokeDasharray="3 5" />
          <text x={20} y={30} style={T(0.7)}>cloud</text>
          <text x={224} y={30} style={T(0.7)}>data center</text>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={'a' + i} x={22 + (i % 3) * 52} y={44 + Math.floor(i / 3) * 40} width={42} height={30} rx={5} strokeWidth={1.2} style={{ fill: 'var(--card)', stroke: 'currentColor' }} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={'b' + i}
              x={226 + (i % 3) * 52}
              y={44 + Math.floor(i / 3) * 40}
              width={42}
              height={30}
              rx={5}
              strokeWidth={1.2}
              style={{ fill: i === 4 ? 'var(--accent)' : 'var(--card)', stroke: i === 4 ? 'var(--accent)' : 'currentColor' }}
            />
          ))}
          <path d="M188 70 H212" {...S} style={HOT} className="flow" />
        </svg>
      );
  }
}
