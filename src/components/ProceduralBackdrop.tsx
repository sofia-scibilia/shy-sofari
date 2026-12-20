import React from 'react';
import { CoverStyle, ProceduralWorldConfig } from '../types/safari';

interface ProceduralBackdropProps {
  config: ProceduralWorldConfig;
  className?: string;
}

export const ForegroundCoverOverlay: React.FC<{
  coverStyle: CoverStyle;
  terrainColor?: string;
}> = ({ coverStyle, terrainColor = '#2E4A30' }) => {
  if (coverStyle === 'none') return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 z-20 overflow-hidden"
    >
      {coverStyle === 'grass' && (
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-full animate-safari-foliage"
        >
          <path
            d="M0 160 L0 105 Q25 50 42 120 Q60 40 78 125 Q98 65 118 135 Q160 140 220 145 L1220 145 Q1280 130 1315 70 Q1340 120 1362 55 Q1388 120 1412 65 L1440 110 L1440 160 Z"
            fill={terrainColor}
            opacity={0.78}
          />
        </svg>
      )}

      {coverStyle === 'ferns' && (
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-full animate-safari-foliage"
        >
          <path
            d="M0 160 L0 80 C40 60, 75 95, 110 135 C140 105, 175 110, 210 148 L1230 148 C1270 105, 1305 110, 1335 135 C1365 95, 1400 65, 1440 85 L1440 160 Z"
            fill={terrainColor}
            opacity={0.8}
          />
        </svg>
      )}

      {coverStyle === 'coral' && (
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-full animate-safari-foliage"
        >
          <path
            d="M0 160 L0 95 Q28 45 48 115 Q74 58 92 130 Q125 88 160 150 L1275 150 Q1315 80 1345 128 Q1372 52 1396 118 Q1418 74 1440 96 L1440 160 Z"
            fill={terrainColor}
            opacity={0.75}
          />
        </svg>
      )}

      {coverStyle === 'crystals' && (
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="w-full h-full">
          <polygon points="0,160 0,88 38,52 68,125 110,74 156,160" fill={terrainColor} opacity={0.8} />
          <polygon
            points="1280,160 1326,68 1364,124 1402,48 1440,94 1440,160"
            fill={terrainColor}
            opacity={0.8}
          />
        </svg>
      )}

      {coverStyle === 'ice' && (
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="w-full h-full">
          <polygon points="0,160 0,98 70,76 155,134 240,160" fill={terrainColor} opacity={0.85} />
          <polygon
            points="1210,160 1295,126 1368,72 1440,102 1440,160"
            fill={terrainColor}
            opacity={0.85}
          />
        </svg>
      )}
    </div>
  );
};

export const ProceduralBackdrop: React.FC<ProceduralBackdropProps> = ({
  config,
  className = '',
}) => {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `linear-gradient(180deg, ${config.skyTop} 0%, ${config.skyMid} 54%, ${config.skyHorizon} 100%)`,
      }}
    >
      {/* Celestial feature */}
      {config.sunMoonStyle === 'sun' && (
        <div
          className="absolute right-[16%] top-[14%] w-28 h-28 rounded-full opacity-85 blur-[1px]"
          style={{
            background: 'radial-gradient(circle, #FFFBEB 0%, #FDE68A 55%, rgba(253,230,138,0) 100%)',
          }}
        />
      )}
      {config.sunMoonStyle === 'moon' && (
        <div
          className="absolute right-[18%] top-[14%] w-20 h-20 rounded-full opacity-90"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #FFFFFF 0%, #E2E8F0 75%)',
            boxShadow: '0 0 40px rgba(226,232,240,0.45)',
          }}
        />
      )}
      {config.sunMoonStyle === 'nebula' && (
        <div
          className="absolute right-[12%] top-[10%] w-80 h-56 rounded-full opacity-45 blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(56,189,248,0.65) 0%, rgba(168,85,247,0.4) 55%, transparent 100%)',
          }}
        />
      )}

      {/* Distant hills & primary terrain */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d="M0 570 Q320 470 700 545 T1440 520 L1440 900 L0 900 Z"
          fill={config.terrainSecondary}
          opacity={0.72}
        />
        <path
          d="M0 645 Q380 585 780 650 T1440 620 L1440 900 L0 900 Z"
          fill={config.terrainPrimary}
        />
      </svg>
    </div>
  );
};
