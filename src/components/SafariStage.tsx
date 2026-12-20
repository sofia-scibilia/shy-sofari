import React, { useEffect, useMemo, useState } from 'react';
import {
  SafariCreature,
  SafariWorld,
  SanctuaryStatus,
  StageCreatureInstance,
} from '../types/safari';
import { resolveBiomeAtmosphere } from '../utils/biomeAtmosphere';
import { CreatureStageItem } from './CreatureStageItem';
import { ForegroundCoverOverlay, ProceduralBackdrop } from './ProceduralBackdrop';
import { WeatherCanvas } from './WeatherCanvas';

interface SafariStageProps {
  world: SafariWorld;
  creatures: SafariCreature[];
  visibleCreatureIds: string[];
  stageInstances: StageCreatureInstance[];
  startledCreatureIds: string[];
  startledInstanceIds: string[];
  status: SanctuaryStatus;
  isOverLimit: boolean;
  disturbanceMeter: number;
  fieldGuideEnabled: boolean;
  onSelectCreature: (creature: SafariCreature) => void;
}

function clampPct(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export const SafariStage: React.FC<SafariStageProps> = React.memo(({
  world,
  creatures,
  visibleCreatureIds,
  stageInstances,
  startledCreatureIds,
  startledInstanceIds,
  status,
  isOverLimit,
  disturbanceMeter,
  fieldGuideEnabled,
  onSelectCreature,
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const backdropImgRef = React.useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setImageError(false);
    setImageLoaded(false);
  }, [world.id, world.backdropUrl]);

  useEffect(() => {
    const img = backdropImgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [world.id, world.backdropUrl]);

  const showImage = world.backdropType === 'image' && Boolean(world.backdropUrl) && !imageError;
  const atmosphere = useMemo(() => resolveBiomeAtmosphere(world), [world]);

  const { prepared, anchors } = useMemo(() => {
    const creatureMap = new Map(creatures.map((c) => [c.id, c]));
    const list = stageInstances
      .map((inst) => {
        const base = creatureMap.get(inst.creatureId);
        if (!base) return null;
        const instanceCreature: SafariCreature = {
          ...base,
          x: clampPct(base.x + inst.offsetX, 8, 92),
          y: clampPct(base.y + inst.offsetY, 12, 88),
          scale: Math.max(0.45, Math.min(2.2, base.scale * inst.scaleMod)),
          flipX: inst.flipXMod ? !base.flipX : base.flipX,
        };
        return { inst, base, instanceCreature };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null)
      .sort((a, b) => {
        const isFlyA = a.instanceCreature.movementStyle === 'fly' ? 0 : 1;
        const isFlyB = b.instanceCreature.movementStyle === 'fly' ? 0 : 1;
        if (isFlyA !== isFlyB) return isFlyA - isFlyB;
        if (a.instanceCreature.y !== b.instanceCreature.y) {
          return a.instanceCreature.y - b.instanceCreature.y;
        }
        return b.instanceCreature.scale - a.instanceCreature.scale;
      });

    const anchorList = list.map((item) => ({
      id: item.inst.instanceId,
      x: item.instanceCreature.x,
      y: item.instanceCreature.y,
    }));

    return { prepared: list, anchors: anchorList };
  }, [creatures, stageInstances]);

  const visibleSet = useMemo(() => new Set(visibleCreatureIds), [visibleCreatureIds]);
  const startledInstanceSet = useMemo(() => new Set(startledInstanceIds), [startledInstanceIds]);
  const startledCreatureSet = useMemo(() => new Set(startledCreatureIds), [startledCreatureIds]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none transition-transform duration-300 ${
        status === 'STORM' ? 'scale-[1.015]' : 'scale-100'
      }`}
      style={{ background: world.fallbackGradient, contain: 'layout style' }}
    >

      {/* 1. Backdrop Layer (Procedural fallback renders only while image is loading/unavailable) */}
      {(!showImage || !imageLoaded) && <ProceduralBackdrop config={world.proceduralConfig} />}
      {showImage && (
        <img
          ref={backdropImgRef}
          src={world.backdropUrl}
          alt={world.name}
          referrerPolicy="no-referrer"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          } ${atmosphere.backdropScaleClass}`}
        />
      )}

      {/* Subtle top & bottom gradient scrims for guaranteed HUD legibility */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 ${
          world.id === 'world-deep-space'
            ? 'h-24 bg-gradient-to-b from-slate-950/48 via-slate-950/15 to-transparent'
            : 'h-28 bg-gradient-to-b from-slate-950/55 via-slate-950/20 to-transparent'
        } z-30`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 ${
          world.id === 'world-deep-space'
            ? 'h-28 bg-gradient-to-t from-slate-950/50 via-slate-950/18 to-transparent'
            : 'h-36 bg-gradient-to-t from-slate-950/65 via-slate-950/25 to-transparent'
        } z-30`}
      />

      {/* 2–4. Isolated Stage Depth Plane (creatures + mid-atmosphere + corner cover strictly below z-30 HUD/weather) */}
      <div className="pointer-events-none absolute inset-0 z-10 isolate">
        {prepared.map(({ inst, base, instanceCreature }) => (
          <CreatureStageItem
            key={inst.instanceId}
            creature={instanceCreature}
            baseCreature={base}
            instanceId={inst.instanceId}
            neighborAnchors={anchors}
            atmosphere={atmosphere}
            isVisible={visibleSet.has(base.id)}
            isStartled={
              startledInstanceSet.has(inst.instanceId) ||
              startledCreatureSet.has(base.id)
            }
            freezeMovement={isOverLimit || status === 'STORM'}
            interactive={fieldGuideEnabled}
            onSelect={onSelectCreature}
          />
        ))}

        {/* Midground Atmosphere & Light Shafts (z-550: softly separates sky/distant hills from mid/foreground) */}
        <div
          aria-hidden="true"
          style={{ background: atmosphere.midHazeGradient, zIndex: 550 }}
          className="pointer-events-none absolute inset-0"
        >
          {atmosphere.sunbeamColor && (
            <svg
              viewBox="0 0 1440 900"
              preserveAspectRatio="none"
              style={{ opacity: atmosphere.sunbeamOpacity }}
              className="w-full h-full"
            >
              <defs>
                <linearGradient id={`beam-${atmosphere.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={atmosphere.sunbeamColor} stopOpacity="0.9" />
                  <stop offset="68%" stopColor={atmosphere.sunbeamColor} stopOpacity="0.22" />
                  <stop offset="100%" stopColor={atmosphere.sunbeamColor} stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon
                points="460,0 640,0 440,900 180,900"
                fill={`url(#beam-${atmosphere.key})`}
              />
              <polygon
                points="760,0 920,0 820,900 590,900"
                fill={`url(#beam-${atmosphere.key})`}
              />
              <polygon
                points="1030,0 1160,0 1240,900 990,900"
                fill={`url(#beam-${atmosphere.key})`}
              />
            </svg>
          )}
        </div>

        {/* Subtle Corner Habitat Framing (z-910: tucks lightly behind very-front critters while framing midground) */}
        {showImage ? (
          <div
            aria-hidden="true"
            style={{ zIndex: 910 }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 overflow-hidden"
          >
            <svg
              viewBox="0 0 1440 160"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              {(atmosphere.foregroundCoverStyle === 'grass' ||
                atmosphere.foregroundCoverStyle === 'road-meadow') && (
                <g>
                  <path
                    d="M0 160 L0 95 Q24 52 44 128 Q68 48 92 135 Q118 76 144 148 Q166 112 192 160 Z"
                    fill={atmosphere.foregroundTuftColor}
                    opacity={0.48}
                  />
                  <path
                    d="M1245 160 Q1272 106 1296 146 Q1322 68 1348 132 Q1376 54 1404 122 Q1422 86 1440 96 L1440 160 Z"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.42}
                  />
                </g>
              )}
              {atmosphere.foregroundCoverStyle === 'ferns' && (
                <g>
                  <path
                    d="M0 160 L0 86 C36 62, 74 96, 108 138 C136 108, 168 118, 198 160 Z"
                    fill={atmosphere.foregroundTuftColor}
                    opacity={0.5}
                  />
                  <path
                    d="M1240 160 C1272 114, 1304 118, 1334 140 C1364 96, 1402 68, 1440 88 L1440 160 Z"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.44}
                  />
                </g>
              )}
              {atmosphere.foregroundCoverStyle === 'coral' && (
                <g>
                  <path
                    d="M0 160 L0 94 Q28 48 50 118 Q76 62 96 136 Q128 96 164 160 Z"
                    fill={atmosphere.foregroundTuftColor}
                    opacity={0.46}
                  />
                  <path
                    d="M1275 160 Q1312 88 1344 132 Q1372 56 1396 118 Q1418 76 1440 98 L1440 160 Z"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.42}
                  />
                </g>
              )}
              {atmosphere.foregroundCoverStyle === 'ice' && (
                <g>
                  <polygon
                    points="0,160 0,104 68,84 146,136 218,160"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.46}
                  />
                  <polygon
                    points="1225,160 1304,132 1374,80 1440,104 1440,160"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.46}
                  />
                </g>
              )}
              {atmosphere.foregroundCoverStyle === 'crystals' &&
                world.id !== 'world-deep-space' && (
                <g>
                  <polygon
                    points="0,160 0,92 38,56 68,128 106,82 148,160"
                    fill={atmosphere.foregroundTuftColor}
                    opacity={0.52}
                  />
                  <polygon
                    points="1295,160 1336,78 1368,128 1402,54 1440,98 1440,160"
                    fill={atmosphere.foregroundTuftHighlight}
                    opacity={0.46}
                  />
                </g>
              )}
            </svg>
          </div>
        ) : (
          <ForegroundCoverOverlay
            coverStyle={world.proceduralConfig.coverStyle}
            terrainColor={world.proceduralConfig.terrainSecondary}
          />
        )}
      </div>

      {/* 5. Ambient & Storm Weather Canvas */}
      <WeatherCanvas
        ambientType={world.ambientParticles}
        stormConfig={world.stormConfig}
        status={status}
        disturbanceMeter={disturbanceMeter}
      />

      {/* 6. Storm Warning Banner (when storm is active) */}
      {status === 'STORM' && (
        <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-center px-4 z-40">
          <div className="rounded-xl bg-slate-950/90 border border-amber-400/40 px-5 py-3 text-center text-white shadow-lg">
            <p className="text-sm font-semibold tracking-wide text-amber-300">
              {world.stormConfig.warningLabel}
            </p>
            <p className="mt-0.5 text-xs text-slate-200">
              Settle the room quietly so the shy creatures feel safe to return.
            </p>
          </div>
        </div>
      )}

      {/* 7. Unobtrusive photo credit for real NASA astrophotography */}
      {world.id === 'world-deep-space' && showImage && (
        <p className="pointer-events-none absolute top-[4.6rem] left-4 sm:left-6 z-30 text-[10px] leading-tight tracking-wide text-white/60 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
          Photo: NASA, ESA, CSA, STScI · Carina Nebula (JWST)
        </p>
      )}
    </div>
  );
});
