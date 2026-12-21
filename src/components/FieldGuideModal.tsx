import React from 'react';
import { BookOpen, Crown, Sparkles, Volume2, X } from 'lucide-react';
import { CreatureRarity, SafariCreature, SafariWorld } from '../types/safari';
import { playCreatureSound } from '../utils/chimes';
import { CreatureArtwork } from './CreatureArtwork';
import { RarityShine } from './RarityShine';
import { getDeepSpacePhoto } from '../data/deepSpacePhotos';
import { hasPlayableRedCarpetEmbed } from '../data/redCarpetAudio';

interface FieldGuideModalProps {
  creature: SafariCreature | null;
  world?: SafariWorld;
  onClose: () => void;
  onPlayRedCarpetClip?: (creature: SafariCreature) => void;
}

const SHYNESS_LABELS: Record<1 | 2 | 3, string> = {
  1: 'Curious — emerges early in calm rooms',
  2: 'Cautious — waits for steady quietness',
  3: 'Ultra-Shy — appears only during deep quiet',
};

const RARITY_LABELS: Record<CreatureRarity, { label: string; colorClass: string }> = {
  common: { label: 'Common', colorClass: 'text-slate-700' },
  uncommon: { label: 'Uncommon', colorClass: 'text-emerald-700' },
  rare: { label: 'Rare', colorClass: 'text-sky-700' },
  epic: { label: 'Epic', colorClass: 'text-violet-700' },
  legendary: { label: 'Legendary', colorClass: 'text-amber-700' },
};

export const FieldGuideModal: React.FC<FieldGuideModalProps> = ({
  creature,
  world,
  onClose,
  onPlayRedCarpetClip,
}) => {
  if (!creature) return null;

  const rarity = creature.rarity ?? 'common';
  const rarityMeta = RARITY_LABELS[rarity];
  const deepSpacePhoto =
    creature.worldId === 'world-deep-space' ? getDeepSpacePhoto(creature.presetId) : undefined;
  const isRedCarpet = creature.worldId === 'world-red-carpet' || Boolean(creature.presetId?.startsWith('rc_'));
  const showPlaySound =
    !isRedCarpet || hasPlayableRedCarpetEmbed(creature.presetId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden text-slate-900"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label={`${creature.name} Field Guide`}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <BookOpen className="w-4 h-4 text-emerald-700" />
            <span>Field Guide</span>
            <span aria-hidden="true">·</span>
            <span>{world?.name || 'Sanctuary'}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close field guide"
            className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-5">
            <div
              className={`relative overflow-hidden w-24 h-24 shrink-0 rounded-xl border ${
                deepSpacePhoto ? 'p-0' : 'p-3'
              } flex items-center justify-center ${
                rarity === 'legendary'
                  ? 'bg-gradient-to-br from-amber-50 via-white to-yellow-50 border-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.22)]'
                  : rarity === 'epic'
                    ? 'bg-gradient-to-br from-violet-50 via-white to-indigo-50 border-violet-300 shadow-[0_0_14px_rgba(139,92,246,0.16)]'
                    : deepSpacePhoto
                      ? 'bg-slate-950 border-slate-700'
                      : 'bg-slate-50 border-slate-200'
              }`}
            >
              {!deepSpacePhoto && <RarityShine rarity={rarity} variant="card" />}
              <div className="relative w-full h-full flex items-center justify-center">
                <CreatureArtwork creature={creature} />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-semibold text-slate-900 leading-tight">
                {creature.name}
              </h2>
              <p className="mt-1 text-sm italic text-slate-500">{creature.speciesTag}</p>
              {showPlaySound && (
                <button
                  type="button"
                  onClick={() => {
                    if (isRedCarpet) {
                      onPlayRedCarpetClip?.(creature);
                    } else {
                      playCreatureSound(creature, world);
                    }
                  }}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  {isRedCarpet ? 'Play Clip' : 'Play Sound'}
                </button>
              )}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-700">{creature.fact}</p>

          {deepSpacePhoto && (
            <div className="rounded-xl border border-sky-200/80 bg-sky-50/70 p-3 text-xs text-slate-700 space-y-1">
              <p className="font-semibold text-slate-900">
                Real Observation: {deepSpacePhoto.photoTitle}
              </p>
              <p className="leading-snug text-slate-600">{deepSpacePhoto.realSubject}</p>
              <p className="text-[11px] text-slate-600">
                <span className="font-semibold text-slate-800">Credit:</span>{' '}
                {deepSpacePhoto.credit}
              </p>
              <p className="text-[11px] text-sky-800 break-all">
                Source:{' '}
                <a
                  href={deepSpacePhoto.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-sky-950"
                >
                  {deepSpacePhoto.sourceUrl}
                </a>
              </p>
            </div>
          )}

          <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span>Rarity</span>
              <span className={`font-semibold inline-flex items-center gap-1 ${rarityMeta.colorClass}`}>
                {rarity === 'epic' && <Crown className="w-3.5 h-3.5" />}
                {rarity === 'legendary' && <Sparkles className="w-3.5 h-3.5" />}
                {rarityMeta.label}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-500">
              <span>Temperament</span>
              <span className="font-medium text-slate-700">{SHYNESS_LABELS[creature.shyness]}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
