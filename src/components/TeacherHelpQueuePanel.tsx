import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  ListChecks,
  Megaphone,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type { ClassRoster } from '../types/safari';
import {
  HelpQueuePanelLayout,
  HelpQueueState,
  parseStudentNames,
} from '../utils/helpQueueStorage';
import { FloatingPanelShell } from './FloatingPanelShell';

type TeacherTab = 'queue' | 'students' | 'reasons';

interface TeacherHelpQueuePanelProps {
  open: boolean;
  gameClasses: ClassRoster[];
  activeClass: ClassRoster;
  state: HelpQueueState;
  zIndex: number;
  onFocus: () => void;
  onSelectGameClass: (classId: string) => void;
  onChangeState: React.Dispatch<React.SetStateAction<HelpQueueState>>;
  onClose: () => void;
}

export const TeacherHelpQueuePanel: React.FC<TeacherHelpQueuePanelProps> = ({
  open,
  gameClasses,
  activeClass,
  state,
  zIndex,
  onFocus,
  onSelectGameClass,
  onChangeState,
  onClose,
}) => {
  const [tab, setTab] = useState<TeacherTab>('queue');
  const [confirmClear, setConfirmClear] = useState(false);

  // Students editor draft (synced whenever active game class changes)
  const activeStudents = useMemo(
    () => state.studentsByClassId[activeClass.id] ?? [],
    [state.studentsByClassId, activeClass.id]
  );
  const [studentsDraft, setStudentsDraft] = useState(() => activeStudents.join('\n'));
  const [studentsSavedFlash, setStudentsSavedFlash] = useState(false);

  useEffect(() => {
    setStudentsDraft(activeStudents.join('\n'));
    setStudentsSavedFlash(false);
  }, [activeClass.id, activeStudents]);

  // Reasons editor state
  const [newReasonDraft, setNewReasonDraft] = useState('');
  const [editingReasonIdx, setEditingReasonIdx] = useState<number | null>(null);
  const [editingReasonDraft, setEditingReasonDraft] = useState('');
  const [confirmDeleteReasonIdx, setConfirmDeleteReasonIdx] = useState<number | null>(null);
  const [reasonError, setReasonError] = useState<string | null>(null);

  if (!open) return null;

  const classQueue = state.queue.filter((t) => t.classId === activeClass.id);
  const calledTicket = state.calledByClassId[activeClass.id] ?? null;

  const handleLayoutChange = (updater: (prev: HelpQueuePanelLayout) => HelpQueuePanelLayout) => {
    onChangeState((prev) => ({
      ...prev,
      teacherLayout: updater(prev.teacherLayout),
    }));
  };

  // Queue actions (scoped strictly to the active game class)
  const handleCallNext = () => {
    setConfirmClear(false);
    onChangeState((prev) => {
      const idx = prev.queue.findIndex((t) => t.classId === activeClass.id);
      if (idx === -1) {
        return {
          ...prev,
          calledByClassId: { ...prev.calledByClassId, [activeClass.id]: null },
        };
      }
      const nextTicket = prev.queue[idx];
      const nextQueue = [...prev.queue.slice(0, idx), ...prev.queue.slice(idx + 1)];
      return {
        ...prev,
        queue: nextQueue,
        calledByClassId: { ...prev.calledByClassId, [activeClass.id]: nextTicket },
      };
    });
  };

  const handleRemoveTicket = (ticketId: string) => {
    setConfirmClear(false);
    onChangeState((prev) => {
      const isCalled = prev.calledByClassId[activeClass.id]?.id === ticketId;
      return {
        ...prev,
        queue: prev.queue.filter((t) => t.id !== ticketId),
        calledByClassId: isCalled
          ? { ...prev.calledByClassId, [activeClass.id]: null }
          : prev.calledByClassId,
      };
    });
  };

  const handleClearQueue = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setConfirmClear(false);
    onChangeState((prev) => ({
      ...prev,
      queue: prev.queue.filter((t) => t.classId !== activeClass.id),
      calledByClassId: { ...prev.calledByClassId, [activeClass.id]: null },
      nextNumberByClassId: { ...prev.nextNumberByClassId, [activeClass.id]: 1 },
    }));
  };

  // Student roster save for active game class
  const handleSaveStudents = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = parseStudentNames(studentsDraft);
    onChangeState((prev) => ({
      ...prev,
      studentsByClassId: {
        ...prev.studentsByClassId,
        [activeClass.id]: cleaned,
      },
    }));
    setStudentsDraft(cleaned.join('\n'));
    setStudentsSavedFlash(true);
    window.setTimeout(() => setStudentsSavedFlash(false), 1800);
  };

  // Reason CRUD actions
  const handleAddReason = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newReasonDraft.trim();
    if (!trimmed) {
      setReasonError('Enter a reason text first.');
      return;
    }
    if (state.reasons.some((r) => r.toLowerCase() === trimmed.toLowerCase())) {
      setReasonError('That reason already exists.');
      return;
    }
    setReasonError(null);
    onChangeState((prev) => ({
      ...prev,
      reasons: [...prev.reasons, trimmed],
    }));
    setNewReasonDraft('');
  };

  const handleSaveRenameReason = (idx: number) => {
    const trimmed = editingReasonDraft.trim();
    if (!trimmed) {
      setReasonError('Reason cannot be empty.');
      return;
    }
    if (
      state.reasons.some(
        (r, i) => i !== idx && r.toLowerCase() === trimmed.toLowerCase()
      )
    ) {
      setReasonError('Another reason already has that name.');
      return;
    }
    setReasonError(null);
    onChangeState((prev) => ({
      ...prev,
      reasons: prev.reasons.map((r, i) => (i === idx ? trimmed : r)),
    }));
    setEditingReasonIdx(null);
    setEditingReasonDraft('');
  };

  const handleMoveReason = (idx: number, direction: -1 | 1) => {
    const target = idx + direction;
    if (target < 0 || target >= state.reasons.length) return;
    onChangeState((prev) => {
      const next = [...prev.reasons];
      const [moved] = next.splice(idx, 1);
      next.splice(target, 0, moved);
      return { ...prev, reasons: next };
    });
    setConfirmDeleteReasonIdx(null);
    setEditingReasonIdx(null);
  };

  const handleDeleteReason = (idx: number) => {
    if (state.reasons.length <= 1) {
      setReasonError('Keep at least one reason in the list.');
      return;
    }
    if (confirmDeleteReasonIdx !== idx) {
      setConfirmDeleteReasonIdx(idx);
      return;
    }
    setConfirmDeleteReasonIdx(null);
    setReasonError(null);
    onChangeState((prev) => ({
      ...prev,
      reasons: prev.reasons.filter((_, i) => i !== idx),
    }));
  };

  return (
    <FloatingPanelShell
      panelId="teacher"
      title="Teacher"
      subtitle={`${activeClass.name} · ${classQueue.length} waiting`}
      ariaLabel="Teacher help queue controls"
      accentIcon={<ShieldCheck className="w-4 h-4 text-amber-300 shrink-0" />}
      accentBorderClass="border-amber-300/40"
      accentPillBgClass={
        calledTicket
          ? 'bg-amber-400 text-slate-950'
          : 'bg-emerald-500/90 text-slate-950'
      }
      minimizedBadge={calledTicket ? `#${calledTicket.number}` : classQueue.length}
      layout={state.teacherLayout}
      zIndex={zIndex}
      onFocus={onFocus}
      onChangeLayout={handleLayoutChange}
      onClose={onClose}
    >
      {/* Synced game class selector */}
      <div className="px-3.5 py-2 border-b border-white/10 bg-slate-900/50 flex items-center justify-between gap-2 shrink-0">
        <label
          htmlFor="hq-teacher-class-select"
          className="text-[11px] font-medium text-slate-300 whitespace-nowrap"
        >
          Active class:
        </label>
        <select
          id="hq-teacher-class-select"
          value={activeClass.id}
          onChange={(e) => {
            setConfirmClear(false);
            onSelectGameClass(e.target.value);
          }}
          className="flex-1 min-w-0 rounded-lg bg-slate-950 border border-white/15 px-2.5 py-1.5 text-xs font-semibold text-white focus:outline-none focus:border-amber-300/70"
        >
          {gameClasses.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
      </div>

      {/* Sub-tabs */}
      <div className="grid grid-cols-3 gap-1 px-3 py-2 border-b border-white/10 shrink-0">
        <button
          type="button"
          onClick={() => setTab('queue')}
          className={`flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'queue'
              ? 'bg-amber-400 text-slate-950'
              : 'bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          <Megaphone className="w-3.5 h-3.5 shrink-0" />
          <span>Queue ({classQueue.length})</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('students')}
          className={`flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'students'
              ? 'bg-emerald-400 text-slate-950'
              : 'bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          <Users className="w-3.5 h-3.5 shrink-0" />
          <span>Students</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('reasons')}
          className={`flex items-center justify-center gap-1.5 px-2 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            tab === 'reasons'
              ? 'bg-sky-400 text-slate-950'
              : 'bg-white/5 text-slate-200 hover:bg-white/10'
          }`}
        >
          <ListChecks className="w-3.5 h-3.5 shrink-0" />
          <span>Reasons</span>
        </button>
      </div>

      {/* Tab Body */}
      <div className="flex-1 min-h-0 overflow-y-auto p-3.5 pb-6 space-y-3">
        {tab === 'queue' && (
          <>
            {/* Prominent Now Calling Banner */}
            {calledTicket ? (
              <div className="rounded-xl bg-amber-400/20 border-2 border-amber-300/80 p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    Now Calling
                  </p>
                  <div className="flex items-baseline gap-2 mt-0.5 min-w-0">
                    <span className="font-mono-tabular text-2xl font-extrabold text-amber-300 leading-none">
                      #{calledTicket.number}
                    </span>
                    <span className="text-lg font-bold text-white truncate">
                      {calledTicket.studentName}
                    </span>
                  </div>
                  <p className="text-xs text-amber-100/90 mt-1 truncate">
                    {calledTicket.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveTicket(calledTicket.id)}
                  className="shrink-0 px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-white/5 border border-white/10 px-3.5 py-2.5 text-xs text-slate-300">
                No child called yet. Press <strong className="text-white">Call next</strong> when ready.
              </div>
            )}

            {/* Primary controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCallNext}
                disabled={classQueue.length === 0 && !calledTicket}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-45 disabled:hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <Megaphone className="w-4 h-4 shrink-0" />
                <span>Call next</span>
              </button>

              <button
                type="button"
                onClick={handleClearQueue}
                disabled={classQueue.length === 0 && !calledTicket}
                className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed ${
                  confirmClear
                    ? 'bg-rose-500 border-rose-300 text-white'
                    : 'bg-white/5 border-white/15 text-slate-200 hover:bg-white/10'
                }`}
              >
                {confirmClear ? 'Confirm clear?' : 'Clear queue'}
              </button>
            </div>

            {/* Ordered waiting queue */}
            {classQueue.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-6">
                The waiting queue for {activeClass.name} is empty.
              </p>
            ) : (
              <ul aria-label="Waiting students queue" className="space-y-2">
                {classQueue.map((ticket, index) => (
                  <li
                    key={ticket.id}
                    className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 ${
                      index === 0
                        ? 'bg-emerald-500/12 border-emerald-300/40'
                        : 'bg-white/5 border-white/10'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono-tabular text-sm font-extrabold text-amber-300 shrink-0 w-8">
                        #{ticket.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate flex items-center gap-1.5">
                          <span className="truncate">{ticket.studentName}</span>
                          {index === 0 && (
                            <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-emerald-400 text-slate-950 shrink-0">
                              Next
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-300 truncate">{ticket.reason}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRemoveTicket(ticket.id)}
                      aria-label={`Done / remove ${ticket.studentName}`}
                      className="shrink-0 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-rose-500/25 border border-white/10 text-[11px] font-semibold text-slate-100 hover:text-rose-100 transition-colors cursor-pointer"
                    >
                      Done/remove
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {tab === 'students' && (
          <form onSubmit={handleSaveStudents} className="space-y-3">
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-300/25 px-3 py-2 text-xs text-emerald-100">
              Managing student names for <strong>{activeClass.name}</strong> (linked directly to this game class).
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="hq-students-textarea"
                className="block text-xs font-semibold text-slate-200"
              >
                Student first names (one per line)
              </label>
              <textarea
                id="hq-students-textarea"
                value={studentsDraft}
                onChange={(e) => setStudentsDraft(e.target.value)}
                rows={8}
                placeholder={'Emma\nLiam\nSofia'}
                className="w-full rounded-xl bg-slate-900 border border-white/20 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400/70 resize-y"
              />
              <p className="text-[11px] text-slate-400">
                {parseStudentNames(studentsDraft).length} students ready to save · Stored only in this browser.
              </p>
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4 shrink-0" />
              <span>{studentsSavedFlash ? 'Saved!' : 'Save students'}</span>
            </button>
          </form>
        )}

        {tab === 'reasons' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-300">
              Define the exact buttons shown in the <strong className="text-white">Children</strong> panel.
            </p>

            {/* Add new reason */}
            <form onSubmit={handleAddReason} className="flex items-center gap-2">
              <input
                type="text"
                value={newReasonDraft}
                onChange={(e) => {
                  setNewReasonDraft(e.target.value);
                  if (reasonError) setReasonError(null);
                }}
                placeholder="Add a new reason..."
                aria-label="New reason"
                className="flex-1 min-w-0 rounded-xl bg-slate-900 border border-white/20 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/70"
              />
              <button
                type="submit"
                className="shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </form>

            {reasonError && (
              <p className="text-[11px] font-medium text-rose-300">{reasonError}</p>
            )}

            {/* Editable, reorderable list */}
            <ul aria-label="Queue reasons list" className="space-y-2">
              {state.reasons.map((reason, idx) => {
                const isEditing = editingReasonIdx === idx;
                const isConfirmDelete = confirmDeleteReasonIdx === idx;
                return (
                  <li
                    key={`${idx}-${reason}`}
                    className="rounded-xl bg-white/5 border border-white/10 px-2.5 py-2 flex items-center gap-1.5"
                  >
                    {isEditing ? (
                      <>
                        <input
                          type="text"
                          value={editingReasonDraft}
                          onChange={(e) => setEditingReasonDraft(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveRenameReason(idx);
                            if (e.key === 'Escape') {
                              setEditingReasonIdx(null);
                              setEditingReasonDraft('');
                            }
                          }}
                          aria-label="Rename reason"
                          className="flex-1 min-w-0 rounded-lg bg-slate-900 border border-sky-400/70 px-2 py-1 text-xs text-white focus:outline-none"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRenameReason(idx)}
                          aria-label="Save reason name"
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-emerald-400 text-slate-950 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setEditingReasonIdx(null);
                            setEditingReasonDraft('');
                          }}
                          aria-label="Cancel rename"
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/10 text-slate-200 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="flex-1 min-w-0 text-xs font-medium text-white truncate px-1">
                          {reason}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleMoveReason(idx, -1)}
                          disabled={idx === 0}
                          aria-label={`Move ${reason} up`}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 disabled:opacity-30 text-slate-200 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveReason(idx, 1)}
                          disabled={idx === state.reasons.length - 1}
                          aria-label={`Move ${reason} down`}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 disabled:opacity-30 text-slate-200 cursor-pointer disabled:cursor-not-allowed"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteReasonIdx(null);
                            setEditingReasonIdx(idx);
                            setEditingReasonDraft(reason);
                            setReasonError(null);
                          }}
                          aria-label={`Rename ${reason}`}
                          className="w-7 h-7 rounded-lg flex items-center justify-center bg-white/5 hover:bg-white/15 text-slate-200 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteReason(idx)}
                          aria-label={`Delete ${reason}`}
                          className={`px-2 h-7 rounded-lg flex items-center justify-center text-[11px] font-semibold cursor-pointer ${
                            isConfirmDelete
                              ? 'bg-rose-500 text-white'
                              : 'bg-white/5 hover:bg-rose-500/25 text-slate-200 hover:text-rose-100'
                          }`}
                        >
                          {isConfirmDelete ? 'Sure?' : <Trash2 className="w-3.5 h-3.5" />}
                        </button>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </FloatingPanelShell>
  );
};
