import React from 'react';

export const INK = '#291E17';
export const INK_SOFT = '#4A382B';

export const inkProps = (width = 1.65) => ({
  stroke: INK,
  strokeWidth: width,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const sketchProps = (width = 1.15, opacity = 0.55) => ({
  fill: 'none' as const,
  stroke: INK_SOFT,
  strokeWidth: width,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  opacity,
});

export const CheekBlush: React.FC<{
  x1: number;
  y1: number;
  x2?: number;
  y2?: number;
  color?: string;
  r?: number;
}> = ({ x1, y1, x2, y2, color = '#FB7185', r = 3.2 }) => (
  <g opacity={0.42} stroke="none" pointerEvents="none">
    <ellipse cx={x1} cy={y1} rx={r} ry={r * 0.68} fill={color} />
    {x2 !== undefined && y2 !== undefined && (
      <ellipse cx={x2} cy={y2} rx={r} ry={r * 0.68} fill={color} />
    )}
  </g>
);

export const SketchHatch: React.FC<{
  x: number;
  y: number;
  count?: number;
  dx?: number;
  dy?: number;
  len?: number;
  color?: string;
  opacity?: number;
}> = ({ x, y, count = 3, dx = 4, dy = 0, len = 4.5, color = INK_SOFT, opacity = 0.45 }) => (
  <g
    stroke={color}
    strokeWidth={1.1}
    strokeLinecap="round"
    opacity={opacity}
    fill="none"
    pointerEvents="none"
  >
    {Array.from({ length: count }).map((_, i) => {
      const px = x + i * dx;
      const py = y + i * dy;
      return <path key={i} d={`M ${px} ${py} Q ${px + len * 0.3} ${py + len * 0.5} ${px + len} ${py + len * 0.7}`} />;
    })}
  </g>
);

export const Whiskers: React.FC<{
  cx: number;
  cy: number;
  side?: 'right' | 'both';
  len?: number;
  color?: string;
}> = ({ cx, cy, side = 'right', len = 10, color = INK_SOFT }) => (
  <g
    stroke={color}
    strokeWidth={1.05}
    strokeLinecap="round"
    opacity={0.62}
    fill="none"
    pointerEvents="none"
  >
    <path d={`M ${cx + 2} ${cy - 1} Q ${cx + len * 0.6} ${cy - 3} ${cx + len} ${cy - 2}`} />
    <path d={`M ${cx + 2} ${cy + 1.5} Q ${cx + len * 0.6} ${cy + 1.5} ${cx + len} ${cy + 3}`} />
    {side === 'both' && (
      <>
        <path d={`M ${cx - 2} ${cy - 1} Q ${cx - len * 0.6} ${cy - 3} ${cx - len} ${cy - 2}`} />
        <path d={`M ${cx - 2} ${cy + 1.5} Q ${cx - len * 0.6} ${cy + 1.5} ${cx - len} ${cy + 3}`} />
      </>
    )}
  </g>
);
