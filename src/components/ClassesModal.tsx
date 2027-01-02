import React, { useMemo, useRef, useState } from 'react';
import {
  Award,
  Check,
  Download,
  Globe2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  Users,
  X,
} from 'lucide-react';
import { ClassRoster, SafariCreature, SafariWorld } from '../types/safari';
import {
  countClassAnimals,
  exportShySafariProgress,
  extractShySafariContentFromProgress,
  importShySafariProgress,
  isShySafariProgressFile,
} from '../utils/shySafariImport';
import { StageProgressSnapshot, loadAllStageProgress } from '../utils/storage';

interface ClassesModalProps {
  open: boolean;
  onClose: () => void;
  classes: ClassRoster[];
  activeClassId: string;
  worlds: SafariWorld[];
  creatures: SafariCreature[];
  onSelectClass: (classId: string) => void;
  onCreateClass: (name: string) => void;
  onRenameClass: (classId: string, name: string) => void;
  onDeleteClass: (classId: string) => void;
  onToggleCreatureForClass: (classId: string, creatureId: string) => void;
  onToggleWorldForClass: (classId: string, worldId: string) => void;
  onDeleteWorld: (worldId: string) => void;
  onMergeWorldsAndCreatures: (newWorlds: SafariWorld[], newCreatures: SafariCreature[]) => void;
  onImportProgressClasses: (
    importedClasses: ClassRoster[],
    nextActiveId: string,
    stageProgressByClassId?: Record<string, Record<string, StageProgressSnapshot>>
  ) => void;
  liveStage?: {
    classId: string;
    worldId: string;
    snapshot: StageProgressSnapshot;
  };
  onOpenLeaderboard: () => void;
}

