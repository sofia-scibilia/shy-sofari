import React, { useEffect, useState } from 'react';
import { CustomCreatureDesign, SafariCreature } from '../types/safari';
import { renderArcticPreset } from './artwork/arcticArtwork';
import { renderChristmasPreset } from './artwork/christmasArtwork';
import { renderCoralPreset } from './artwork/coralArtwork';
import { CheekBlush, INK, SketchHatch, inkProps, sketchProps } from './artwork/handDrawnHelpers';
import { EXPANSION_PRESET_IDS, renderExpansionPreset } from './artwork/expansionArtwork';
import { renderSavannaPreset } from './artwork/savannaArtwork';
import { Eyes } from './artwork/sharedEyes';
import { renderShySafariPreset } from './artwork/shySafariArtwork';
import { renderSpacePreset, SPACE_COSMIC_PRESET_IDS } from './artwork/spaceArtwork';
import { renderStablePreset, STABLE_PRESET_IDS } from './artwork/stableArtwork';
import { MOTORSPORT_PRESET_IDS, renderMotorsportPreset } from './artwork/motorsportArtwork';
import { renderWoodlandPreset } from './artwork/woodlandArtwork';
import { getDeepSpacePhoto } from '../data/deepSpacePhotos';

interface CreatureArtworkProps {
  creature: SafariCreature;
  className?: string;
  startled?: boolean;
  silhouette?: boolean;
  onStage?: boolean;
}

