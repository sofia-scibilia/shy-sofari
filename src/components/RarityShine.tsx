import React from 'react';
import { CreatureRarity } from '../types/safari';

interface RarityShineProps {
  rarity?: CreatureRarity;
  variant?: 'stage' | 'card';
  dimmed?: boolean;
}

const EPIC_GLINTS = [
  { top: '10%', left: '16%', size: 11, delay: '0s', duration: '2.8s' },
  { top: '18%', left: '84%', size: 9, delay: '1.1s', duration: '3.2s' },
  { top: '76%', left: '16%', size: 8, delay: '1.9s', duration: '3.0s' },
];

const LEGENDARY_SPARKLES = [
  { top: '6%', left: '20%', size: 14, delay: '0s', duration: '2.3s' },
  { top: '12%', left: '82%', size: 12, delay: '0.7s', duration: '2.6s' },
  { top: '78%', left: '78%', size: 12, delay: '1.3s', duration: '2.2s' },
];

const FourPointSparkle: React.FC<{
  size: number;
  color: string;
}> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path
      d="M12 1 L14.4 9.6 L23 12 L14.4 14.4 L12 23 L9.6 14.4 L1 12 L9.6 9.6 Z"
      fill={color}
    />
  </svg>
);

export const RarityShine: React.FC<RarityShineProps> = React.memo(({
  rarity,
  variant = 'stage',
  dimmed = false,
}) => {
  if (rarity !== 'epic' && rarity !== 'legendary') {
    return null;
  }

  const isStage = variant === 'stage';

  if (rarity === 'epic') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
          dimmed ? 'opacity-20' : 'opacity-100'
        }`}
      >
        {/* Cool Amethyst & Silver Shimmer Mist */}
        <div
          style={{
            left: '50%',
            top: '50%',
            width: isStage ? '118%' : '106%',
            height: isStage ? '118%' : '106%',
            background:
              'radial-gradient(circle, rgba(167,139,250,0.34) 0%, rgba(196,181,253,0.16) 44%, rgba(139,92,246,0) 72%)',
          }}
          className="absolute rounded-full animate-safari-epic-aura"
        />

        {/* 3 Delicate Crystal-Violet Glints */}
        {EPIC_GLINTS.map((g, idx) => (
          <span
            key={idx}
            style={{
              top: g.top,
              left: g.left,
              animationDelay: g.delay,
              animationDuration: g.duration,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 animate-safari-twinkle"
          >
            <FourPointSparkle
              size={isStage ? g.size : Math.max(7, g.size - 2)}
              color={idx % 2 === 0 ? '#EDE9FE' : '#C4B5FD'}
            />
          </span>
        ))}
      </div>
    );
  }

  // Legendary: Warm Radiant Golden Halo, Soft Spinning Sunbeams, & 3 Golden Sparkles
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
        dimmed ? 'opacity-20' : 'opacity-100'
      }`}
    >
      {/* Slow Rotating Golden Sunbeam Halo */}
      <div
        style={{
          left: '50%',
          top: '50%',
          width: isStage ? '126%' : '114%',
          height: isStage ? '126%' : '114%',
          background:
            'conic-gradient(from 0deg, rgba(253,224,71,0.22) 0deg, transparent 30deg, rgba(251,191,36,0.18) 60deg, transparent 90deg, rgba(254,240,138,0.22) 120deg, transparent 150deg, rgba(251,191,36,0.18) 180deg, transparent 210deg, rgba(253,224,71,0.22) 240deg, transparent 270deg, rgba(254,240,138,0.2) 300deg, transparent 330deg, rgba(253,224,71,0.22) 360deg)',
        }}
        className="absolute rounded-full animate-safari-legendary-rays"
      />

      {/* Warm Golden Aura */}
      <div
        style={{
          left: '50%',
          top: '50%',
          width: isStage ? '122%' : '110%',
          height: isStage ? '122%' : '110%',
          background:
            'radial-gradient(circle, rgba(254,240,138,0.44) 0%, rgba(251,191,36,0.22) 44%, rgba(245,158,11,0) 74%)',
        }}
        className="absolute rounded-full animate-safari-legendary-aura"
      />

      {/* 3 Shimmering Golden Star Sparkles */}
      {LEGENDARY_SPARKLES.map((s, idx) => (
        <span
          key={idx}
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 animate-safari-twinkle"
        >
          <FourPointSparkle
            size={isStage ? s.size : Math.max(8, s.size - 3)}
            color={idx % 2 === 0 ? '#FEF08A' : '#FFFFFF'}
          />
        </span>
      ))}
    </div>
  );
});
