import React, { useEffect, useRef, useState } from 'react';
import { GripHorizontal, Maximize2, Minimize2, Minus, Plus, X } from 'lucide-react';
import { HelpQueuePanelLayout, clampPanelLayout } from '../utils/helpQueueStorage';

interface FloatingPanelShellProps {
  panelId: 'teacher' | 'children';
  title: string;
  subtitle?: string;
  ariaLabel: string;
  accentIcon: React.ReactNode;
  accentBorderClass: string;
  accentPillBgClass: string;
  minimizedBadge?: string | number;
  layout: HelpQueuePanelLayout;
  zIndex: number;
  onFocus: () => void;
  onChangeLayout: (updater: (prev: HelpQueuePanelLayout) => HelpQueuePanelLayout) => void;
  onClose: () => void;
  children: React.ReactNode;
}

export const FloatingPanelShell: React.FC<FloatingPanelShellProps> = ({
  panelId,
  title,
  subtitle,
  ariaLabel,
  accentIcon,
  accentBorderClass,
  accentPillBgClass,
  minimizedBadge,
  layout,
  zIndex,
  onFocus,
  onChangeLayout,
  onClose,
  children,
}) => {
  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);

  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    hasMoved: boolean;
  } | null>(null);

  const resizeRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);

  const onChangeLayoutRef = useRef(onChangeLayout);
  onChangeLayoutRef.current = onChangeLayout;

  // Keep panel clamped within viewport on resize
  useEffect(() => {
    const handleResize = () => {
      onChangeLayoutRef.current((prev) => {
        const clamped = clampPanelLayout(prev, window.innerWidth, window.innerHeight);
        if (
          clamped.x === prev.x &&
          clamped.y === prev.y &&
          clamped.width === prev.width &&
          clamped.height === prev.height
        ) {
          return prev;
        }
        return clamped;
      });
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDragPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('select') || target.closest('input')) {
      return;
    }
    onFocus();
    e.stopPropagation();
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: layout.x,
      originY: layout.y,
      hasMoved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handleDragPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.hasMoved) {
      if (Math.hypot(dx, dy) < 4) return;
      d.hasMoved = true;
      setDragging(true);
    }
    onChangeLayout((prev) =>
      clampPanelLayout(
        { ...prev, x: d.originX + dx, y: d.originY + dy },
        window.innerWidth,
        window.innerHeight
      )
    );
  };

  const handleDragPointerUp = (e: React.PointerEvent<HTMLElement>, onTapMinimized?: () => void) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const didMove = d.hasMoved;
    dragRef.current = null;
    setDragging(false);
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
    if (!didMove && onTapMinimized) {
      onTapMinimized();
    }
  };

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    onFocus();
    e.stopPropagation();
    resizeRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startW: layout.width,
      startH: layout.height,
    };
    setResizing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeRef.current;
    if (!r || r.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const nextW = r.startW + (e.clientX - r.startX);
    const nextH = r.startH + (e.clientY - r.startY);
    onChangeLayout((prev) =>
      clampPanelLayout(
        { ...prev, width: nextW, height: nextH },
        window.innerWidth,
        window.innerHeight
      )
    );
  };

  const handleResizePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = resizeRef.current;
    if (!r || r.pointerId !== e.pointerId) return;
    e.stopPropagation();
    resizeRef.current = null;
    setResizing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore release errors
    }
  };

  const adjustSize = (deltaW: number, deltaH: number) => {
    onFocus();
    onChangeLayout((prev) =>
      clampPanelLayout(
        { ...prev, width: prev.width + deltaW, height: prev.height + deltaH },
        window.innerWidth,
        window.innerHeight
      )
    );
  };

  const toggleMinimized = () => {
    onFocus();
    onChangeLayout((prev) =>
      clampPanelLayout(
        { ...prev, isMinimized: !prev.isMinimized },
        window.innerWidth,
        window.innerHeight
      )
    );
  };

  if (layout.isMinimized) {
    return (
      <div
        role="region"
        aria-label={`${title} minimized`}
        data-hq-panel={panelId}
        data-hq-drag-handle="true"
        onPointerDown={handleDragPointerDown}
        onPointerMove={handleDragPointerMove}
        onPointerUp={(e) => handleDragPointerUp(e, toggleMinimized)}
        onPointerCancel={(e) => handleDragPointerUp(e)}
        style={{
          left: `${layout.x}px`,
          top: `${layout.y}px`,
          zIndex,
          touchAction: 'none',
        }}
        className={`fixed pointer-events-auto flex items-center gap-2 rounded-full bg-slate-950/92 border shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md pl-3 pr-2 py-2 text-white select-none cursor-grab active:cursor-grabbing ${accentBorderClass} ${
          dragging ? 'ring-2 ring-white/40' : ''
        }`}
      >
        {accentIcon}
        <span className="text-xs font-semibold whitespace-nowrap">{title}</span>
        {minimizedBadge !== undefined && minimizedBadge !== '' && (
          <span
            className={`font-mono-tabular px-2 py-0.5 text-[11px] font-bold rounded-full leading-none ${accentPillBgClass}`}
          >
            {minimizedBadge}
          </span>
        )}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleMinimized();
          }}
          aria-label={`Expand ${title}`}
          className="ml-0.5 w-6 h-6 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-white cursor-pointer"
        >
          <Maximize2 className="w-3 h-3" />
        </button>
      </div>
    );
  }

  return (
    <section
      role="region"
      aria-label={ariaLabel}
      data-hq-panel={panelId}
      onPointerDown={() => onFocus()}
      style={{
        left: `${layout.x}px`,
        top: `${layout.y}px`,
        width: `${layout.width}px`,
        height: `${layout.height}px`,
        zIndex,
      }}
      className={`fixed pointer-events-auto flex flex-col rounded-2xl bg-slate-950/92 border text-white shadow-[0_18px_48px_rgba(0,0,0,0.58)] backdrop-blur-md overflow-hidden ${accentBorderClass} ${
        dragging || resizing ? 'ring-2 ring-white/30' : ''
      }`}
    >
      {/* Draggable header */}
      <header
        data-hq-drag-handle="true"
        onPointerDown={handleDragPointerDown}
        onPointerMove={handleDragPointerMove}
        onPointerUp={(e) => handleDragPointerUp(e)}
        onPointerCancel={(e) => handleDragPointerUp(e)}
        style={{ touchAction: 'none' }}
        className="flex items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-900/90 border-b border-white/10 select-none cursor-grab active:cursor-grabbing shrink-0"
      >
        <div className="flex items-center gap-2 min-w-0">
          <GripHorizontal className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
          {accentIcon}
          <div className="min-w-0 leading-tight">
            <h2 className="text-sm font-semibold text-white truncate">{title}</h2>
            {subtitle && (
              <p className="text-[11px] text-slate-300 truncate">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => adjustSize(-48, -48)}
            aria-label={`Make ${title} smaller`}
            title="Smaller"
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 hover:text-white cursor-pointer"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => adjustSize(48, 48)}
            aria-label={`Make ${title} larger`}
            title="Larger"
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 hover:text-white cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleMinimized}
            aria-label={`Minimize ${title}`}
            title="Minimize"
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-slate-200 hover:text-white cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            title="Close"
            className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-rose-500/25 border border-white/10 text-slate-200 hover:text-rose-200 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Scrollable panel body */}
      <div className="flex-1 min-h-0 flex flex-col overflow-hidden">{children}</div>

      {/* Bottom-right resize corner handle */}
      <div
        role="separator"
        aria-label={`Resize ${title}`}
        data-hq-resize-handle="true"
        onPointerDown={handleResizePointerDown}
        onPointerMove={handleResizePointerMove}
        onPointerUp={handleResizePointerUp}
        onPointerCancel={handleResizePointerUp}
        style={{ touchAction: 'none' }}
        className="absolute right-0 bottom-0 w-7 h-7 flex items-end justify-end p-1.5 cursor-nwse-resize text-slate-400 hover:text-white"
      >
        <svg viewBox="0 0 12 12" className="w-3 h-3" aria-hidden="true">
          <path
            d="M11 3L3 11M11 7L7 11M11 11L11 11"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </section>
  );
};
