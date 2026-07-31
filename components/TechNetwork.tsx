'use client';

import { useMemo, useState } from 'react';
import { techNodes, techEdges, TechNode } from '@/lib/data';

// Deterministic layout — hand-placed for visual balance rather than a
// force simulation, since the node count is small and fixed.
const positions: Record<string, { x: number; y: number }> = {
  javascript: { x: 130, y: 140 },
  react: { x: 340, y: 90 },
  html5: { x: 130, y: 300 },
  css3: { x: 250, y: 380 },
  tailwind: { x: 420, y: 400 },
  nodejs: { x: 560, y: 130 },
  express: { x: 700, y: 210 },
  mongodb: { x: 700, y: 360 },
  mysql: { x: 560, y: 430 },
  java: { x: 60, y: 420 },
  cpp: { x: 30, y: 250 },
  dsa: { x: 400, y: 240 },
};

const groupColor: Record<TechNode['group'], string> = {
  frontend: '#7CFFC4',
  backend: '#7CD4FF',
  language: '#EDEEEB',
  core: '#FFD27C',
};

export default function TechNetwork() {
  const [hovered, setHovered] = useState<string | null>(null);

  const connected = useMemo(() => {
    if (!hovered) return { nodes: new Set<string>(), edges: [] as typeof techEdges };
    const nodes = new Set<string>([hovered]);
    const edges = techEdges.filter((e) => e.from === hovered || e.to === hovered);
    edges.forEach((e) => {
      nodes.add(e.from);
      nodes.add(e.to);
    });
    return { nodes, edges };
  }, [hovered]);

  return (
    <div>
      {/* Desktop / tablet: node network */}
      <div className="hidden md:block">
        <svg
          viewBox="0 0 760 480"
          className="w-full"
          role="img"
          aria-label="Interactive diagram of technologies used, showing how they connect across projects"
        >
          <g opacity={0.5}>
            {techEdges.map((e, i) => {
              const a = positions[e.from];
              const b = positions[e.to];
              const active = connected.edges.includes(e);
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={active ? '#7CFFC4' : 'rgba(237,238,235,0.14)'}
                  strokeWidth={active ? 1.6 : 1}
                  className="transition-all duration-300"
                />
              );
            })}
          </g>

          {techNodes.map((node) => {
            const pos = positions[node.id];
            const isActive = hovered === node.id;
            const isConnected = connected.nodes.has(node.id);
            const dim = hovered && !isConnected;
            return (
              <g
                key={node.id}
                transform={`translate(${pos.x}, ${pos.y})`}
                onMouseEnter={() => setHovered(node.id)}
                onMouseLeave={() => setHovered(null)}
                className="cursor-pointer"
                data-cursor="default"
                style={{
                  transition: 'opacity 300ms ease',
                  opacity: dim ? 0.28 : 1,
                }}
              >
                <circle
                  r={isActive ? 30 : 22}
                  fill={isActive ? groupColor[node.group] : '#111318'}
                  stroke={groupColor[node.group]}
                  strokeWidth={1.4}
                  className="transition-all duration-300"
                  style={{
                    filter: isActive ? `drop-shadow(0 0 14px ${groupColor[node.group]})` : 'none',
                  }}
                >
                  {!hovered && (
                    <animateTransform
                      attributeName="transform"
                      type="translate"
                      values={`0 0; 0 -4; 0 0`}
                      dur={`${4 + (node.id.length % 3)}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </circle>
                <text
                  y={isActive ? 48 : 40}
                  textAnchor="middle"
                  fontFamily="var(--font-mono)"
                  fontSize={11}
                  fill={isActive ? groupColor[node.group] : '#9BA1A9'}
                  className="uppercase tracking-widest transition-all duration-300"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-4 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-widest2 text-ink-faint">
          {(Object.keys(groupColor) as TechNode['group'][]).map((g) => (
            <span key={g} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: groupColor[g] }} />
              {g}
            </span>
          ))}
        </div>
      </div>

      {/* Mobile: elegant list */}
      <ul className="flex flex-col divide-y divide-line md:hidden">
        {techNodes.map((node) => (
          <li key={node.id} className="flex items-center justify-between py-4">
            <span className="font-display text-xl text-ink">{node.label}</span>
            <span
              className="h-2 w-2 rounded-full"
              style={{ background: groupColor[node.group] }}
              aria-hidden="true"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
