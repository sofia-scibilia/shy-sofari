import React, { useEffect, useMemo, useState } from 'react';
import { Award, CheckCircle2, Crown, EyeOff, Play, Plus, Sparkles, Trash2, X } from 'lucide-react';
import { ClassRoster, CreatureRarity, SafariCreature, SafariWorld } from '../types/safari';
import { formatLegacyCreatureLabel } from '../utils/shySafariImport';
import { CreatureArtwork } from './CreatureArtwork';
import { RarityShine } from './RarityShine';
import { getDeepSpacePhoto } from '../data/deepSpacePhotos';
import { hasPlayableRedCarpetEmbed } from '../data/redCarpetAudio';

interface CollectionModalProps {
  open: boolean;
  onClose: () => void;
  worlds: SafariWorld[];
  creatures: SafariCreature[];
  activeWorldId: string;
  activeClass: ClassRoster;
  currentStageCounts: Record<string, number>;
  onSelectCreature: (creature: SafariCreature) => void;
  onAddCreature: (creature: SafariCreature) => void;
  onRemoveCreature: (creature: SafariCreature) => void;
  onPlayRedCarpetClip?: (creature: SafariCreature) => void;
}

const RARITY_ORDER: Record<CreatureRarity, number> = {
  common: 0,
  uncommon: 1,
  rare: 2,
  epic: 3,
  legendary: 4,
};

const RARITY_META: Record<
  CreatureRarity,
  { label: string; textClass: string; borderAccent: string }
> = {
  common: {
    label: 'Common',
    textClass: 'text-slate-600',
    borderAccent: 'border-slate-200',
  },
  uncommon: {
    label: 'Uncommon',
    textClass: 'text-emerald-700',
    borderAccent: 'border-emerald-200',
  },
  rare: {
    label: 'Rare',
    textClass: 'text-sky-700',
    borderAccent: 'border-sky-200',
  },
  epic: {
    label: 'Epic',
    textClass: 'text-violet-700',
    borderAccent: 'border-violet-300',
  },
  legendary: {
    label: 'Legendary',
    textClass: 'text-amber-700',
    borderAccent: 'border-amber-300',
  },
};

