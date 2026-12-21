import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MovementStyle, SafariCreature } from '../types/safari';
import { BiomeAtmosphereProfile } from '../utils/biomeAtmosphere';
import { resolveCreatureMovement } from '../utils/creatureLocomotion';
import { CreatureArtwork } from './CreatureArtwork';
import { RarityShine } from './RarityShine';
import { getDeepSpacePhoto } from '../data/deepSpacePhotos';

interface NeighborAnchor {
  id: string;
  x: number;
  y: number;
}

interface CreatureStageItemProps {
  creature: SafariCreature;
  baseCreature?: SafariCreature;
  instanceId?: string;
  neighborAnchors?: NeighborAnchor[];
  atmosphere: BiomeAtmosphereProfile;
  isVisible: boolean;
  isStartled: boolean;
  freezeMovement?: boolean;
  interactive: boolean;
  onSelect?: (creature: SafariCreature) => void;
}

function getHiddenTransform(style: SafariCreature['emergenceStyle']): string {
  switch (style) {
    case 'peek-up':
      return 'translate(-50%, -20%) scale(0.75)';
    case 'walk-left':
      return 'translate(-120%, -50%) scale(0.88)';
    case 'walk-right':
      return 'translate(20%, -50%) scale(0.88)';
    case 'swoop-down':
      return 'translate(-50%, -140%) scale(0.82)';
    case 'fade-in':
    default:
      return 'translate(-50%, -50%) scale(0.82)';
  }
}

