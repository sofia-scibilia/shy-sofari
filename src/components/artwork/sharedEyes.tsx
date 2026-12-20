import React from 'react';
import { INK } from './handDrawnHelpers';

export function Eyes({
  x1,
  y1,
  x2,
  y2,
  style = 'round',
  startled = false,
  color = '#1E1B18',
  radius = 2.45,
}: {
  x1: number;
  y1: number;
  x2?: number;
  y2?: number;
  style?: 'round' | 'sleepy' | 'sparkle';
  startled?: boolean;
  color?: string;
  radius?: number;
}) {
  const renderEye = (cx: number, cy: number) => {
    if (startled) {
      return (
        <g key={`${cx}-${cy}`}>
          <circle
            cx={cx}
            cy={cy}
            r={radius + 1.65}
            fill="#FFFDF9"
            stroke={INK}
            strokeWidth={1.35}
          />
          <circle cx={cx} cy={cy} r={radius * 0.54} fill="#14100E" />
          <circle
            cx={cx - radius * 0.26}
            cy={cy - radius * 0.26}
            r={radius * 0.24}
            fill="#FFFFFF"
          />
        </g>
      );
    }
    if (style === 'sleepy') {
      return (
        <path
          key={`${cx}-${cy}`}
          d={`M ${cx - 2.8} ${cy} Q ${cx} ${cy + 2.4} ${cx + 2.8} ${cy}`}
          fill="none"
          stroke={color}
          strokeWidth={1.85}
          strokeLinecap="round"
        />
      );
    }

    const upper = color.toUpperCase();
    const isLightEye =
      upper === '#FFFFFF' ||
      upper === '#F8FAFC' ||
      upper === '#FEF08A' ||
      upper === '#FEF3C7' ||
      upper === '#FDE047' ||
      upper === '#67E8F9' ||
      upper === '#38BDF8';

    return (
      <g key={`${cx}-${cy}`} className="animate-safari-blink">
        {/* Hand-drawn upper eyelid/brow crease */}
        <path
          d={`M ${cx - radius * 1.15} ${cy - radius * 0.95} Q ${cx} ${cy - radius * 1.65} ${cx + radius * 1.15} ${cy - radius * 0.85}`}
          fill="none"
          stroke={INK}
          strokeWidth={1.15}
          strokeLinecap="round"
          opacity={0.78}
        />
        {/* Soft sclera rim */}
        <circle
          cx={cx}
          cy={cy}
          r={radius + 0.85}
          fill={isLightEye ? '#1C1613' : '#FFFDF9'}
          stroke={INK}
          strokeWidth={0.85}
          opacity={0.92}
        />
        {/* Colored iris / pupil */}
        <circle cx={cx} cy={cy} r={radius * 0.92} fill={color} />
        {!isLightEye && (
          <circle cx={cx} cy={cy} r={radius * 0.55} fill="#0F0B09" opacity={0.62} />
        )}
        {/* Primary & secondary catchlights */}
        <circle
          cx={cx - radius * 0.34}
          cy={cy - radius * 0.34}
          r={radius * 0.4}
          fill="#FFFFFF"
        />
        <circle
          cx={cx + radius * 0.3}
          cy={cy + radius * 0.28}
          r={style === 'sparkle' ? radius * 0.28 : radius * 0.19}
          fill="#FFFFFF"
          opacity={0.92}
        />
      </g>
    );
  };

  return (
    <g>
      {renderEye(x1, y1)}
      {x2 !== undefined && y2 !== undefined && renderEye(x2, y2)}
    </g>
  );
}