export const CollectionModal: React.FC<CollectionModalProps> = ({
  open,
  onClose,
  worlds,
  creatures,
  activeWorldId,
  activeClass,
  currentStageCounts = {},
  onSelectCreature,
  onAddCreature,
  onRemoveCreature,
  onPlayRedCarpetClip,
}) => {
  const [selectedTab, setSelectedTab] = useState<string>(activeWorldId);
  const [filter, setFilter] = useState<'all' | 'on-stage' | 'seen' | 'unseen'>('all');
  const [rarityFilter, setRarityFilter] = useState<'all' | CreatureRarity>('all');

  useEffect(() => {
    if (open) {
      setSelectedTab(activeWorldId);
    }
  }, [open, activeWorldId]);

  const excludedSet = useMemo(
    () => new Set(activeClass.excludedCreatureIds || []),
    [activeClass.excludedCreatureIds]
  );

  const legacyEntries = useMemo(() => {
    return Object.entries(activeClass.legacySightings || {}).filter(([, count]) => count > 0);
  }, [activeClass.legacySightings]);

  const currentWorldId = worlds.some((w) => w.id === selectedTab)
    ? selectedTab
    : selectedTab === 'legacy-archive'
      ? 'legacy-archive'
      : activeWorldId;

  const sectionCreatures = useMemo(() => {
    if (currentWorldId === 'legacy-archive') return [];
    return creatures
      .filter((c) => c.worldId === currentWorldId && !excludedSet.has(c.id))
      .sort(
        (a, b) =>
          RARITY_ORDER[a.rarity ?? 'common'] - RARITY_ORDER[b.rarity ?? 'common']
      );
  }, [creatures, currentWorldId, excludedSet]);

  const filteredCreatures = useMemo(() => {
    return sectionCreatures.filter((c) => {
      const count = activeClass.sightings[c.id] || 0;
      const onStageCount = currentStageCounts[c.id] || 0;
      if (filter === 'on-stage' && onStageCount === 0) return false;
      if (filter === 'seen' && count === 0) return false;
      if (filter === 'unseen' && count > 0) return false;
      const rarity = c.rarity ?? 'common';
      if (rarityFilter !== 'all' && rarity !== rarityFilter) return false;
      return true;
    });
  }, [sectionCreatures, activeClass.sightings, currentStageCounts, filter, rarityFilter]);

  const onStageInSectionCount = useMemo(
    () => sectionCreatures.filter((c) => (currentStageCounts[c.id] || 0) > 0).length,
    [sectionCreatures, currentStageCounts]
  );

  const seenCount = useMemo(
    () => sectionCreatures.filter((c) => (activeClass.sightings[c.id] || 0) > 0).length,
    [sectionCreatures, activeClass.sightings]
  );

  const totalSightingsInSection = useMemo(
    () =>
      sectionCreatures.reduce((sum, c) => sum + (activeClass.sightings[c.id] || 0), 0),
    [sectionCreatures, activeClass.sightings]
  );

  const totalDiscoveredAllWorlds = useMemo(() => {
    return creatures.filter(
      (c) => !excludedSet.has(c.id) && (activeClass.sightings[c.id] || 0) > 0
    ).length;
  }, [creatures, excludedSet, activeClass.sightings]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-slate-950/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Creature Collection"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-emerald-700 shrink-0" />
              <h2 className="text-xl font-semibold text-slate-900 truncate">
                Animal Collection
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              <span>{activeClass.name}</span>
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">
                {totalDiscoveredAllWorlds} / {creatures.length} total spotted
              </span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close collection"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* World Section Tabs (with animal count per section) */}
        <div className="px-6 py-3 border-b border-slate-200 bg-slate-50/70 flex items-center gap-2 overflow-x-auto shrink-0">
          {worlds.map((world) => {
            const worldTotal = creatures.filter(
              (c) => c.worldId === world.id && !excludedSet.has(c.id)
            ).length;
            const worldSeen = creatures.filter(
              (c) =>
                c.worldId === world.id &&
                !excludedSet.has(c.id) &&
                (activeClass.sightings[c.id] || 0) > 0
            ).length;
            const isActive = currentWorldId === world.id;

            return (
              <button
                key={world.id}
                type="button"
                onClick={() => setSelectedTab(world.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <span>{world.name}</span>
                <span
                  className={`ml-1.5 font-mono-tabular ${
                    isActive ? 'text-slate-300' : 'text-slate-400'
                  }`}
                >
                  {worldSeen}/{worldTotal}
                </span>
              </button>
            );
          })}

          {legacyEntries.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTab('legacy-archive')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentWorldId === 'legacy-archive'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <span>Shy Safari Archive</span>
              <span
                className={`ml-1.5 font-mono-tabular ${
                  currentWorldId === 'legacy-archive' ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                {legacyEntries.length}
              </span>
            </button>
          )}
        </div>

        {/* Sub-toolbar: Filter & Rarity Stats */}
        {currentWorldId !== 'legacy-archive' && (
          <div className="px-6 py-3 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="text-xs text-slate-600">
              <span className="font-semibold text-slate-900 font-mono-tabular">
                {seenCount} / {sectionCreatures.length}
              </span>{' '}
              animals discovered
              <span aria-hidden="true"> · </span>
              <span className="font-mono-tabular">{totalSightingsInSection} sightings</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Filter by rarity"
                value={rarityFilter}
                onChange={(e) => setRarityFilter(e.target.value as 'all' | CreatureRarity)}
                className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700"
              >
                <option value="all">All Rarities</option>
                <option value="common">Common</option>
                <option value="uncommon">Uncommon</option>
                <option value="rare">Rare</option>
                <option value="epic">Epic</option>
                <option value="legendary">Legendary</option>
              </select>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {[
                  { id: 'all', label: `All (${sectionCreatures.length})` },
                  { id: 'on-stage', label: `Current (${onStageInSectionCount})` },
                  { id: 'seen', label: `Seen (${seenCount})` },
                  { id: 'unseen', label: `Not Seen (${sectionCreatures.length - seenCount})` },
                ].map((tabItem) => (
                  <button
                    key={tabItem.id}
                    type="button"
                    onClick={() => setFilter(tabItem.id as 'all' | 'on-stage' | 'seen' | 'unseen')}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      filter === tabItem.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tabItem.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Gallery Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {currentWorldId === 'legacy-archive' ? (
            <div className="space-y-4">
              <p className="text-xs text-slate-600">
                All progress imported from your original Shy Safari file is preserved below for{' '}
                <span className="font-semibold text-slate-900">{activeClass.name}</span>.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {legacyEntries.map(([key, count]) => {
                  const formatted = formatLegacyCreatureLabel(key);
                  return (
                    <div
                      key={key}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col justify-between gap-2"
                    >
                      <div>
                        <p className="text-[11px] font-medium text-slate-500">{formatted.biome}</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">
                          {formatted.name}
                        </p>
                      </div>
                      <p className="text-xs font-mono-tabular font-semibold text-emerald-700">
                        Seen {count}×
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : filteredCreatures.length === 0 ? (
            <div className="py-16 text-center text-sm text-slate-500">
              No creatures match this filter yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredCreatures.map((creature) => {
                const count = activeClass.sightings[creature.id] || 0;
                const onStageCount = currentStageCounts[creature.id] || 0;
                const isOnStage = onStageCount > 0;
                const isSeen = count > 0;
                const rarity = creature.rarity ?? 'common';
                const rarityInfo = RARITY_META[rarity];

                const cardSurface = !isSeen && !isOnStage
                  ? 'bg-slate-50 border-slate-200/80'
                  : rarity === 'legendary'
                    ? 'bg-gradient-to-br from-amber-50/90 via-white to-yellow-50/80 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.22)] hover:border-amber-500 hover:shadow-[0_0_20px_rgba(251,191,36,0.34)]'
                    : rarity === 'epic'
                      ? 'bg-gradient-to-br from-violet-50/80 via-white to-indigo-50/60 border-violet-300 shadow-[0_0_14px_rgba(139,92,246,0.16)] hover:border-violet-500 hover:shadow-[0_0_18px_rgba(139,92,246,0.28)]'
                      : `bg-white ${rarityInfo.borderAccent} hover:border-emerald-600 hover:shadow-sm`;

                return (
                  <div
                    key={creature.id}
                    className={`group relative overflow-hidden rounded-xl border p-3.5 text-left flex flex-col items-center gap-2 transition-all ${cardSurface}`}
                  >
                    <div className="w-full flex items-center justify-between text-[11px] font-semibold">
                      <span className={`inline-flex items-center gap-1 ${rarityInfo.textClass}`}>
                        {rarity === 'epic' && <Crown className="w-3 h-3" />}
                        {rarity === 'legendary' && <Sparkles className="w-3 h-3" />}
                        {rarityInfo.label}
                      </span>
                      {isOnStage ? (
                        <span className="font-mono-tabular text-emerald-700">
                          Here{onStageCount > 1 ? ` ×${onStageCount}` : ''}
                        </span>
                      ) : isSeen ? (
                        <span className="font-mono-tabular text-slate-500">{count}×</span>
                      ) : null}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (isSeen || isOnStage) {
                          onSelectCreature(creature);
                        }
                      }}
                      className={`w-full flex flex-col items-center gap-2 text-center ${
                        isSeen || isOnStage ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <div className="relative w-24 h-24 flex items-center justify-center">
                        {(isSeen || isOnStage) && <RarityShine rarity={rarity} variant="card" />}
                        <div className="relative w-full h-full flex items-center justify-center">
                          <CreatureArtwork creature={creature} silhouette={!isSeen && !isOnStage} />
                        </div>
                      </div>

                      <div className="w-full text-center space-y-0.5">
                        {isSeen || isOnStage ? (
                          <>
                            <p className="text-sm font-semibold text-slate-900 truncate">
                              {creature.name}
                            </p>
                            <p className="text-[11px] font-medium text-emerald-700 inline-flex items-center justify-center gap-1 font-mono-tabular">
                              <CheckCircle2 className="w-3 h-3 shrink-0" />
                              {isOnStage ? `Current · Seen ${Math.max(1, count)}×` : `Seen ${count}×`}
                            </p>
                            {creature.worldId === 'world-deep-space' &&
                              getDeepSpacePhoto(creature.presetId) && (
                                <p className="text-[10px] text-slate-500 truncate px-1" title={getDeepSpacePhoto(creature.presetId)?.credit}>
                                  Photo: {getDeepSpacePhoto(creature.presetId)?.credit}
                                </p>
                              )}
                          </>
                        ) : (
                          <>
                            <p className="text-sm font-medium text-slate-600 inline-flex items-center justify-center gap-1 truncate max-w-full">
                              <EyeOff className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              <span className="truncate">{creature.name}</span>
                            </p>
                            <p className="text-[11px] text-slate-400">
                              Not seen yet
                            </p>
                          </>
                        )}
                      </div>
                    </button>

                    <div className="w-full pt-1 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onAddCreature(creature)}
                        title={`Award / add ${creature.name} to current & seen list`}
                        className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Plus className="w-3 h-3 shrink-0" />
                        {isOnStage ? 'Award +1' : 'Add'}
                      </button>
                      {onPlayRedCarpetClip &&
                        creature.worldId === 'world-red-carpet' &&
                        hasPlayableRedCarpetEmbed(creature.presetId) && (
                          <button
                            type="button"
                            onClick={() => onPlayRedCarpetClip(creature)}
                            aria-label={`Play clip for ${creature.name}`}
                            title={`Play official clip for ${creature.name}`}
                            className="inline-flex items-center justify-center w-8 h-7 rounded-lg border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer shrink-0"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                          </button>
                        )}
                      {(isSeen || isOnStage) && (
                        <button
                          type="button"
                          onClick={() => onRemoveCreature(creature)}
                          aria-label={`Delete ${creature.name} from current and seen list`}
                          title={`Remove ${creature.name} from current & seen list`}
                          className="inline-flex items-center justify-center w-8 h-7 rounded-lg border border-red-200 bg-red-50/80 text-red-700 hover:bg-red-100 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