function getIdleClass(
  movement: MovementStyle,
  motion: SafariCreature['idleMotion'],
  isMoving: boolean,
  startled: boolean,
  isVehicle = false
): string {
  if (startled) return 'animate-safari-scare';
  if (movement === 'fly') return 'animate-safari-fly';
  if (movement === 'swim') return 'animate-safari-swim';
  if (isVehicle) return isMoving ? 'animate-safari-drive' : 'animate-safari-breathe';
  // Walkers stay grounded: step gently while pacing horizontally, rest calmly between steps
  if (motion === 'hop') return 'animate-safari-hop';
  if (isMoving) return 'animate-safari-walk';
  if (motion === 'sway') return 'animate-safari-sway';
  return 'animate-safari-breathe';
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function getNaturalAnchorY(creature: SafariCreature, movement: MovementStyle): number {
  if (movement === 'fly') {
    return clamp(creature.y > 50 ? 28 : creature.y, 12, 44);
  }
  if (movement === 'swim') {
    return clamp(creature.y, 16, 80);
  }
  return clamp(creature.y, 44, 88);
}

export const CreatureStageItem: React.FC<CreatureStageItemProps> = React.memo(({
  creature,
  baseCreature,
  instanceId,
  neighborAnchors = [],
  atmosphere,
  isVisible,
  isStartled,
  freezeMovement = false,
  interactive,
  onSelect,
}) => {
  const movement = useMemo(() => resolveCreatureMovement(creature), [creature]);
  const isVehicle = Boolean(creature.presetId?.startsWith('gp_'));
  const isOlympus = Boolean(creature.presetId?.startsWith('oly_'));
  const isDanceClass = Boolean(creature.presetId?.startsWith('ballet_'));
  const isBattleIsland = Boolean(creature.presetId?.startsWith('fn_'));
  const isCircus = Boolean(creature.presetId?.startsWith('cir_'));
  const isPrehistoric = Boolean(creature.presetId?.startsWith('pre_'));
  const isVolleyball = Boolean(creature.presetId?.startsWith('vb_'));
  const isPokemon = Boolean(creature.presetId?.startsWith('pk_'));
  const isRedCarpet = Boolean(creature.presetId?.startsWith('rc_'));
  const isActiveWorld =
    isOlympus ||
    isDanceClass ||
    isBattleIsland ||
    isCircus ||
    isPrehistoric ||
    isVolleyball ||
    isPokemon ||
    isRedCarpet;
  const isGroundVehicle = movement === 'walk' && isVehicle;
  const naturallyFacesLeft = creature.presetId === 'gp_golden_f1';
  const baseY = useMemo(
    () => getNaturalAnchorY(creature, movement),
    [creature, movement]
  );

  const [hasEntered, setHasEntered] = useState<boolean>(false);
  const [pos, setPos] = useState<{ x: number; y: number }>({
    x: creature.x,
    y: baseY,
  });
  const initialFacingLeft = naturallyFacesLeft
    ? !Boolean(creature.flipX)
    : Boolean(creature.flipX);
  const [roamFacingLeft, setRoamFacingLeft] = useState<boolean>(initialFacingLeft);
  const [glideMs, setGlideMs] = useState<number>(4000);
  const [isMoving, setIsMoving] = useState<boolean>(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef(pos);
  posRef.current = pos;
  const neighborsRef = useRef(neighborAnchors);
  neighborsRef.current = neighborAnchors;

  // Trigger smooth CSS entrance animation when newly mounted or becoming visible
  useEffect(() => {
    if (!isVisible) {
      setHasEntered(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setHasEntered(true);
    }, 30);
    return () => window.clearTimeout(timer);
  }, [isVisible]);

  // Reset position cleanly whenever creature anchor changes
  useEffect(() => {
    setPos({ x: creature.x, y: baseY });
    setRoamFacingLeft(initialFacingLeft);
    setIsMoving(false);
  }, [creature.id, creature.x, baseY, initialFacingLeft]);

  const effectiveVisible = isVisible && hasEntered;

  // Freeze creature in its exact current spot if the noise limit is overcome
  useEffect(() => {
    if (!freezeMovement) return;
    setIsMoving(false);
    const el = wrapperRef.current;
    const parent = el?.parentElement;
    if (el && parent && parent.clientWidth > 0 && parent.clientHeight > 0) {
      const style = window.getComputedStyle(el);
      const pxLeft = parseFloat(style.left);
      const pxTop = parseFloat(style.top);
      if (!Number.isNaN(pxLeft) && !Number.isNaN(pxTop)) {
        const pctX = clamp((pxLeft / parent.clientWidth) * 100, 6, 94);
        const pctY = clamp((pxTop / parent.clientHeight) * 100, 10, 90);
        setGlideMs(0);
        setPos({ x: pctX, y: pctY });
      }
    }
  }, [freezeMovement]);

  // Nature-accurate locomotion loop:
  // - Flyers soar in sky arcs across upper canvas
  // - Swimmers glide along water currents with subtle depth drift
  // - Walkers pace strictly horizontally along their grounded terrain (never floating!)
  useEffect(() => {
    if (!effectiveVisible || isStartled || freezeMovement) {
      setIsMoving(false);
      return;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let moveTimerId: number | null = null;
    let settleTimerId: number | null = null;
    let cancelled = false;

    const scheduleNextMove = (initialDelay = false) => {
      if (cancelled) return;
      const waitMs = initialDelay
        ? isGroundVehicle
          ? 220 + Math.random() * 650
          : isActiveWorld
            ? 350 + Math.random() * 850
            : 500 + Math.random() * 1400
        : isGroundVehicle
          ? 280 + Math.random() * 780
          : isActiveWorld
            ? movement === 'walk'
              ? 800 + Math.random() * 1250
              : 850 + Math.random() * 1300
            : movement === 'walk'
              ? 2800 + Math.random() * 3400
              : 1800 + Math.random() * 2400;

      moveTimerId = window.setTimeout(() => {
        if (cancelled) return;

        let nextX = posRef.current.x;
        let nextY = baseY;
        let duration = 4000;

        const safeMarginX = creature.scale >= 1.45 ? 12 : 8;
        if (movement === 'fly') {
          duration = Math.round(3600 + Math.random() * 2200);
          nextX = clamp(creature.x + (Math.random() * 2 - 1) * 18, safeMarginX, 100 - safeMarginX);
          nextY = clamp(baseY + (Math.random() * 2 - 1) * 6, 12, 44);
        } else if (movement === 'swim') {
          duration = Math.round(
            isOlympus || isPrehistoric || isVolleyball || isPokemon
              ? 3000 + Math.random() * 1800
              : 3800 + Math.random() * 2400
          );
          if (isOlympus) {
            nextX = clamp(creature.x + (Math.random() * 2 - 1) * 8, 69, 90);
            nextY = clamp(baseY + (Math.random() * 2 - 1) * 4.5, 64, 78);
          } else if (isPokemon) {
            nextX = clamp(posRef.current.x + (Math.random() * 2 - 1) * 7, 64, 88);
            nextY = clamp(baseY + (Math.random() * 2 - 1) * 4.0, 62, 78);
          } else if (isPrehistoric) {
            nextX = clamp(posRef.current.x + (Math.random() * 2 - 1) * 9, 8, 37);
            nextY = clamp(baseY + (Math.random() * 2 - 1) * 5.0, 56, 78);
          } else if (isVolleyball) {
            nextX = clamp(posRef.current.x + (Math.random() * 2 - 1) * 7, 6, 23);
            nextY = clamp(baseY + (Math.random() * 2 - 1) * 4.5, 54, 78);
          } else {
            nextX = clamp(creature.x + (Math.random() * 2 - 1) * 13, safeMarginX, 100 - safeMarginX);
            nextY = clamp(baseY + (Math.random() * 2 - 1) * 3.5, 16, 80);
          }
        } else if (isGroundVehicle) {
          // Track vehicles cruise briskly across the circuit with gentle lane contours
          duration = Math.round(2100 + Math.random() * 1700);
          const curX = posRef.current.x;
          const nearby = neighborsRef.current.filter(
            (n) => n.id !== instanceId && Math.abs(n.y - posRef.current.y) < 12
          );
          let bestX = curX;
          let bestScore = -1;
          for (let attempt = 0; attempt < 6; attempt++) {
            const dir = curX < 24 ? 1 : curX > 76 ? -1 : Math.random() < 0.5 ? -1 : 1;
            const stride = 16 + Math.random() * 22;
            const candX = clamp(curX + dir * stride, safeMarginX, 100 - safeMarginX);
            let minNeighborDist = 100;
            for (const n of nearby) {
              const dist = Math.abs(candX - n.x);
              if (dist < minNeighborDist) minNeighborDist = dist;
            }
            const travelDist = Math.abs(candX - curX);
            const score = Math.min(minNeighborDist, 24) + travelDist * 0.4;
            if (score > bestScore) {
              bestScore = score;
              bestX = candX;
            }
          }
          nextX = bestX;
          nextY = clamp(baseY + (Math.random() * 2 - 1) * 4.5, 48, 84);
        } else {
          // Grounded walking / hopping / studio dancing: stay on terrain line and pick open spots away from overlapping neighbors
          const maxStride = isActiveWorld ? 18 : 11;
          const minXLimit = isRedCarpet ? 26 : isPrehistoric ? 40 : isVolleyball ? 29 : safeMarginX; // keep Red Carpet stars on central carpet; keep Prehistoric/Volleyball walkers out of water
          const maxXLimit = isRedCarpet ? 74 : isOlympus ? 66 : isPokemon ? 54 : 100 - safeMarginX; // keep Red Carpet stars between stanchions; keep Olympus/Pokemon walkers out of right-side pond/pool
          duration = Math.round(
            isActiveWorld
              ? 2300 + Math.random() * 1500
              : 3000 + Math.random() * 2000
          );
          const curX = posRef.current.x;
          const anchorBias = isActiveWorld ? curX : creature.x;
          const nearby = neighborsRef.current.filter(
            (n) => n.id !== instanceId && Math.abs(n.y - baseY) < 13
          );
          let bestX = clamp(anchorBias + (Math.random() * 2 - 1) * maxStride, minXLimit, maxXLimit);
          if (nearby.length > 0 || isActiveWorld) {
            let bestMinDist = -1;
            for (let attempt = 0; attempt < 5; attempt++) {
              const dir = curX < minXLimit + 10 ? 1 : curX > maxXLimit - 8 ? -1 : Math.random() < 0.5 ? -1 : 1;
              const step = isActiveWorld ? 10 + Math.random() * 11 : Math.random() * maxStride;
              const candX = clamp(
                isActiveWorld
                  ? curX + dir * step
                  : creature.x + (Math.random() * 2 - 1) * maxStride,
                minXLimit,
                maxXLimit
              );
              let minDist = 100;
              for (const n of nearby) {
                const dist = Math.abs(candX - n.x);
                if (dist < minDist) minDist = dist;
              }
              if (minDist > bestMinDist) {
                bestMinDist = minDist;
                bestX = candX;
              }
            }
          }
          nextX = bestX;
          nextY = isRedCarpet
            ? clamp(baseY + (Math.random() * 2 - 1) * 2.5, 62, 84)
            : isActiveWorld
              ? clamp(baseY + (Math.random() * 2 - 1) * 3.2, 50, 85)
              : baseY;
        }

        const deltaX = nextX - posRef.current.x;
        if (Math.abs(deltaX) > 1.2) {
          setRoamFacingLeft(deltaX < 0);
        }

        setGlideMs(duration);
        setIsMoving(Math.abs(deltaX) > 0.8 || Math.abs(nextY - posRef.current.y) > 0.8);
        setPos({ x: nextX, y: nextY });

        settleTimerId = window.setTimeout(() => {
          if (!cancelled) {
            setIsMoving(false);
            scheduleNextMove(false);
          }
        }, duration);
      }, waitMs);
    };

    scheduleNextMove(true);

    return () => {
      cancelled = true;
      if (moveTimerId !== null) window.clearTimeout(moveTimerId);
      if (settleTimerId !== null) window.clearTimeout(settleTimerId);
    };
  }, [effectiveVisible, isStartled, freezeMovement, creature.x, creature.scale, baseY, movement, isGroundVehicle, isOlympus, isPrehistoric, isVolleyball, isPokemon, isRedCarpet, isActiveWorld, instanceId]);

  // Natural atmospheric depth perspective & realistic size contrast across species
  const layerScale = creature.layer === 'back' ? 0.82 : creature.layer === 'mid' ? 0.94 : 1.04;
  const elevationFactor =
    movement === 'walk'
      ? clamp(0.9 + ((pos.y - 44) / 44) * 0.14, 0.88, 1.05)
      : movement === 'fly'
        ? clamp(0.88 + ((pos.y - 12) / 34) * 0.12, 0.86, 1.0)
        : clamp(0.92 + ((pos.y - 16) / 64) * 0.12, 0.9, 1.03);
  const sizePx = clamp(Math.round(92 * creature.scale * layerScale * elevationFactor), 38, 178);

  // Continuous vertical ground-line depth sorting inside SafariStage's isolated depth container:
  // - Flyers occupy upper atmospheric bands (220..540) behind midground haze (550) when back-layered
  // - Walkers & swimmers sort strictly by their continuous vertical ground contact line (no coarse 20% bucket jumps
  //   and no layer-override depth inversions where higher creatures paint in front of lower ones)
  // - Smaller creatures get a subtle tie-breaker so tiny critters near large hooves remain visible
  const smallPriority = Math.round((1.8 - clamp(creature.scale, 0.35, 1.8)) * 3);
  const effectiveFeetY =
    movement === 'fly'
      ? clamp(pos.y, 10, 44)
      : clamp(pos.y + sizePx * 0.038, 18, 99);
  const zIndex =
    movement === 'fly'
      ? (creature.layer === 'back' ? 100 : 560) + Math.round(effectiveFeetY * 10) + smallPriority
      : 100 + Math.round(effectiveFeetY * 10) + smallPriority;

  const activeTransform = isStartled
    ? 'translate(-50%, -62%) scale(0.92)'
    : effectiveVisible
      ? 'translate(-50%, -50%) scale(1)'
      : getHiddenTransform(creature.emergenceStyle);

  const shouldMirrorWrapper = naturallyFacesLeft
    ? !roamFacingLeft !== Boolean(creature.flipX)
    : roamFacingLeft !== Boolean(creature.flipX);

  const depthOpacity = !effectiveVisible
    ? 0
    : isStartled
      ? 0.72
      : creature.layer === 'back'
        ? 0.88
        : 1;

  return (
    <div
      ref={wrapperRef}
      style={{
        left: `${pos.x}%`,
        top: `${pos.y}%`,
        width: `${sizePx}px`,
        height: `${sizePx}px`,
        zIndex,
        transform: activeTransform,
        opacity: depthOpacity,
        pointerEvents: effectiveVisible && interactive ? 'auto' : 'none',
        transition: isStartled
          ? 'transform 450ms cubic-bezier(0.16,1,0.3,1), opacity 450ms ease'
          : freezeMovement
            ? 'transform 350ms ease, opacity 350ms ease'
            : isGroundVehicle
              ? `left ${glideMs}ms cubic-bezier(0.35,0,0.25,1), top ${glideMs}ms cubic-bezier(0.35,0,0.25,1), transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 700ms ease`
              : movement === 'walk'
                ? `left ${glideMs}ms linear, top 400ms ease, transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 700ms ease`
                : `left ${glideMs}ms ease-in-out, top ${glideMs}ms ease-in-out, transform 700ms cubic-bezier(0.16,1,0.3,1), opacity 700ms ease`,
      }}
      className={`absolute ${isMoving ? 'will-change-[left,top]' : ''}`}
    >
      {/* Grounded contact shadow directly beneath paws/wheels for walking creatures */}
      {movement === 'walk' && (
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(ellipse at center, ${atmosphere.groundShadowRgba} 0%, transparent 72%)`,
            transform: isStartled
              ? 'translateX(-50%) scale(0.7, 0.7)'
              : isMoving
                ? 'translateX(-50%) scale(0.95, 0.92)'
                : 'translateX(-50%) scale(1, 1)',
            opacity: effectiveVisible ? (creature.layer === 'back' ? 0.65 : 0.92) : 0,
            transition: 'opacity 600ms ease, transform 400ms ease',
          }}
          className="pointer-events-none absolute left-1/2 bottom-[2%] w-[68%] h-[16%] rounded-full"
        />
      )}

      <button
        type="button"
        disabled={!effectiveVisible || !interactive}
        onClick={() => onSelect?.(baseCreature ?? creature)}
        aria-label={`Inspect ${creature.name}`}
        className={`group relative w-full h-full flex items-center justify-center rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
          interactive && effectiveVisible ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {effectiveVisible && (
          <RarityShine
            rarity={creature.rarity}
            variant="stage"
            dimmed={isStartled}
          />
        )}

        <div
          style={{
            transform: shouldMirrorWrapper ? 'scaleX(-1)' : 'scaleX(1)',
            transition: 'transform 420ms ease',
          }}
          className="relative w-full h-full"
        >
          <div
            style={{
              animationPlayState: freezeMovement && !isStartled ? 'paused' : 'running',
            }}
            className={`w-full h-full ${getIdleClass(
              movement,
              creature.idleMotion,
              isMoving,
              isStartled,
              isVehicle
            )}`}
          >
            <CreatureArtwork creature={creature} startled={isStartled} onStage />
          </div>
        </div>

        {effectiveVisible && !isStartled && (() => {
          const deepSpacePhoto =
            creature.worldId === 'world-deep-space'
              ? getDeepSpacePhoto(creature.presetId)
              : undefined;
          if (deepSpacePhoto) {
            return (
              <span className="pointer-events-none absolute top-full mt-1.5 left-1/2 -translate-x-1/2 max-w-[200px] w-max rounded-full bg-slate-950/80 border border-white/15 px-2.5 py-0.5 text-center leading-tight text-white shadow-sm">
                <span className="block truncate text-[10px] font-semibold text-white">
                  {creature.name}
                </span>
                <span className="block truncate text-[9px] font-medium text-sky-100/90">
                  {deepSpacePhoto.credit}
                </span>
              </span>
            );
          }
          if (isRedCarpet) {
            return (
              <span className="pointer-events-none absolute top-full mt-1 left-1/2 -translate-x-1/2 max-w-[156px] w-max rounded-full bg-slate-950/75 border border-amber-300/35 px-2.5 py-0.5 text-center leading-tight text-white shadow-sm">
                <span className="block truncate text-[10px] font-semibold text-white">
                  {creature.name}
                </span>
              </span>
            );
          }
          if (!interactive) return null;
          return (
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-950/90 px-2.5 py-1 text-xs font-medium text-white shadow-sm">
              {creature.name}
            </span>
          );
        })()}
      </button>
    </div>
  );
});
