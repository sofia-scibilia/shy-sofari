import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  AlarmClock,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Type,
  Volume2,
  X,
} from 'lucide-react';
import { OnScreenTimer, SoundPresetId } from '../types/safari';
import { playSessionCompleteChime, playSoundPreset, SOUND_PRESET_OPTIONS } from '../utils/chimes';

interface OnScreenTimerWidgetProps {
  timers: OnScreenTimer[];
  composerOpen: boolean;
  activeWorldName: string;
  onToggleComposer: () => void;
  onAddTimer: (
    kind: 'timer' | 'text',
    label: string,
    durationSeconds: number,
    soundOverride: 'world-default' | SoundPresetId
  ) => void;
  onToggleTimer: (id: string) => void;
  onResetTimer: (id: string) => void;
  onUpdateTimerLabel: (id: string, label: string) => void;
  onMoveTimer: (id: string, x: number, y: number) => void;
  onResizeTimer: (id: string, width: number, height: number) => void;
  onAddMinute: (id: string) => void;
  onRemoveTimer: (id: string) => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface DraggableCardProps {
  item: OnScreenTimer;
  onToggleTimer: (id: string) => void;
  onResetTimer: (id: string) => void;
  onUpdateTimerLabel: (id: string, label: string) => void;
  onMoveTimer: (id: string, x: number, y: number) => void;
  onResizeTimer: (id: string, width: number, height: number) => void;
  onAddMinute: (id: string) => void;
  onRemoveTimer: (id: string) => void;
}

const NOTE_PAD_X = 20;
const NOTE_PAD_Y = 16;

const DraggableScreenCard: React.FC<DraggableCardProps> = ({
  item,
  onToggleTimer,
  onResetTimer,
  onUpdateTimerLabel,
  onMoveTimer,
  onResizeTimer,
  onAddMinute,
  onRemoveTimer,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const measureRef = useRef<HTMLDivElement | null>(null);

  const dragStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    originX: number;
    originY: number;
    hasMoved: boolean;
    startedInInput: boolean;
  } | null>(null);

  const resizeStateRef = useRef<{
    pointerId: number;
    startX: number;
    startY: number;
    startW: number;
    startH: number;
  } | null>(null);

  const [dragging, setDragging] = useState(false);
  const [resizing, setResizing] = useState(false);
  const [autoFontSize, setAutoFontSize] = useState(28);
  const [fittedHeight, setFittedHeight] = useState(36);

  const cardWidth = item.width ?? (item.kind === 'text' ? 320 : 300);
  const cardHeight = item.height ?? (item.kind === 'text' ? 140 : 124);

  // Auto-calculate maximum font size that fits inside resized note dimensions
  useLayoutEffect(() => {
    if (item.kind !== 'text' || !measureRef.current) return;
    const availW = Math.max(80, cardWidth - NOTE_PAD_X * 2);
    const availH = Math.max(40, cardHeight - NOTE_PAD_Y * 2);
    const el = measureRef.current;

    el.style.width = `${availW}px`;

    let low = 12;
    let high = 220;
    let best = 12;

    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      el.style.fontSize = `${mid}px`;
      const fitsHeight = el.scrollHeight <= availH + 1;
      const fitsWidth = el.scrollWidth <= availW + 1;
      if (fitsHeight && fitsWidth) {
        best = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }

    el.style.fontSize = `${best}px`;
    const nextH = Math.min(availH, Math.max(Math.ceil(best * 1.25), el.scrollHeight + 2));
    setAutoFontSize(best);
    setFittedHeight(nextH);
  }, [item.kind, item.label, cardWidth, cardHeight]);

  // Keep inside viewport on window resize
  useEffect(() => {
    const handleResize = () => {
      const w = cardRef.current?.offsetWidth ?? cardWidth;
      const h = cardRef.current?.offsetHeight ?? cardHeight;
      const maxX = Math.max(12, window.innerWidth - w - 12);
      const maxY = Math.max(12, window.innerHeight - h - 12);
      const clampedX = Math.max(12, Math.min(maxX, item.x));
      const clampedY = Math.max(12, Math.min(maxY, item.y));
      if (clampedX !== item.x || clampedY !== item.y) {
        onMoveTimer(item.id, clampedX, clampedY);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [item.id, item.x, item.y, cardWidth, cardHeight, onMoveTimer]);

  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('[data-resize-handle="true"]') ||
      target.closest('select')
    ) {
      return;
    }

    const startedInInput = Boolean(target.closest('input') || target.closest('textarea'));
    // If user is already focused inside the input/textarea, allow normal text selection
    if (startedInInput && document.activeElement === target) {
      return;
    }

    dragStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: item.x,
      originY: item.y,
      hasMoved: false,
      startedInInput,
    };
    if (!startedInInput) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    const dx = e.clientX - state.startX;
    const dy = e.clientY - state.startY;
    if (!state.hasMoved) {
      if (Math.hypot(dx, dy) < 5) return;
      state.hasMoved = true;
      setDragging(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture error
      }
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }

    const w = cardRef.current?.offsetWidth ?? cardWidth;
    const h = cardRef.current?.offsetHeight ?? cardHeight;
    const maxX = Math.max(12, window.innerWidth - w - 12);
    const maxY = Math.max(12, window.innerHeight - h - 12);
    const nextX = Math.max(12, Math.min(maxX, Math.round(state.originX + dx)));
    const nextY = Math.max(12, Math.min(maxY, Math.round(state.originY + dy)));
    onMoveTimer(item.id, nextX, nextY);
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = dragStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release error
    }

    if (!state.hasMoved && item.kind === 'text' && textareaRef.current) {
      textareaRef.current.focus();
    }

    dragStateRef.current = null;
    setDragging(false);
  };