export const ClassesModal: React.FC<ClassesModalProps> = ({
  open,
  onClose,
  classes,
  activeClassId,
  worlds,
  creatures,
  onSelectClass,
  onCreateClass,
  onRenameClass,
  onDeleteClass,
  onToggleCreatureForClass,
  onToggleWorldForClass,
  onDeleteWorld,
  onMergeWorldsAndCreatures,
  onImportProgressClasses,
  liveStage,
  onOpenLeaderboard,
}) => {
  const [newClassName, setNewClassName] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [rosterWorldId, setRosterWorldId] = useState(worlds[0]?.id || '');
  const [confirmDeleteWorldId, setConfirmDeleteWorldId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const activeClass = useMemo(
    () => classes.find((c) => c.id === activeClassId) || classes[0],
    [classes, activeClassId]
  );

  const safeRosterWorldId = worlds.some((w) => w.id === rosterWorldId)
    ? rosterWorldId
    : worlds[0]?.id || '';

  const rosterCreatures = useMemo(
    () => creatures.filter((c) => c.worldId === safeRosterWorldId),
    [creatures, safeRosterWorldId]
  );

  if (!open || !activeClass) return null;

  const flash = (msg: string) => {
    setFeedback(msg);
    window.setTimeout(() => setFeedback(null), 4000);
  };

  const handleAddClass = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newClassName.trim();
    if (!trimmed) return;
    onCreateClass(trimmed);
    setNewClassName('');
    flash(`Created class "${trimmed}"`);
  };

  const handleUploadOriginalProgress = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (!isShySafariProgressFile(parsed)) {
        flash('Unrecognized file format — please choose a shy-safari-progress JSON export.');
        e.target.value = '';
        return;
      }
      const extracted = extractShySafariContentFromProgress(parsed, worlds, creatures);
      if (extracted.newWorlds.length > 0 || extracted.newCreatures.length > 0) {
        onMergeWorldsAndCreatures(extracted.newWorlds, extracted.newCreatures);
      }
      const result = importShySafariProgress(
        parsed,
        extracted.mergedCreatures,
        extracted.mergedWorlds
      );
      onImportProgressClasses(
        result.classes,
        result.activeClassId,
        result.stageProgressByClassId
      );
      const presentMsg =
        result.restoredPresentCount > 0
          ? `, ${result.restoredPresentCount} on stage`
          : '';
      const extraMsg =
        extracted.newCreatures.length > 0
          ? ` + added ${extracted.newCreatures.length} Shy Safari creatures`
          : '';
      flash(
        `Imported ${result.importedCount} classes (${result.mappedCount} sightings synced${presentMsg}${extraMsg})`
      );
    } catch {
      flash('Could not read the progress JSON file.');
    }
    e.target.value = '';
  };

  const handleExportProgress = () => {
    const payload = exportShySafariProgress(classes, activeClass.id, creatures, {
      allStageProgress: loadAllStageProgress(),
      liveStage,
    });
    const totalPresent = payload.classes.reduce(
      (sum, cls) => sum + (cls.presentCreatures?.length || 0),
      0
    );
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `shy-safari-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    flash(
      `Exported ${payload.classes.length} classes (${totalPresent} currently on stage)`
    );
  };

  const excludedSet = new Set(activeClass.excludedCreatureIds || []);
  const excludedWorldSet = new Set(activeClass.excludedWorldIds || []);
  const enabledWorldCount = worlds.filter((w) => !excludedWorldSet.has(w.id)).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Classes and Rosters"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Users className="w-5 h-5 text-emerald-700 shrink-0" />
            <h2 className="text-xl font-semibold text-slate-900 truncate">
              Classes & Rosters
            </h2>
            {feedback && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-md px-2.5 py-1">
                <Check className="w-3.5 h-3.5" />
                {feedback}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleUploadOriginalProgress}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-emerald-700 text-white hover:bg-emerald-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Import Shy Safari Progress
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenLeaderboard();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Award className="w-3.5 h-3.5 text-amber-600" />
              Leaderboard
            </button>
            <button
              type="button"
              onClick={handleExportProgress}
              className="hidden md:flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Export Progress
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close classes"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12">
          {/* Left: Class List */}
          <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-slate-200 p-5 flex flex-col gap-4 overflow-y-auto bg-slate-50">
            <form onSubmit={handleAddClass} className="flex items-center gap-2">
              <input
                type="text"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="New class name (e.g. 3rd Grade)"
                className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white focus:outline-none focus:border-emerald-700"
              />
              <button
                type="submit"
                className="flex items-center gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add
              </button>
            </form>

            <div className="space-y-2">
              {classes.map((cls) => {
                const isSelected = cls.id === activeClass.id;
                const counts = countClassAnimals(cls);

                return (
                  <div
                    key={cls.id}
                    className={`rounded-xl border p-3 transition-colors ${
                      isSelected
                        ? 'bg-white border-emerald-700 shadow-xs'
                        : 'bg-white/75 border-slate-200 hover:bg-white'
                    }`}
                  >
                    {editingId === cls.id ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={editingName}
                          onChange={(e) => setEditingName(e.target.value)}
                          autoFocus
                          className="flex-1 px-2.5 py-1.5 text-xs rounded border border-slate-300"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (editingName.trim()) {
                              onRenameClass(cls.id, editingName.trim());
                            }
                            setEditingId(null);
                          }}
                          className="px-2.5 py-1.5 text-xs font-semibold rounded bg-emerald-700 text-white cursor-pointer"
                        >
                          Save
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onSelectClass(cls.id)}
                          className="flex-1 text-left min-w-0 cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-slate-900 truncate">
                            {cls.name}
                          </p>
                          <p className="text-[11px] text-slate-500 font-mono-tabular">
                            {counts.uniqueAnimals} animals · {counts.totalSightings} sightings
                          </p>
                        </button>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(cls.id);
                              setEditingName(cls.name);
                            }}
                            aria-label={`Rename ${cls.name}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          {classes.length > 1 && (
                            <button
                              type="button"
                              onClick={() => onDeleteClass(cls.id)}
                              aria-label={`Delete ${cls.name}`}
                              className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Per-Class Worlds & Creature Roster Customizer */}
          <div className="md:col-span-7 p-6 flex flex-col gap-5 overflow-y-auto">
            {/* Enabled Worlds & Permanent Delete */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                    <Globe2 className="w-4 h-4 text-emerald-700" />
                    Enabled Places for {activeClass.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Enable or disable habitats for this class, or permanently remove unwanted worlds.
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500 shrink-0">
                  {enabledWorldCount}/{worlds.length} enabled
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {worlds.map((w) => {
                  const isEnabled = !excludedWorldSet.has(w.id);
                  const isLastEnabled = isEnabled && enabledWorldCount <= 1;
                  const countInWorld = creatures.filter((c) => c.worldId === w.id).length;
                  const confirming = confirmDeleteWorldId === w.id;

                  return (
                    <div
                      key={w.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition-colors ${
                        isEnabled
                          ? 'bg-white border-slate-200'
                          : 'bg-slate-50 border-slate-200/70 opacity-65'
                      }`}
                    >
                      <label className="flex items-center gap-2.5 min-w-0 flex-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isEnabled}
                          disabled={isLastEnabled}
                          onChange={() => onToggleWorldForClass(activeClass.id, w.id)}
                          className="w-4 h-4 accent-emerald-700 shrink-0 cursor-pointer disabled:cursor-not-allowed"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 truncate">{w.name}</p>
                          <p className="text-[11px] text-slate-500 font-mono-tabular">
                            {countInWorld} creatures{!isEnabled ? ' · Disabled' : ''}
                          </p>
                        </div>
                      </label>

                      {worlds.length > 1 && (
                        confirming ? (
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteWorld(w.id);
                                setConfirmDeleteWorldId(null);
                                flash(`Permanently deleted "${w.name}"`);
                              }}
                              className="px-2 py-1 text-[11px] font-semibold rounded bg-red-600 text-white hover:bg-red-700 cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteWorldId(null)}
                              className="px-1.5 py-1 text-[11px] font-medium rounded text-slate-500 hover:bg-slate-100 cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteWorldId(w.id)}
                            aria-label={`Permanently delete ${w.name}`}
                            title="Permanently delete world"
                            className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-700 hover:bg-red-50 shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <hr className="border-slate-200" />

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Roster for {activeClass.name}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Choose which animals are enabled in each world for this class.
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 shrink-0">
              {worlds.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setRosterWorldId(w.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                    safeRosterWorldId === w.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {w.name}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {rosterCreatures.map((creature) => {
                const enabled = !excludedSet.has(creature.id);
                const count = activeClass.sightings[creature.id] || 0;
                return (
                  <label
                    key={creature.id}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border cursor-pointer transition-colors ${
                      enabled
                        ? 'bg-white border-slate-200 hover:border-emerald-600'
                        : 'bg-slate-50 border-slate-200/60 opacity-60'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 truncate">
                        {creature.name}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono-tabular">
                        Shyness {creature.shyness} · Seen {count}×
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={enabled}
                      onChange={() => onToggleCreatureForClass(activeClass.id, creature.id)}
                      className="w-4 h-4 accent-emerald-700 shrink-0 cursor-pointer"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
