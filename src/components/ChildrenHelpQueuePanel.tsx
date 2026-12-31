import React, { useMemo, useState } from 'react';
import { ArrowLeft, Hand, Megaphone, Ticket } from 'lucide-react';
import type { ClassRoster } from '../types/safari';
import {
  HelpQueuePanelLayout,
  HelpQueueState,
  HelpQueueTicket,
} from '../utils/helpQueueStorage';
import { FloatingPanelShell } from './FloatingPanelShell';

interface ChildrenHelpQueuePanelProps {
  open: boolean;
  activeClass: ClassRoster;
  state: HelpQueueState;
  zIndex: number;
  onFocus: () => void;
  onChangeState: React.Dispatch<React.SetStateAction<HelpQueueState>>;
  onOpenTeacherStudents: () => void;
  onClose: () => void;
}

export const ChildrenHelpQueuePanel: React.FC<ChildrenHelpQueuePanelProps> = ({
  open,
  activeClass,
  state,
  zIndex,
  onFocus,
  onChangeState,
  onOpenTeacherStudents,
  onClose,
}) => {
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [confirmTicketId, setConfirmTicketId] = useState<string | null>(null);

  const students = useMemo(
    () => state.studentsByClassId[activeClass.id] ?? [],
    [state.studentsByClassId, activeClass.id]
  );

  const classQueue = useMemo(
    () => state.queue.filter((t) => t.classId === activeClass.id),
    [state.queue, activeClass.id]
  );

  const calledTicket = state.calledByClassId[activeClass.id] ?? null;

  const confirmedTicket = useMemo<HelpQueueTicket | null>(() => {
    if (!confirmTicketId) return null;
    if (calledTicket?.id === confirmTicketId) return calledTicket;
    return classQueue.find((t) => t.id === confirmTicketId) ?? null;
  }, [confirmTicketId, calledTicket, classQueue]);

  if (!open) return null;

  const handleLayoutChange = (updater: (prev: HelpQueuePanelLayout) => HelpQueuePanelLayout) => {
    onChangeState((prev) => ({
      ...prev,
      childrenLayout: updater(prev.childrenLayout),
    }));
  };

  const handleJoinQueue = (reason: string) => {
    if (!selectedStudent) return;
    const studentName = selectedStudent;
    const classId = activeClass.id;
    const existing = classQueue.find(
      (t) => t.studentName.toLowerCase() === studentName.toLowerCase()
    );
    const calledMatch =
      calledTicket && calledTicket.studentName.toLowerCase() === studentName.toLowerCase()
        ? calledTicket
        : null;
    const ticketId =
      existing?.id ??
      calledMatch?.id ??
      `ticket-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    onChangeState((prev) => {
      const prevExisting = prev.queue.find(
        (t) => t.classId === classId && t.studentName.toLowerCase() === studentName.toLowerCase()
      );
      if (prevExisting) {
        return {
          ...prev,
          queue: prev.queue.map((t) => (t.id === prevExisting.id ? { ...t, reason } : t)),
        };
      }
      const prevCalled = prev.calledByClassId[classId] ?? null;
      if (prevCalled && prevCalled.studentName.toLowerCase() === studentName.toLowerCase()) {
        return {
          ...prev,
          calledByClassId: {
            ...prev.calledByClassId,
            [classId]: { ...prevCalled, reason },
          },
        };
      }
      const nextNum = prev.nextNumberByClassId[classId] ?? 1;
      const newTicket: HelpQueueTicket = {
        id: ticketId,
        number: nextNum,
        studentName,
        classId,
        reason,
        createdAt: Date.now(),
      };
      return {
        ...prev,
        queue: [...prev.queue, newTicket],
        nextNumberByClassId: {
          ...prev.nextNumberByClassId,
          [classId]: nextNum + 1,
        },
      };
    });

    setConfirmTicketId(ticketId);
    setSelectedStudent(null);
  };

  const handleLeaveQueue = (ticketId: string) => {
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
    setConfirmTicketId(null);
  };

  const peopleBefore = confirmedTicket
    ? confirmedTicket.id === calledTicket?.id
      ? -1
      : classQueue.findIndex((t) => t.id === confirmedTicket.id)
    : -1;

  return (
    <FloatingPanelShell
      panelId="children"
      title="Children"
      subtitle={`${activeClass.name} · Take a Number`}
      ariaLabel="Children help queue kiosk"
      accentIcon={<Ticket className="w-4 h-4 text-emerald-300 shrink-0" />}
      accentBorderClass="border-emerald-300/45"
      accentPillBgClass={
        calledTicket
          ? 'bg-amber-400 text-slate-950'
          : 'bg-emerald-400 text-slate-950'
      }
      minimizedBadge={calledTicket ? `#${calledTicket.number}` : classQueue.length}
      layout={state.childrenLayout}
      zIndex={zIndex}
      onFocus={onFocus}
      onChangeLayout={handleLayoutChange}
      onClose={onClose}
    >
      {/* Persistent Now Calling ribbon for children */}
      {calledTicket && confirmedTicket?.id !== calledTicket.id && (
        <div className="px-3.5 py-2 bg-amber-400/20 border-b border-amber-300/40 flex items-center gap-2 shrink-0">
          <Megaphone className="w-4 h-4 text-amber-300 shrink-0" />
          <p className="text-xs font-bold text-amber-100 truncate">
            Now calling #{calledTicket.number} · {calledTicket.studentName}
          </p>
        </div>
      )}

      <div className="flex-1 min-h-0 overflow-y-auto p-4 pb-7 flex flex-col">
        {confirmedTicket ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-2">
            <div className="rounded-2xl bg-slate-900 border-2 border-emerald-300/60 px-7 py-4 shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200">
                Number
              </p>
              <p className="font-mono-tabular text-5xl font-extrabold text-amber-300 leading-tight">
                #{confirmedTicket.number}
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">{confirmedTicket.studentName}</h3>
              <p className="text-sm text-slate-200 mt-0.5">{confirmedTicket.reason}</p>
            </div>

            <div
              className={`px-4 py-2 rounded-xl text-sm font-bold ${
                confirmedTicket.id === calledTicket?.id
                  ? 'bg-amber-400 text-slate-950'
                  : peopleBefore === 0
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-white/10 text-white border border-white/15'
              }`}
            >
              {confirmedTicket.id === calledTicket?.id
                ? "It's your turn! Go to the teacher."
                : peopleBefore === 0
                  ? 'You are next in line!'
                  : `${peopleBefore} ${peopleBefore === 1 ? 'child' : 'children'} before you`}
            </div>

            <div className="flex items-center gap-2 pt-2 w-full max-w-xs">
              <button
                type="button"
                onClick={() => setConfirmTicketId(null)}
                className="flex-1 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-sm font-bold cursor-pointer"
              >
                Done
              </button>
              <button
                type="button"
                onClick={() => handleLeaveQueue(confirmedTicket.id)}
                className="flex-1 py-3 rounded-xl bg-white/10 hover:bg-rose-500/25 border border-white/15 text-white text-sm font-semibold cursor-pointer"
              >
                Leave Queue
              </button>
            </div>
          </div>
        ) : students.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-6">
            <Hand className="w-8 h-8 text-emerald-300/80" />
            <p className="text-sm font-semibold text-white">
              No student names in {activeClass.name} yet
            </p>
            <p className="text-xs text-slate-300 max-w-xs">
              Ask your teacher to add the class names inside the Teacher panel (Students tab).
            </p>
            <button
              type="button"
              onClick={onOpenTeacherStudents}
              className="mt-1 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
            >
              Open Teacher Panel
            </button>
          </div>
        ) : !selectedStudent ? (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-slate-100">
              Tap your name to take a number:
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {students.map((name) => {
                const waiting = classQueue.find(
                  (t) => t.studentName.toLowerCase() === name.toLowerCase()
                );
                const isCalled =
                  calledTicket &&
                  calledTicket.studentName.toLowerCase() === name.toLowerCase();

                return (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      if (waiting) {
                        setConfirmTicketId(waiting.id);
                      } else if (isCalled && calledTicket) {
                        setConfirmTicketId(calledTicket.id);
                      } else {
                        setSelectedStudent(name);
                      }
                    }}
                    className={`min-h-[56px] px-3 py-2.5 rounded-2xl border text-center font-bold transition-colors cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isCalled
                        ? 'bg-amber-400/25 border-amber-300 text-amber-100 hover:bg-amber-400/35'
                        : waiting
                          ? 'bg-emerald-500/20 border-emerald-300/70 text-emerald-100 hover:bg-emerald-500/30'
                          : 'bg-white/10 border-white/20 text-white hover:bg-emerald-500/25 hover:border-emerald-300/60'
                    }`}
                  >
                    <span className="text-base leading-tight truncate max-w-full">{name}</span>
                    {isCalled && calledTicket && (
                      <span className="text-[11px] font-semibold text-amber-200">
                        Called #{calledTicket.number}
                      </span>
                    )}
                    {!isCalled && waiting && (
                      <span className="text-[11px] font-semibold text-emerald-200">
                        In queue #{waiting.number}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <p className="text-base font-bold text-amber-300 truncate">{selectedStudent}</p>
            </div>

            <p className="text-sm font-semibold text-slate-100">Choose a reason:</p>

            <div className="grid grid-cols-1 gap-2.5">
              {state.reasons.map((reason) => (
                <button
                  key={reason}
                  type="button"
                  onClick={() => handleJoinQueue(reason)}
                  className="w-full min-h-[54px] px-4 py-3 rounded-2xl bg-white/10 hover:bg-emerald-400 hover:text-slate-950 border border-white/20 hover:border-emerald-200 text-left text-base font-bold text-white transition-colors cursor-pointer"
                >
                  {reason}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </FloatingPanelShell>
  );
};
