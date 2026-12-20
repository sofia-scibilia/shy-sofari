import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Trophy, Users, X } from 'lucide-react';
import { ClassRoster, SafariCreature, SafariWorld } from '../types/safari';
import { countClassAnimals } from '../utils/shySafariImport';

interface LeaderboardModalProps {
  open: boolean;
  onClose: () => void;
  classes: ClassRoster[];
  activeClassId: string;
  worlds: SafariWorld[];
  creatures: SafariCreature[];
  currentAnimalsByClass: Record<string, number>;
  onSelectClass: (classId: string) => void;
  onOpenClasses: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({
  open,
  onClose,
  classes,
  activeClassId,
  worlds,
  creatures,
  currentAnimalsByClass = {},
  onSelectClass,
  onOpenClasses,
}) => {
  const [sortBy, setSortBy] = useState<'current' | 'total'>('current');

  const worldMap = useMemo(() => new Map(worlds.map((w) => [w.id, w])), [worlds]);
  const creatureWorldMap = useMemo(
    () => new Map(creatures.map((c) => [c.id, c.worldId])),
    [creatures]
  );

  const rankedClasses = useMemo(() => {
    const entries = classes.map((cls) => {
      const counts = countClassAnimals(cls);
      const currentAnimals = currentAnimalsByClass[cls.id] || 0;
      const exploredWorlds = new Set<string>();
      Object.entries(cls.sightings || {}).forEach(([id, count]) => {
        if (count > 0) {
          const wId = creatureWorldMap.get(id);
          if (wId) exploredWorlds.add(wId);
        }
      });

      const currentWorldName = worldMap.get(cls.activeWorldId)?.name || 'Sanctuary';
      return {
        cls,
        currentAnimals,
        uniqueAnimals: counts.uniqueAnimals,
        totalSightings: counts.totalSightings,
        worldsCount: exploredWorlds.size,
        currentWorldName,
      };
    });

    entries.sort((a, b) => {
      if (sortBy === 'total') {
        if (b.totalSightings !== a.totalSightings) {
          return b.totalSightings - a.totalSightings;
        }
        return b.currentAnimals - a.currentAnimals;
      }
      if (b.currentAnimals !== a.currentAnimals) {
        return b.currentAnimals - a.currentAnimals;
      }
      return b.totalSightings - a.totalSightings;
    });

    return entries;
  }, [classes, sortBy, worldMap, creatureWorldMap, currentAnimalsByClass]);

  if (!open) return null;

  const leaderMax = Math.max(
    1,
    ...rankedClasses.map((e) => (sortBy === 'current' ? e.currentAnimals : e.totalSightings))
  );
  const totalAvailableAnimals = creatures.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Class Leaderboard"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-5 h-5 text-amber-600 shrink-0" />
              <h2 className="text-xl font-semibold text-slate-900 truncate">
                Class Leaderboard
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              <span>{classes.length} classes competing</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">
                {totalAvailableAnimals} creatures available across {worlds.length} places
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenClasses();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Users className="w-3.5 h-3.5" />
              Manage Classes
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close leaderboard"
              className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sort Bar */}
        <div className="px-6 py-3 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-600">
            Ranked by{' '}
            <span className="font-semibold text-slate-900">
              {sortBy === 'current'
                ? 'current animals on stage right now'
                : 'total sightings (including gone animals)'}
            </span>
          </p>

          <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setSortBy('current')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                sortBy === 'current'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Most Animals
            </button>
            <button
              type="button"
              onClick={() => setSortBy('total')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                sortBy === 'total'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Most Sightings
            </button>
          </div>
        </div>

        {/* Standings List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {rankedClasses.map((entry, idx) => {
            const rank = idx + 1;
            const isActive = entry.cls.id === activeClassId;
            const metricVal = sortBy === 'current' ? entry.currentAnimals : entry.totalSightings;
            const barPct = Math.round((metricVal / leaderMax) * 100);

            const rankClass =
              rank === 1
                ? 'bg-amber-100 text-amber-800 border-amber-300'
                : rank === 2
                  ? 'bg-slate-200 text-slate-700 border-slate-300'
                  : rank === 3
                    ? 'bg-orange-100 text-orange-800 border-orange-200'
                    : 'bg-slate-50 text-slate-500 border-slate-200';

            return (
              <div
                key={entry.cls.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isActive
                    ? 'bg-emerald-50/45 border-emerald-600'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center text-sm font-bold font-mono-tabular shrink-0 ${rankClass}`}
                    >
                      {rank === 1 ? <Award className="w-5 h-5" /> : `#${rank}`}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-semibold text-slate-900 truncate">
                          {entry.cls.name}
                        </h3>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        <span>{entry.currentWorldName}</span>
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono-tabular">{entry.worldsCount} worlds visited</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0 text-right">
                    <div>
                      <p className="text-lg font-bold font-mono-tabular text-slate-900 leading-tight">
                        {sortBy === 'current' ? entry.currentAnimals : entry.totalSightings}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono-tabular">
                        {sortBy === 'current'
                          ? `now · ${entry.totalSightings} sightings`
                          : `sightings · ${entry.currentAnimals} now`}
                      </p>
                    </div>

                    {!isActive && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectClass(entry.cls.id);
                          onClose();
                        }}
                        className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Switch
                      </button>
                    )}
                  </div>
                </div>

                {/* Comparative Progress Bar */}
                <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-[width] duration-500 ${
                      rank === 1
                        ? 'bg-amber-500'
                        : isActive
                          ? 'bg-emerald-600'
                          : 'bg-slate-400'
                    }`}
                    style={{ width: `${Math.max(metricVal > 0 ? 4 : 0, barPct)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