function renderCustomCreature(design: CustomCreatureDesign, startled: boolean) {
  const { bodyShape, primaryColor, secondaryColor, accentColor, markings, accessory, eyeStyle } =
    design;

  return (
    <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
      {accessory === 'wings' && (
        <g fill={accentColor} {...inkProps(1.4)} opacity={0.95}>
          <path d="M46 58 C20 34, 14 62, 38 72 Z" />
          <path d="M74 58 C100 34, 106 62, 82 72 Z" />
          <path d="M42 58 C26 48, 24 62, 38 66 Z" fill={secondaryColor} opacity={0.45} stroke="none" />
          <path d="M78 58 C94 48, 96 62, 82 66 Z" fill={secondaryColor} opacity={0.45} stroke="none" />
        </g>
      )}
      {accessory === 'halo' && (
        <ellipse
          cx="60"
          cy="18"
          rx="18"
          ry="5"
          fill="none"
          stroke={accentColor}
          strokeWidth="2.8"
        />
      )}

      {bodyShape === 'quadruped' && (
        <g>
          <path d="M28 66 Q14 54 20 42" fill="none" stroke={primaryColor} strokeWidth="6" strokeLinecap="round" />
          <path d="M28 66 Q14 54 20 42" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity={0.55} />
          <path d="M35 76 L34 98 Q39 100 43 98 L44 76 Z" fill={secondaryColor} {...inkProps(1.4)} />
          <path d="M48 78 L48 98 Q52 100 56 98 L56 78 Z" fill={primaryColor} {...inkProps(1.4)} />
          <path d="M66 78 L66 98 Q70 100 74 98 L74 78 Z" fill={primaryColor} {...inkProps(1.4)} />
          <path d="M78 76 L78 98 Q82 100 86 98 L86 76 Z" fill={secondaryColor} {...inkProps(1.4)} />
          <path d="M30 68 C29 50, 54 47, 78 52 C86 56, 87 74, 76 80 C58 86, 31 82, 30 68 Z" fill={primaryColor} {...inkProps()} />
          <ellipse cx="58" cy="74" rx="18" ry="8" fill={secondaryColor} opacity={0.55} />
          <SketchHatch x={46} y={60} count={3} dx={5} dy={1} len={3.5} opacity={0.35} />
          <ellipse cx="75" cy="33" rx="4.5" ry="8" fill={secondaryColor} {...inkProps(1.3)} transform="rotate(-14 75 33)" />
          <ellipse cx="89" cy="33" rx="4.5" ry="8" fill={secondaryColor} {...inkProps(1.3)} transform="rotate(14 89 33)" />
          <circle cx="84" cy="48" r="16" fill={primaryColor} {...inkProps()} />
          <ellipse cx="93" cy="52" rx="7" ry="5" fill={secondaryColor} />
          <CheekBlush x1={77} y1={52} r={2.6} />
          <circle cx="98" cy="50" r="2.2" fill="#1E293B" />
          <Eyes x1={81} y1={45} x2={90} y2={45} style={eyeStyle} startled={startled} />
        </g>
      )}

      {bodyShape === 'bird' && (
        <g>
          <path d="M24 72 L10 64 L16 78 Z" fill={secondaryColor} {...inkProps(1.35)} />
          <path d="M54 88 L54 100 M66 88 L66 100" stroke={accentColor} strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="58" cy="64" rx="26" ry="26" fill={primaryColor} {...inkProps()} />
          <ellipse cx="64" cy="70" rx="16" ry="16" fill={secondaryColor} opacity={0.85} />
          <ellipse cx="46" cy="66" rx="14" ry="10" fill={accentColor} {...inkProps(1.3)} transform="rotate(-18 46 66)" />
          <path d="M82 50 L96 55 L82 60 Z" fill={accentColor} {...inkProps(1.25)} />
          <CheekBlush x1={68} y1={56} r={2.6} />
          <Eyes x1={70} y1={48} x2={79} y2={48} style={eyeStyle} startled={startled} />
        </g>
      )}

      {bodyShape === 'swimmer' && (
        <g>
          <path d="M26 60 L10 44 L14 60 L10 76 Z" fill={accentColor} {...inkProps(1.4)} />
          <path d="M48 40 Q60 22 70 42 Z" fill={secondaryColor} {...inkProps(1.35)} />
          <ellipse cx="60" cy="60" rx="34" ry="20" fill={primaryColor} {...inkProps()} />
          <ellipse cx="64" cy="66" rx="22" ry="10" fill={secondaryColor} opacity={0.8} />
          <path d="M54 66 Q44 80 62 76 Z" fill={accentColor} {...inkProps(1.25)} />
          <CheekBlush x1={77} y1={63} r={2.6} />
          <Eyes x1={79} y1={55} style={eyeStyle} startled={startled} />
        </g>
      )}

      {bodyShape === 'drifter' && (
        <g>
          <path d="M42 72 Q36 92 44 104" fill="none" stroke={secondaryColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M55 74 Q54 96 60 108" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M68 74 Q74 94 68 106" fill="none" stroke={secondaryColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M78 72 Q86 90 78 102" fill="none" stroke={accentColor} strokeWidth="4" strokeLinecap="round" />
          <path d="M26 64 C26 30, 94 30, 94 64 C94 74, 26 74, 26 64 Z" fill={primaryColor} {...inkProps()} />
          <ellipse cx="60" cy="48" rx="18" ry="8" fill={secondaryColor} opacity={0.5} />
          <CheekBlush x1={43} y1={60} x2={77} y2={60} r={2.7} />
          <Eyes x1={50} y1={56} x2={70} y2={56} style={eyeStyle} startled={startled} />
        </g>
      )}

      {bodyShape === 'critter' && (
        <g>
          <ellipse cx="30" cy="70" rx="16" ry="12" fill={secondaryColor} {...inkProps(1.4)} transform="rotate(-28 30 70)" />
          <ellipse cx="62" cy="72" rx="24" ry="22" fill={primaryColor} {...inkProps()} />
          <ellipse cx="65" cy="78" rx="14" ry="14" fill={secondaryColor} />
          <circle cx="49" cy="31" r="7" fill={primaryColor} {...inkProps(1.35)} />
          <circle cx="49" cy="31" r="3.5" fill={accentColor} />
          <circle cx="79" cy="31" r="7" fill={primaryColor} {...inkProps(1.35)} />
          <circle cx="79" cy="31" r="3.5" fill={accentColor} />
          <circle cx="64" cy="46" r="18" fill={primaryColor} {...inkProps()} />
          <ellipse cx="48" cy="92" rx="7" ry="4.5" fill={secondaryColor} {...inkProps(1.3)} />
          <ellipse cx="76" cy="92" rx="7" ry="4.5" fill={secondaryColor} {...inkProps(1.3)} />
          <CheekBlush x1={52} y1={51} x2={76} y2={51} r={2.8} />
          <circle cx="64" cy="50" r="2.3" fill="#1E293B" />
          <Eyes x1={56} y1={44} x2={72} y2={44} style={eyeStyle} startled={startled} />
        </g>
      )}

      {bodyShape === 'reptile' && (
        <g>
          <path d="M32 76 Q14 78 10 64 Q18 70 34 68 Z" fill={secondaryColor} {...inkProps(1.35)} />
          <path d="M40 76 L39 96 Q44 98 49 96 L49 76 Z" fill={primaryColor} {...inkProps(1.4)} />
          <path d="M68 76 L68 96 Q73 98 77 96 L77 76 Z" fill={primaryColor} {...inkProps(1.4)} />
          <ellipse cx="58" cy="68" rx="27" ry="18" fill={primaryColor} {...inkProps()} />
          <path d="M72 60 Q82 36 86 34" fill="none" stroke={primaryColor} strokeWidth="14" strokeLinecap="round" />
          <ellipse cx="90" cy="36" rx="14" ry="10" fill={primaryColor} {...inkProps()} />
          <CheekBlush x1={89} y1={40} r={2.5} />
          <Eyes x1={87} y1={34} x2={96} y2={34} style={eyeStyle} startled={startled} />
        </g>
      )}

      {markings === 'spots' && (
        <g fill={accentColor} opacity={0.7}>
          <circle cx="50" cy="62" r="4" />
          <circle cx="63" cy="58" r="3" />
          <circle cx="57" cy="72" r="3.5" />
        </g>
      )}
      {markings === 'stripes' && (
        <g stroke={accentColor} strokeWidth="3.2" strokeLinecap="round" opacity={0.7}>
          <path d="M46 56 L49 74" />
          <path d="M56 54 L59 76" />
          <path d="M66 56 L68 74" />
        </g>
      )}
      {markings === 'stars' && (
        <g fill={accentColor} opacity={0.85}>
          <circle cx="50" cy="60" r="2.2" />
          <circle cx="62" cy="68" r="2.5" />
          <circle cx="70" cy="58" r="1.8" />
        </g>
      )}

      {accessory === 'antlers' && (
        <g stroke={accentColor} strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M56 30 L50 14 M52 21 L44 18" />
          <path d="M72 30 L78 14 M76 21 L84 18" />
        </g>
      )}
      {accessory === 'crest' && <path d="M56 32 L62 16 L68 28 L74 18 L76 34 Z" fill={accentColor} {...inkProps(1.2)} />}
      {accessory === 'fins' && (
        <g fill={accentColor} {...inkProps(1.2)} opacity={0.85}>
          <path d="M44 48 L30 34 L36 52 Z" />
          <path d="M76 48 L90 34 L84 52 Z" />
        </g>
      )}
    </svg>
  );
}

function renderPresetById(presetId: string, startled: boolean): React.ReactNode {
  const savannaIds = new Set([
    'meerkat',
    'zebra',
    'giraffe',
    'elephant',
    'lion_cub',
    'cheetah',
    'rhino',
    'hippo',
    'ostrich',
    'gazelle',
    'warthog',
    'crowned_crane',
    'secretary_bird',
    'honey_badger',
    'african_wild_dog',
    'serval',
    'pangolin',
    'hornbill',
    'baboon',
    'wildebeest',
    'flamingo',
    'impala',
    'rock_hyrax',
    'weaver_bird',
    'bat_eared_fox',
    'okapi',
    'jackal',
    'caracal',
    'aardvark',
    'leopard',
  ]);
  if (savannaIds.has(presetId)) return renderSavannaPreset(presetId, startled);

  const coralIds = new Set([
    'clownfish',
    'seahorse',
    'sea_turtle',
    'octopus',
    'manta_ray',
    'blue_tang',
    'lionfish',
    'pufferfish',
    'moray_eel',
    'dolphin',
    'hammerhead',
    'starfish',
    'jellyfish',
    'nautilus',
    'angelfish',
    'parrotfish',
    'hermit_crab',
    'dugong',
    'mandarin_fish',
    'spotted_eagle_ray',
    'damselfish',
    'butterflyfish',
    'cleaner_shrimp',
    'blenny',
    'cuttlefish',
    'boxfish',
    'coral_goby',
    'sea_dragon',
    'sunfish',
    'whale_shark',
  ]);
  if (coralIds.has(presetId)) return renderCoralPreset(presetId, startled);

  const woodlandIds = new Set([
    'hedgehog',
    'barn_owl',
    'red_fox',
    'badger',
    'fawn',
    'red_squirrel',
    'raccoon',
    'cottontail',
    'woodpecker',
    'river_otter',
    'beaver',
    'lynx',
    'wild_boar',
    'dormouse',
    'pine_marten',
    'kingfisher',
    'salamander',
    'chipmunk',
    'stag',
    'luna_moth',
    'woodland_robin',
    'blue_jay',
    'tree_frog',
    'bank_vole',
    'porcupine',
    'skunk',
    'grey_heron',
    'red_hawk',
    'moose',
    'timber_wolf',
  ]);
  if (woodlandIds.has(presetId)) return renderWoodlandPreset(presetId, startled);

  if (SPACE_COSMIC_PRESET_IDS.has(presetId)) return renderSpacePreset(presetId, startled);
  if (EXPANSION_PRESET_IDS.has(presetId)) return renderExpansionPreset(presetId, startled);
  if (STABLE_PRESET_IDS.has(presetId)) return renderStablePreset(presetId, startled);
  if (MOTORSPORT_PRESET_IDS.has(presetId)) return renderMotorsportPreset(presetId, startled);

  const christmasIds = new Set([
    'reindeer_rudolph',
    'santa_robin',
    'snowman_scarf',
    'gingerbread_pal',
    'christmas_elf',
    'snow_angel_owl',
    'nutcracker_mouse',
    'candy_fox',
    'sleigh_bear',
    'ornament_cat',
    'pine_squirrel',
    'starlight_stag',
    'bell_penguin',
    'yule_hedgehog',
    'frost_bunny',
    'chimney_badger',
    'north_pole_narwhal',
    'aurora_swan',
    'lantern_gnome',
    'santa_sleigh',
    'winter_cardinal',
    'cookie_bear',
    'candle_mouse',
    'snow_puppy',
    'turtledove',
    'holiday_train',
    'sled_husky',
    'ribbon_fox',
    'angel_cat',
    'golden_owl',
  ]);
  if (christmasIds.has(presetId)) return renderChristmasPreset(presetId, startled);

  return renderArcticPreset(presetId, startled);
}

export const CreatureArtwork: React.FC<CreatureArtworkProps> = React.memo(({
  creature,
  className = '',
  startled = false,
  silhouette = false,
  onStage = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const [presetImgFailed, setPresetImgFailed] = useState(false);
  const [spacePhotoRetry, setSpacePhotoRetry] = useState(0);

  useEffect(() => {
    setImgFailed(false);
    setPresetImgFailed(false);
    setSpacePhotoRetry(0);
  }, [creature.id, creature.presetId, creature.customImageUrl]);

  const silhouetteFilter = silhouette ? 'brightness-0 contrast-200 opacity-90' : '';
  const storybookClass = silhouette ? '' : 'safari-storybook-art';
  const cardShadowClass =
    silhouette || onStage ? '' : 'drop-shadow-[0_6px_12px_rgba(0,0,0,0.28)]';

  const deepSpacePhoto =
    creature.worldId === 'world-deep-space' && creature.artworkType === 'preset'
      ? getDeepSpacePhoto(creature.presetId)
      : undefined;

  if (deepSpacePhoto) {
    const frameClass = onStage
      ? 'rounded-full border border-sky-200/45 shadow-[0_0_18px_rgba(56,189,248,0.28)] bg-slate-950'
      : silhouette
        ? 'rounded-xl border border-slate-500/45 shadow-sm bg-slate-900'
        : 'rounded-xl border border-slate-700/70 shadow-md bg-slate-950';

    if (presetImgFailed) {
      return (
        <div
          role="img"
          aria-label={`${deepSpacePhoto.photoTitle} (${deepSpacePhoto.credit})`}
          className={`w-full h-full flex flex-col items-center justify-center p-2 text-center text-white/90 ${frameClass} ${className}`}
        >
          <span className="text-[10px] font-semibold leading-tight line-clamp-2">
            {deepSpacePhoto.photoTitle}
          </span>
          <span className="mt-0.5 text-[9px] text-sky-200/80 leading-tight line-clamp-1">
            {deepSpacePhoto.credit}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPresetImgFailed(false);
              setSpacePhotoRetry((n) => n + 1);
            }}
            className="pointer-events-auto mt-1 rounded px-1.5 py-0.5 text-[9px] font-semibold bg-sky-500/30 hover:bg-sky-500/50 border border-sky-300/40 text-white cursor-pointer"
          >
            Retry
          </button>
        </div>
      );
    }

    const photoSrc =
      spacePhotoRetry > 0
        ? `${deepSpacePhoto.photoUrl}?r=${spacePhotoRetry}`
        : deepSpacePhoto.photoUrl;

    return (
      <div
        className={`relative w-full h-full overflow-hidden ${frameClass} ${className}`}
      >
        <img
          key={photoSrc}
          src={photoSrc}
          alt={
            silhouette
              ? `Undiscovered Deep Space photo: ${deepSpacePhoto.photoTitle}`
              : `${creature.name} — ${deepSpacePhoto.photoTitle} (${deepSpacePhoto.credit})`
          }
          referrerPolicy="no-referrer"
          draggable={false}
          decoding="async"
          loading={onStage ? 'eager' : 'lazy'}
          onError={() => setPresetImgFailed(true)}
          className={`w-full h-full object-cover select-none pointer-events-none transition-all duration-300 ${
            silhouette
              ? 'grayscale brightness-[0.52] contrast-[0.92] blur-[1.5px] scale-[1.03] opacity-95'
              : 'scale-100'
          }`}
        />
      </div>
    );
  }

  if (creature.artworkType === 'upload' && creature.customImageUrl && !imgFailed) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${silhouetteFilter} ${className}`}
        style={{
          transform: creature.flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        <img
          src={creature.customImageUrl}
          alt={silhouette ? 'Undiscovered creature silhouette' : creature.name}
          referrerPolicy="no-referrer"
          draggable={false}
          decoding="async"
          loading={onStage ? 'eager' : 'lazy'}
          onError={() => setImgFailed(true)}
          className={`max-w-full max-h-full object-contain select-none pointer-events-none ${cardShadowClass}`}
        />
      </div>
    );
  }

  if (creature.artworkType === 'preset' && !presetImgFailed) {
    const presetId = creature.presetId || 'meerkat';
    const presetSrc = `${import.meta.env.BASE_URL}src/assets/images/creatures/${presetId}.png`;
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${silhouetteFilter} ${className}`}
        style={{
          transform: creature.flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        <img
          key={presetSrc}
          src={presetSrc}
          alt={silhouette ? 'Undiscovered creature silhouette' : creature.name}
          referrerPolicy="no-referrer"
          draggable={false}
          decoding="async"
          loading={onStage ? 'eager' : 'lazy'}
          onError={() => setPresetImgFailed(true)}
          className={`w-full h-full object-contain select-none pointer-events-none ${cardShadowClass}`}
        />
      </div>
    );
  }

  if (creature.artworkType === 'preset' && creature.presetId?.startsWith('ss_')) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${storybookClass} ${silhouetteFilter} ${className}`}
        style={{
          transform: creature.flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        {renderShySafariPreset(creature.presetId, startled)}
      </div>
    );
  }

  if (
    creature.artworkType === 'preset' &&
    creature.presetId &&
    SPACE_COSMIC_PRESET_IDS.has(creature.presetId)
  ) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${silhouetteFilter} ${className}`}
        style={{
          transform: creature.flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        {renderSpacePreset(creature.presetId, startled)}
      </div>
    );
  }

  if (
    creature.artworkType === 'preset' &&
    creature.presetId &&
    EXPANSION_PRESET_IDS.has(creature.presetId)
  ) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center ${storybookClass} ${silhouetteFilter} ${className}`}
        style={{
          transform: creature.flipX ? 'scaleX(-1)' : undefined,
        }}
      >
        {renderExpansionPreset(creature.presetId, startled)}
      </div>
    );
  }

  if (creature.artworkType === 'preset' && creature.presetId?.startsWith('cir_')) {
    return (
      <div
        role="img"
        aria-label={silhouette ? 'Undiscovered circus performer silhouette' : creature.name}
        className={`w-full h-full flex items-center justify-center rounded-full border border-dashed border-amber-300/60 bg-amber-950/20 text-amber-200/80 ${silhouetteFilter} ${className}`}
      >
        <span className="text-xs font-semibold tracking-wide px-2 text-center">
          {silhouette ? '?' : '★'}
        </span>
      </div>
    );
  }

  if (creature.artworkType === 'preset' && creature.presetId?.startsWith('rc_')) {
    return (
      <div
        role="img"
        aria-label={silhouette ? 'Undiscovered Red Carpet star silhouette' : creature.name}
        className={`w-full h-full flex items-center justify-center rounded-full border border-dashed border-amber-300/70 bg-red-950/25 text-amber-200/90 ${silhouetteFilter} ${className}`}
      >
        <span className="text-xs font-semibold tracking-wide px-2 text-center">
          {silhouette ? '?' : '★'}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center ${storybookClass} ${silhouetteFilter} ${className}`}
      style={{
        transform: creature.flipX ? 'scaleX(-1)' : undefined,
      }}
    >
      {creature.artworkType === 'custom-builder' && creature.customDesign
        ? renderCustomCreature(creature.customDesign, startled)
        : renderPresetById(creature.presetId || 'meerkat', startled)}
    </div>
  );
});
