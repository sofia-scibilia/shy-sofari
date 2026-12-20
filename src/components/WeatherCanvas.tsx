import React, { useEffect, useRef } from 'react';
import { AmbientParticleType, SanctuaryStatus, StormConfig } from '../types/safari';

interface WeatherCanvasProps {
  ambientType: AmbientParticleType;
  stormConfig: StormConfig;
  status: SanctuaryStatus;
  disturbanceMeter: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

export const WeatherCanvas: React.FC<WeatherCanvasProps> = React.memo(({
  ambientType,
  stormConfig,
  status,
  disturbanceMeter,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const statusRef = useRef(status);
  statusRef.current = status;
  const disturbanceRef = useRef(disturbanceMeter);
  disturbanceRef.current = disturbanceMeter;
  const stormRef = useRef(stormConfig);
  stormRef.current = stormConfig;
  const ambientRef = useRef(ambientType);
  ambientRef.current = ambientType;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // 0.5x internal resolution reduces pixel clear/fill cost by 4x for soft ambient particles
      canvas.width = Math.max(1, Math.round(width * 0.5));
      canvas.height = Math.max(1, Math.round(height * 0.5));
      ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const ambientParticles: Particle[] = Array.from({ length: 14 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: 1.8 + Math.random() * 3.0,
      alpha: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const stormParticles: Particle[] = Array.from({ length: 48 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 4 + Math.random() * 7,
      vy: (Math.random() - 0.5) * 2.4,
      size: 3 + Math.random() * 14,
      alpha: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }));

    let rafId = 0;
    let timeoutId = 0;
    let t = 0;
    let lastDrawAt = 0;
    let clearedWhenIdle = false;
    let pausedForTab = document.visibilityState === 'hidden';

    const scheduleNext = (delayMs: number) => {
      if (pausedForTab || timeoutId || rafId) return;
      timeoutId = window.setTimeout(() => {
        timeoutId = 0;
        if (!pausedForTab) {
          rafId = requestAnimationFrame(render);
        }
      }, delayMs);
    };

    const render = (now: number) => {
      rafId = 0;
      if (pausedForTab) return;

      const curAmbient = ambientRef.current;
      const curStatus = statusRef.current;
      const meter = disturbanceRef.current;
      const stormStrength =
        curStatus === 'STORM' ? 1 : curStatus === 'WARNING' ? Math.max(0.15, meter / 130) : 0;
      const hasAmbient = curAmbient !== 'none' && !prefersReducedMotion;
      const hasStorm = stormStrength > 0.05;

      if (!hasAmbient && !hasStorm) {
        if (!clearedWhenIdle) {
          ctx.clearRect(0, 0, width, height);
          clearedWhenIdle = true;
        }
        return;
      }

      clearedWhenIdle = false;
      const minFrameMs = curStatus === 'CALM' ? 84 : 42; // ~12fps calm, ~24fps active
      const dtScale = lastDrawAt > 0 ? Math.min(3.5, (now - lastDrawAt) / 16.67) : 1;
      lastDrawAt = now;
      t += 0.016 * dtScale;

      ctx.clearRect(0, 0, width, height);

      const curStorm = stormRef.current;

      // 1. Calm ambient particles (no save/restore or shadowBlur in hot loop)
      if (hasAmbient) {
        for (let i = 0; i < ambientParticles.length; i++) {
          const p = ambientParticles[i];
          p.phase += 0.025 * dtScale;
          if (curAmbient === 'bubbles') {
            p.y -= (0.45 + p.size * 0.06) * dtScale;
            p.x += Math.sin(p.phase) * 0.3 * dtScale;
          } else if (curAmbient === 'snowflakes') {
            p.y += (0.35 + p.size * 0.08) * dtScale;
            p.x += Math.sin(p.phase) * 0.35 * dtScale;
          } else if (curAmbient === 'stars') {
            p.x += 0.02 * dtScale;
          } else {
            p.x += (p.vx + Math.sin(p.phase) * 0.18) * dtScale;
            p.y += (p.vy + Math.cos(p.phase * 0.8) * 0.14) * dtScale;
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          const pulse = 0.55 + 0.45 * Math.sin(p.phase * 1.4);
          if (curAmbient === 'bubbles') {
            ctx.globalAlpha = p.alpha * pulse;
            ctx.strokeStyle = 'rgba(255,255,255,0.8)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 1.2, 0, Math.PI * 2);
            ctx.stroke();
          } else if (curAmbient === 'fireflies') {
            ctx.globalAlpha = p.alpha * pulse * 0.35;
            ctx.fillStyle = '#FDE047';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = '#FEF08A';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
            ctx.fill();
          } else if (curAmbient === 'stars') {
            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else if (curAmbient === 'snowflakes') {
            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.globalAlpha = p.alpha * pulse;
            ctx.fillStyle = 'rgba(255, 244, 214, 0.85)';
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // 2. Storm / Disturbance overlay & particles
      if (hasStorm) {
        ctx.globalAlpha = stormStrength * 0.24;
        ctx.fillStyle = curStorm.color;
        ctx.fillRect(0, 0, width, height);

        const activeCount = Math.floor(
          stormParticles.length * Math.min(1, stormStrength * (curStorm.intensity || 1))
        );

        ctx.fillStyle = curStorm.color;
        ctx.strokeStyle = curStorm.color;

        for (let i = 0; i < activeCount; i++) {
          const sp = stormParticles[i];
          if (!prefersReducedMotion) {
            if (curStorm.type === 'bubbles') {
              sp.y -= (3.5 + sp.size * 0.25) * stormStrength * dtScale;
              sp.x += Math.sin(t * 4 + sp.phase) * 2.5 * dtScale;
            } else if (curStorm.type === 'rain') {
              sp.x -= 4.5 * stormStrength * dtScale;
              sp.y += 12 * stormStrength * dtScale;
            } else if (curStorm.type === 'snow') {
              sp.x += (6 + sp.size * 0.2) * stormStrength * dtScale;
              sp.y += (3.5 + Math.sin(t + sp.phase)) * stormStrength * dtScale;
            } else {
              sp.x += (7 + sp.size * 0.35) * stormStrength * dtScale;
              sp.y += (Math.sin(t * 2.5 + sp.phase) * 1.8 - 0.3) * stormStrength * dtScale;
            }

            if (sp.x > width + 40) sp.x = -40;
            if (sp.x < -40) sp.x = width + 40;
            if (sp.y > height + 40) sp.y = -40;
            if (sp.y < -40) sp.y = height + 40;
          }

          ctx.globalAlpha = sp.alpha * stormStrength;

          if (curStorm.type === 'dust') {
            ctx.beginPath();
            ctx.ellipse(sp.x, sp.y, sp.size * 2.6, sp.size * 0.75, 0.08, 0, Math.PI * 2);
            ctx.fill();
          } else if (curStorm.type === 'bubbles') {
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * 0.65, 0, Math.PI * 2);
            ctx.stroke();
          } else if (curStorm.type === 'leaves') {
            ctx.save();
            ctx.translate(sp.x, sp.y);
            ctx.rotate(t * 3 + sp.phase);
            ctx.beginPath();
            ctx.ellipse(0, 0, sp.size * 0.85, sp.size * 0.4, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else if (curStorm.type === 'solar' || curStorm.type === 'rain') {
            ctx.lineWidth = curStorm.type === 'solar' ? 2.2 : 1.5;
            ctx.beginPath();
            ctx.moveTo(sp.x, sp.y);
            ctx.lineTo(
              sp.x + (curStorm.type === 'solar' ? 28 : -8),
              sp.y + (curStorm.type === 'rain' ? 20 : 2)
            );
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * 0.45, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.globalAlpha = 1;
      scheduleNext(minFrameMs);
    };

    const wakeLoop = () => {
      if (pausedForTab) return;
      if (!rafId && !timeoutId) {
        lastDrawAt = 0;
        rafId = requestAnimationFrame(render);
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') {
        pausedForTab = true;
        if (timeoutId) {
          window.clearTimeout(timeoutId);
          timeoutId = 0;
        }
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      } else {
        pausedForTab = false;
        wakeLoop();
      }
    };

    (canvas as HTMLCanvasElement & { __wakeWeather?: () => void }).__wakeWeather = wakeLoop;
    document.addEventListener('visibilitychange', handleVisibility);
    if (!pausedForTab) {
      rafId = requestAnimationFrame(render);
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
      delete (canvas as HTMLCanvasElement & { __wakeWeather?: () => void }).__wakeWeather;
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', resize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current as (HTMLCanvasElement & { __wakeWeather?: () => void }) | null;
    canvas?.__wakeWeather?.();
  }, [ambientType, status, disturbanceMeter]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-30"
    />
  );
});