  const handleResizePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    resizeStateRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startW: cardWidth,
      startH: cardHeight,
    };
    setResizing(true);
  };

  const handleResizePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = resizeStateRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    e.stopPropagation();
    const maxW = Math.max(220, window.innerWidth - item.x - 12);
    const maxH = Math.max(120, window.innerHeight - item.y - 12);
    const nextW = Math.max(170, Math.min(maxW, Math.round(state.startW + (e.clientX - state.startX))));
    const nextH = Math.max(76, Math.min(maxH, Math.round(state.startH + (e.clientY - state.startY))));
    onResizeTimer(item.id, nextW, nextH);
  };

  const handleResizePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (resizeStateRef.current?.pointerId === e.pointerId) {
      e.stopPropagation();
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
      resizeStateRef.current = null;
      setResizing(false);
    }
  };

  const isDone = item.kind === 'timer' && item.remainingSeconds === 0;

  if (item.kind === 'text') {
    return (
      <>
        {/* Offscreen mirror for instantaneous exact binary-search max font sizing */}
        <div
          ref={measureRef}
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: -99999,
            top: 0,
            visibility: 'hidden',
            pointerEvents: 'none',
            fontWeight: 600,
            lineHeight: 1.16,
            whiteSpace: 'pre-wrap',
            overflowWrap: 'break-word',
            wordBreak: 'break-word',
            textAlign: 'center',
          }}
        >
          {(item.label || ' ') + (item.label.endsWith('\n') ? ' ' : '')}
        </div>

        <div
          ref={cardRef}
          onPointerDown={handleCardPointerDown}
          onPointerMove={handleCardPointerMove}
          onPointerUp={handleCardPointerUp}
          onPointerCancel={handleCardPointerUp}
          style={{
            left: `${item.x}px`,
            top: `${item.y}px`,
            width: `${cardWidth}px`,
            height: `${cardHeight}px`,
            padding: `${NOTE_PAD_Y}px ${NOTE_PAD_X}px`,
          }}
          className={`group pointer-events-auto fixed z-40 rounded-2xl border bg-slate-950/75 border-white/25 text-white shadow-xl backdrop-blur-md select-none flex items-center justify-center transition-shadow ${
            dragging
              ? 'cursor-grabbing ring-2 ring-emerald-400/80'
              : resizing
                ? 'ring-2 ring-emerald-400/80'
                : 'cursor-grab hover:border-white/40'
          }`}
        >
          <button
            type="button"
            onClick={() => onRemoveTimer(item.id)}
            aria-label={`Remove ${item.label}`}
            className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity absolute top-1.5 right-1.5 w-6 h-6 flex items-center justify-center rounded-md bg-slate-900/70 text-slate-300 hover:text-white hover:bg-slate-800 cursor-pointer z-10"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <textarea
            ref={textareaRef}
            aria-label="Screen note text"
            value={item.label}
            placeholder="Write a note..."
            onChange={(e) => onUpdateTimerLabel(item.id, e.target.value)}
            style={{
              fontSize: `${autoFontSize}px`,
              lineHeight: 1.16,
              height: `${fittedHeight}px`,
            }}
            className="w-full max-h-full p-0 border-0 bg-transparent font-semibold text-white placeholder:text-white/45 text-center focus:outline-none resize-none overflow-hidden cursor-text"
          />

          {/* Bottom-Right Resize Handle */}
          <div
            data-resize-handle="true"
            role="separator"
            aria-label="Resize note"
            onPointerDown={handleResizePointerDown}
            onPointerMove={handleResizePointerMove}
            onPointerUp={handleResizePointerUp}
            onPointerCancel={handleResizePointerUp}
            className="absolute bottom-0 right-0 w-7 h-7 flex items-end justify-end p-1.5 cursor-nwse-resize opacity-55 group-hover:opacity-100 transition-opacity z-10"
          >
            <svg viewBox="0 0 12 12" className="w-3 h-3 text-white/80">
              <path
                d="M11 3 L3 11 M11 7 L7 11"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      ref={cardRef}
      onPointerDown={handleCardPointerDown}
      onPointerMove={handleCardPointerMove}
      onPointerUp={handleCardPointerUp}
      onPointerCancel={handleCardPointerUp}
      style={{
        left: `${item.x}px`,
        top: `${item.y}px`,
      }}
      className={`group pointer-events-auto fixed z-40 w-72 sm:w-80 rounded-2xl border px-4 py-3 shadow-xl backdrop-blur-md select-none transition-colors ${
        dragging ? 'cursor-grabbing ring-2 ring-emerald-400/80' : 'cursor-grab'
      } ${
        isDone
          ? 'bg-amber-950/90 border-amber-400/80 text-white'
          : 'bg-slate-950/75 border-white/25 text-white'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <input
          type="text"
          aria-label="Timer label"
          value={item.label}
          onChange={(e) => onUpdateTimerLabel(item.id, e.target.value)}
          className="flex-1 min-w-0 bg-transparent text-sm font-semibold text-slate-100 focus:outline-none focus:bg-white/10 rounded px-1 -mx-1 py-0.5 cursor-text"
        />
        <button
          type="button"
          onClick={() => onRemoveTimer(item.id)}
          aria-label={`Remove ${item.label}`}
          className="w-6 h-6 flex items-center justify-center rounded text-slate-300 hover:text-white hover:bg-white/15 cursor-pointer shrink-0"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <span
          className={`text-3xl font-semibold font-mono-tabular tracking-tight ${
            isDone ? 'text-amber-300' : 'text-white'
          }`}
        >
          {formatClock(item.remainingSeconds)}
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onToggleTimer(item.id)}
            aria-label={item.running ? 'Pause timer' : 'Start timer'}
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {item.running ? (
              <Pause className="w-3.5 h-3.5" />
            ) : (
              <Play className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => onResetTimer(item.id)}
            aria-label="Reset timer"
            className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onAddMinute(item.id)}
            className="px-2 h-8 flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-mono-tabular font-semibold text-white transition-colors cursor-pointer"
          >
            +1m
          </button>
        </div>
      </div>

      {isDone && (
        <p className="mt-1.5 text-[11px] font-medium text-amber-200">
          Time is up · Noise meter paused
        </p>
      )}
    </div>
  );
};

export const OnScreenTimerWidget: React.FC<OnScreenTimerWidgetProps> = React.memo(({
  timers,
  composerOpen,
  activeWorldName,
  onToggleComposer,
  onAddTimer,
  onToggleTimer,
  onResetTimer,
  onUpdateTimerLabel,
  onMoveTimer,
  onResizeTimer,
  onAddMinute,
  onRemoveTimer,
}) => {
  const [kind, setKind] = useState<'timer' | 'text'>('timer');
  const [draftLabel, setDraftLabel] = useState('Silent Reading');
  const [draftMinutes, setDraftMinutes] = useState(10);
  const [draftSeconds, setDraftSeconds] = useState(0);
  const [soundOverride, setSoundOverride] = useState<'world-default' | SoundPresetId>('world-default');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const total = Math.max(5, draftMinutes * 60 + draftSeconds);
    const defaultTitle = kind === 'text' ? 'Quiet Work Time' : 'Class Timer';
    onAddTimer(kind, draftLabel.trim() || defaultTitle, total, soundOverride);
    onToggleComposer();
  };

  return (
    <>
      {/* Composer Popover */}
      {composerOpen && (
        <div className="fixed left-4 sm:left-6 top-30 xl:top-22 z-50 w-[calc(100vw-2rem)] sm:w-84">
          <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 p-4 shadow-2xl text-slate-900 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900">
                {kind === 'timer' ? (
                  <AlarmClock className="w-3.5 h-3.5 text-emerald-700" />
                ) : (
                  <Type className="w-3.5 h-3.5 text-emerald-700" />
                )}
                Add Draggable Text or Timer
              </span>
              <button
                type="button"
                onClick={onToggleComposer}
                aria-label="Close creator"
                className="w-7 h-7 flex items-center justify-center rounded-md text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setKind('timer')}
                className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  kind === 'timer'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Timer + Text
              </button>
              <button
                type="button"
                onClick={() => setKind('text')}
                className={`py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  kind === 'text'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Resizable Note
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                {kind === 'timer' ? 'Timer Text / Instructions' : 'Note Text'}
              </label>
              <textarea
                rows={2}
                value={draftLabel}
                onChange={(e) => setDraftLabel(e.target.value)}
                placeholder="Write anything to show on screen..."
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-emerald-700 resize-none"
              />
            </div>

            {kind === 'timer' && (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Minutes
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={180}
                      value={draftMinutes}
                      onChange={(e) => setDraftMinutes(Math.max(0, Number(e.target.value)))}
                      className="w-full px-3 py-2 text-xs font-mono-tabular rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 mb-1">
                      Seconds
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={59}
                      value={draftSeconds}
                      onChange={(e) =>
                        setDraftSeconds(Math.max(0, Math.min(59, Number(e.target.value))))
                      }
                      className="w-full px-3 py-2 text-xs font-mono-tabular rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {[2, 5, 10, 15, 20].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => {
                        setDraftMinutes(m);
                        setDraftSeconds(0);
                      }}
                      className={`flex-1 py-1.5 text-[11px] font-medium rounded-md border cursor-pointer ${
                        draftMinutes === m && draftSeconds === 0
                          ? 'bg-emerald-50 border-emerald-700 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-[11px] font-medium text-slate-600">
                      Alarm Sound When Finished
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        if (soundOverride === 'world-default') {
                          playSessionCompleteChime();
                        } else {
                          playSoundPreset(soundOverride);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" />
                      Test
                    </button>
                  </div>
                  <select
                    value={soundOverride}
                    onChange={(e) =>
                      setSoundOverride(e.target.value as 'world-default' | SoundPresetId)
                    }
                    className="w-full px-2.5 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  >
                    <option value="world-default">
                      {activeWorldName} Sound + Bell (Auto)
                    </option>
                    {SOUND_PRESET_OPTIONS.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              {kind === 'timer' ? 'Put Timer on Screen' : 'Put Note on Screen'}
            </button>
          </form>
        </div>
      )}

      {/* Independently Draggable & Resizable Cards */}
      {timers.map((item) => (
        <DraggableScreenCard
          key={item.id}
          item={item}
          onToggleTimer={onToggleTimer}
          onResetTimer={onResetTimer}
          onUpdateTimerLabel={onUpdateTimerLabel}
          onMoveTimer={onMoveTimer}
          onResizeTimer={onResizeTimer}
          onAddMinute={onAddMinute}
          onRemoveTimer={onRemoveTimer}
        />
      ))}
    </>
  );
});
