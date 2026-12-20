import React from 'react';
import { CheekBlush, INK, INK_SOFT, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export const STABLE_PRESET_IDS = new Set([
  'stable_chestnut_horse',
  'stable_dapple_grey',
  'stable_shetland_pony',
  'stable_golden_palomino',
  'stable_paint_pinto',
  'stable_clydesdale',
  'stable_chestnut_foal',
  'stable_welsh_pony',
  'stable_black_friesian',
  'stable_appaloosa',
  'stable_miniature_horse',
  'stable_haflinger',
  'stable_warmblood',
  'stable_fjord_horse',
  'stable_riding_donkey',
  'stable_barn_cat',
  'stable_corgi_pup',
  'stable_sunrise_rooster',
  'stable_jack_russell',
  'stable_golden_retriever',
  'stable_pygmy_goat',
  'stable_barn_swallow',
  'stable_loft_barn_owl',
  'stable_border_collie',
  'stable_lop_bunny',
  'stable_hayloft_mouse',
  'stable_paddock_duckling',
  'stable_pasture_lamb',
  'stable_woodland_robin',
  'stable_spotted_fawn',
  'stable_grand_prix_champion',
  'stable_starlight_pegasus',
]);

export function renderStablePreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    // 1. Chestnut Thoroughbred
    case 'stable_chestnut_horse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Swishing tail with layered hair locks */}
          <path d="M24 62 Q10 70 12 90 Q18 94 22 84 Q26 70 30 64 Z" fill="#451A03" {...inkProps(1.35)} />
          <path d="M18 68 Q12 80 16 94 Q20 92 24 82" stroke="#7C2D12" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {/* Far Legs */}
          <path d="M38 72 L36 98 L42 98 L44 72 Z" fill="#7C2D12" {...inkProps(1.4)} />
          <path d="M72 72 L71 98 L77 98 L78 72 Z" fill="#7C2D12" {...inkProps(1.4)} />
          {/* Body with soft athletic belly line */}
          <path d="M26 66 C24 50, 46 44, 70 48 C86 52, 90 66, 84 78 C76 86, 30 84, 26 66 Z" fill="#9A3412" {...inkProps()} />
          <SketchHatch x={46} y={62} count={3} dx={4.5} dy={1} len={3.5} opacity={0.3} color="#451A03" />
          {/* Near Legs with White Socks & Hooves */}
          <path d="M33 70 L31 99 L38 99 L41 72 Z" fill="#9A3412" {...inkProps(1.45)} />
          <path d="M63 71 L62 99 L69 99 L70 72 Z" fill="#9A3412" {...inkProps(1.45)} />
          {/* White sock */}
          <path d="M31 90 L38 90 L38 97 L31 97 Z" fill="#FFFBEB" opacity={0.95} />
          {/* Dark hooves */}
          <path d="M31 97 L38 97 L38 100 L31 100 Z M62 97 L69 97 L69 100 L62 100 Z" fill="#292524" />
          {/* Arched Neck & Flowing Mane */}
          <path d="M66 50 Q68 30 78 26 L92 36 Q86 54 80 66 Z" fill="#9A3412" {...inkProps()} />
          <path d="M65 48 C58 36, 68 24, 76 26 C78 34, 75 48, 71 58 Z" fill="#451A03" {...inkProps(1.3)} />
          <path d="M68 36 Q60 46 64 54" stroke="#7C2D12" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Ears with inner pinkish tint */}
          <path d="M78 24 Q74 13 81 16 Q84 20 83 26 Z" fill="#9A3412" {...inkProps(1.3)} />
          <path d="M78 21 Q76 16 80 18" stroke="#FDBA74" strokeWidth="1.2" fill="none" />
          <path d="M87 25 Q91 14 95 19 Q93 24 90 28 Z" fill="#9A3412" {...inkProps(1.3)} />
          {/* Forelock fringe */}
          <path d="M82 24 Q86 32 88 28 Q85 24 82 24 Z" fill="#451A03" />
          {/* Storybook Head with White Blaze */}
          <path d="M75 30 C77 22, 96 23, 100 33 C103 40, 99 48, 89 48 C80 48, 74 40, 75 30 Z" fill="#9A3412" {...inkProps()} />
          <path d="M84 26 Q88 35 88 45 Q85 46 84 36 Z" fill="#FFFBEB" />
          {/* Velvet Muzzle & Smiling Nostril */}
          <ellipse cx="94" cy="43" rx="5.5" ry="4" fill="#7C2D12" {...inkProps(1.1)} />
          <path d="M93 45 Q96 46 98 44" stroke="#292524" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="95" cy="42" r="1.3" fill="#1C1917" />
          <CheekBlush x1={84} y1={40} r={2.5} />
          <Eyes x1={86} y1={32} startled={startled} radius={2.4} />
        </svg>
      );

    // 2. Dapple Grey Mare
    case 'stable_dapple_grey':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing silver-charcoal tail */}
          <path d="M26 62 Q12 70 14 90 Q20 94 24 84 Q26 72 32 64 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M18 70 Q14 82 18 92" stroke="#94A3B8" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          {/* Legs */}
          <path d="M38 72 L37 98 L43 98 L45 72 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M71 72 L70 98 L76 98 L77 72 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M33 70 L31 99 L38 99 L41 72 Z" fill="#E2E8F0" {...inkProps(1.45)} />
          <path d="M63 71 L62 99 L69 99 L70 72 Z" fill="#E2E8F0" {...inkProps(1.45)} />
          <path d="M31 97 L38 97 L38 100 L31 100 Z M62 97 L69 97 L69 100 L62 100 Z" fill="#334155" />
          {/* Silvery Dapple Body */}
          <path d="M26 66 C24 50, 46 44, 70 48 C86 52, 90 66, 84 78 C76 86, 30 84, 26 66 Z" fill="#F1F5F9" {...inkProps()} />
          {/* Delicate Storybook Dapple Rings */}
          <g fill="none" stroke="#94A3B8" strokeWidth="1.6" opacity={0.65}>
            <circle cx="42" cy="60" r="3.2" />
            <circle cx="52" cy="56" r="3.5" />
            <circle cx="62" cy="60" r="3.2" />
            <circle cx="46" cy="70" r="3.6" />
            <circle cx="56" cy="70" r="3.4" />
            <circle cx="66" cy="68" r="3.2" />
          </g>
          {/* Neck & Mane */}
          <path d="M66 50 Q68 30 78 26 L92 36 Q86 54 80 66 Z" fill="#F1F5F9" {...inkProps()} />
          <path d="M65 48 C58 36, 68 24, 76 26 C78 34, 75 48, 71 58 Z" fill="#64748B" {...inkProps(1.3)} />
          <path d="M68 36 Q60 46 64 54" stroke="#94A3B8" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <path d="M78 24 Q74 13 81 16 Q84 20 83 26 Z" fill="#E2E8F0" {...inkProps(1.3)} />
          <path d="M87 25 Q91 14 95 19 Q93 24 90 28 Z" fill="#E2E8F0" {...inkProps(1.3)} />
          {/* Forelock */}
          <path d="M82 24 Q86 32 88 28 Q85 24 82 24 Z" fill="#64748B" />
          {/* Head & Soft Velvet Slate Muzzle */}
          <path d="M75 30 C77 22, 96 23, 100 33 C103 40, 99 48, 89 48 C80 48, 74 40, 75 30 Z" fill="#F1F5F9" {...inkProps()} />
          <ellipse cx="94" cy="43" rx="5.5" ry="4" fill="#475569" {...inkProps(1.1)} />
          <path d="M93 45 Q96 46 98 44" stroke="#0F172A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="95" cy="42" r="1.3" fill="#0F172A" />
          <CheekBlush x1={84} y1={40} r={2.5} />
          <Eyes x1={86} y1={32} startled={startled} radius={2.4} />
        </svg>
      );

    // 3. Shetland Pony
    case 'stable_shetland_pony':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Thick fluffy tail */}
          <path d="M26 66 Q8 74 10 94 Q22 98 24 86 Q26 76 32 68 Z" fill="#3F2212" {...inkProps(1.35)} />
          {/* Short stout legs */}
          <path d="M38 76 L36 94 L42 94 L44 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M66 76 L65 94 L71 94 L72 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M34 74 L32 95 L39 95 L41 76 Z" fill="#92400E" {...inkProps(1.45)} />
          <path d="M59 74 L58 95 L65 95 L66 76 Z" fill="#92400E" {...inkProps(1.45)} />
          <path d="M32 92 L39 92 L39 96 L32 96 Z M58 92 L65 92 L65 96 L58 96 Z" fill="#1C1917" />
          {/* Chubby round storybook body */}
          <path d="M26 68 C24 54, 42 48, 62 52 C76 55, 80 68, 74 78 C66 86, 30 84, 26 68 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="48" cy="72" rx="14" ry="7" fill="#B45309" opacity={0.6} />
          {/* Thick fluffy mane & cozy neck */}
          <path d="M58 54 Q60 36 68 32 L80 40 Q76 56 70 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M56 50 C50 36, 60 24, 68 26 C72 36, 68 50, 64 58 Z" fill="#3F2212" {...inkProps(1.35)} />
          {/* Cute rounded pony ears */}
          <path d="M67 30 Q64 20 70 23 Q72 27 71 32 Z" fill="#92400E" {...inkProps(1.2)} />
          <path d="M75 31 Q78 21 83 25 Q81 29 79 33 Z" fill="#92400E" {...inkProps(1.2)} />
          {/* Fluffy storybook forelock bangs covering the brow */}
          <path d="M70 28 Q75 38 78 35 Q75 29 73 28 Z" fill="#3F2212" />
          <path d="M74 29 Q79 37 82 33 Q78 28 76 28 Z" fill="#3F2212" />
          {/* Sweet rounded pony head & muzzle */}
          <path d="M66 34 C68 26, 84 28, 87 37 C90 44, 86 50, 78 50 C70 50, 65 42, 66 34 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="83" cy="45" rx="5.2" ry="4" fill="#78350F" {...inkProps(1.1)} />
          <path d="M82 46 Q85 47 87 45" stroke="#1C1917" strokeWidth="1.3" fill="none" strokeLinecap="round" />
          <circle cx="85" cy="44" r="1.2" fill="#1C1917" />
          <CheekBlush x1={74} y1={42} r={2.8} />
          <Eyes x1={75} y1={36} startled={startled} radius={2.5} />
        </svg>
      );

    // 4. Golden Palomino
    case 'stable_golden_palomino':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing ivory flaxen tail */}
          <path d="M26 62 Q10 70 14 92 Q22 94 24 82 Q26 70 32 62 Z" fill="#FFFBEB" {...inkProps(1.35)} />
          <path d="M18 70 Q14 82 18 92" stroke="#FEF3C7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Legs */}
          <path d="M38 74 L37 98 L43 98 L45 74 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M72 74 L71 98 L77 98 L78 74 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M34 72 L32 99 L39 99 L42 74 Z" fill="#F59E0B" {...inkProps(1.45)} />
          <path d="M64 73 L63 99 L70 99 L71 74 Z" fill="#F59E0B" {...inkProps(1.45)} />
          <path d="M32 96 L39 96 L39 100 L32 100 Z M63 96 L70 96 L70 100 L63 100 Z" fill="#451A03" />
          {/* Rich Golden Coat */}
          <path d="M28 66 C26 50, 48 46, 70 50 C86 53, 90 66, 84 78 C76 86, 32 84, 28 66 Z" fill="#FBBF24" {...inkProps()} />
          <SketchHatch x={48} y={64} count={3} dx={4} dy={1} len={3.5} opacity={0.3} color="#B45309" />
          {/* Neck & Cascading Flaxen Mane */}
          <path d="M66 52 Q68 32 78 28 L92 38 Q86 54 80 66 Z" fill="#FBBF24" {...inkProps()} />
          <path d="M66 50 Q58 38 70 24 Q76 34 74 54 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <path d="M68 36 Q60 48 64 58" stroke="#FEF3C7" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Ears with pinkish tint */}
          <path d="M78 26 Q74 15 82 18 Q84 22 83 28 Z" fill="#FBBF24" {...inkProps(1.3)} />
          <path d="M87 27 Q91 16 95 21 Q93 26 90 30 Z" fill="#FBBF24" {...inkProps(1.3)} />
          {/* Forelock */}
          <path d="M82 25 Q87 33 89 29 Q86 25 83 25 Z" fill="#FFFBEB" />
          {/* Head & Muzzle with White Star */}
          <path d="M75 32 C77 24, 96 25, 100 35 C103 42, 99 50, 89 50 C80 50, 74 42, 75 32 Z" fill="#FDE68A" {...inkProps()} />
          {/* White star */}
          <circle cx="83" cy="30" r="1.8" fill="#FFFBEB" />
          <ellipse cx="94" cy="45" rx="5.5" ry="4" fill="#F59E0B" {...inkProps(1.1)} />
          <path d="M93 47 Q96 48 98 46" stroke="#451A03" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="96" cy="44" r="1.3" fill="#1C1917" />
          <CheekBlush x1={84} y1={42} r={2.5} />
          <Eyes x1={86} y1={34} startled={startled} radius={2.4} />
        </svg>
      );

    // 5. Pinto / Paint Horse
    case 'stable_paint_pinto':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Two-tone swishing tail */}
          <path d="M26 62 Q10 70 14 92 Q22 94 24 82 Q26 70 32 62 Z" fill="#78350F" {...inkProps(1.35)} />
          <path d="M18 76 Q22 92 24 86" stroke="#FFFBEB" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* Legs */}
          <path d="M38 74 L37 98 L43 98 L45 74 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M72 74 L71 98 L77 98 L78 74 Z" fill="#FFFBEB" {...inkProps(1.4)} />
          <path d="M34 72 L32 99 L39 99 L42 74 Z" fill="#FFFBEB" {...inkProps(1.45)} />
          <path d="M64 73 L63 99 L70 99 L71 74 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M32 96 L39 96 L39 100 L32 100 Z M63 96 L70 96 L70 100 L63 100 Z" fill="#292524" />
          {/* Pinto Painted Patchwork Body */}
          <path d="M28 66 C26 50, 48 46, 70 50 C86 53, 90 66, 84 78 C76 86, 32 84, 28 66 Z" fill="#FFFBEB" {...inkProps()} />
          {/* Bold chocolate patches */}
          <path d="M30 64 C28 52, 44 48, 52 56 C54 66, 46 76, 36 78 C30 76, 29 70, 30 64 Z" fill="#78350F" />
          <path d="M64 54 C74 50, 84 56, 82 66 C78 74, 68 76, 62 68 C60 60, 62 56, 64 54 Z" fill="#78350F" />
          {/* Neck & Mane */}
          <path d="M66 52 Q68 32 78 28 L92 38 Q86 54 80 66 Z" fill="#FFFBEB" {...inkProps()} />
          <path d="M66 48 Q60 38 72 26 Q76 36 74 54 Z" fill="#78350F" {...inkProps(1.3)} />
          <path d="M68 36 Q62 46 66 52" stroke="#FFFBEB" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <path d="M78 26 Q74 15 82 18 Q84 22 83 28 Z" fill="#78350F" {...inkProps(1.3)} />
          <path d="M87 27 Q91 16 95 21 Q93 26 90 30 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          {/* Head & Muzzle */}
          <path d="M75 32 C77 24, 96 25, 100 35 C103 42, 99 50, 89 50 C80 50, 74 42, 75 32 Z" fill="#FFFBEB" {...inkProps()} />
          <path d="M75 34 C76 26, 86 26, 88 34 C86 42, 78 44, 75 34 Z" fill="#78350F" />
          <ellipse cx="94" cy="45" rx="5.5" ry="4" fill="#FDBA74" {...inkProps(1.1)} />
          <path d="M93 47 Q96 48 98 46" stroke="#292524" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="96" cy="44" r="1.3" fill="#1C1917" />
          <CheekBlush x1={84} y1={42} r={2.5} />
          <Eyes x1={86} y1={34} startled={startled} radius={2.4} />
        </svg>
      );

    // 6. Clydesdale Gentle Giant (Feathered Hooves)
    case 'stable_clydesdale':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail */}
          <path d="M24 64 Q10 74 12 94 Q22 96 24 84 Z" fill="#1C1917" {...inkProps(1.4)} />
          {/* Broad legs with thick feathered hooves */}
          <path d="M38 76 L36 96 Q32 102 44 102 L46 76 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M72 76 L70 96 Q66 102 78 102 L80 76 Z" fill="#78350F" {...inkProps(1.45)} />
          {/* Near thick legs with fluffy white feathering */}
          <path d="M32 74 L30 94 Q24 102 42 102 L42 74 Z" fill="#92400E" {...inkProps(1.5)} />
          <path d="M62 74 L60 94 Q54 102 72 102 L72 74 Z" fill="#92400E" {...inkProps(1.5)} />
          {/* Silky feather tufts cascading over hooves */}
          <path d="M26 94 Q24 102 34 102 Q38 98 34 94 Z M56 94 Q54 102 64 102 Q68 98 64 94 Z" fill="#FFFDF9" {...inkProps(1.2)} />
          <path d="M34 100 L42 100 L42 103 L34 103 Z M64 100 L72 100 L72 103 L64 103 Z" fill="#292524" />
          {/* Muscular draft horse body */}
          <path d="M26 66 C24 48, 50 44, 74 48 C90 52, 94 66, 88 80 C78 90, 30 86, 26 66 Z" fill="#92400E" {...inkProps()} />
          <SketchHatch x={48} y={62} count={4} dx={5} dy={1.5} len={4} opacity={0.3} color="#451A03" />
          {/* Arched Crest & Thick Dark Mane */}
          <path d="M66 52 Q68 28 80 24 L96 36 Q88 56 80 68 Z" fill="#92400E" {...inkProps()} />
          <path d="M66 48 Q58 36 72 20 Q78 32 76 52 Z" fill="#1C1917" {...inkProps(1.35)} />
          {/* Ears */}
          <path d="M80 22 Q76 11 84 14 Q86 18 85 24 Z" fill="#92400E" {...inkProps(1.3)} />
          <path d="M89 23 Q93 12 97 17 Q95 22 92 26 Z" fill="#92400E" {...inkProps(1.3)} />
          {/* Head & Broad White Blaze */}
          <path d="M77 28 C79 20, 100 21, 104 31 C107 39, 102 48, 92 48 C82 48, 76 39, 77 28 Z" fill="#92400E" {...inkProps()} />
          <path d="M86 24 Q91 34 92 46 Q88 47 87 35 Z" fill="#FFFDF9" />
          <ellipse cx="96" cy="43" rx="6" ry="4.5" fill="#451A03" {...inkProps(1.1)} />
          <path d="M95 45 Q98 46 100 44" stroke="#0C0A09" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="98" cy="42" r="1.4" fill="#0C0A09" />
          <CheekBlush x1={86} y1={39} r={2.8} />
          <Eyes x1={88} y1={30} startled={startled} radius={2.5} />
        </svg>
      );

    // 7. Playful Chestnut Foal
    case 'stable_chestnut_foal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Little bushy baby tail sticking up */}
          <path d="M30 68 Q16 66 18 80 Q24 82 28 74 Z" fill="#7C2D12" {...inkProps(1.3)} />
          {/* Extra long spindly foal legs */}
          <path d="M40 76 L38 104 L43 104 L46 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M66 76 L65 104 L70 104 L72 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M36 74 L34 105 L40 105 L43 74 Z" fill="#C2410C" {...inkProps(1.4)} />
          <path d="M60 74 L59 105 L65 105 L68 74 Z" fill="#C2410C" {...inkProps(1.4)} />
          <path d="M34 101 L40 101 L40 105 L34 105 Z M59 101 L65 101 L65 105 L59 105 Z" fill="#292524" />
          {/* Slender youthful body */}
          <path d="M32 70 C30 58, 48 54, 66 58 C78 61, 80 72, 74 80 C66 86, 36 84, 32 70 Z" fill="#C2410C" {...inkProps()} />
          {/* Upright fuzzy baby mane */}
          <path d="M60 60 Q64 42 72 36 L84 44 Q78 58 72 68 Z" fill="#C2410C" {...inkProps()} />
          <path d="M60 52 L56 50 M62 44 L58 42 M65 38 L62 35" stroke="#7C2D12" strokeWidth="2.4" strokeLinecap="round" />
          {/* Big alert baby ears */}
          <path d="M70 34 Q66 20 74 23 Q76 28 75 34 Z" fill="#C2410C" {...inkProps(1.3)} />
          <path d="M79 35 Q84 21 89 26 Q87 31 84 36 Z" fill="#C2410C" {...inkProps(1.3)} />
          {/* Baby head with wide innocent eyes */}
          <path d="M68 38 C70 28, 88 30, 91 40 C94 47, 88 53, 80 53 C72 53, 67 46, 68 38 Z" fill="#EA580C" {...inkProps()} />
          <ellipse cx="86" cy="48" rx="5" ry="3.8" fill="#FDBA74" {...inkProps(1.1)} />
          <path d="M85 49 Q87 50 89 48" stroke="#7C2D12" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="88" cy="47" r="1.2" fill="#1C1917" />
          <CheekBlush x1={78} y1={45} r={3.0} />
          <Eyes x1={78} y1={38} startled={startled} radius={2.8} />
        </svg>
      );

    // 8. Welsh Mountain Pony
    case 'stable_welsh_pony':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing silver-white tail */}
          <path d="M26 64 Q12 72 16 92 Q22 94 24 84 Q26 72 32 64 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          {/* Sturdy legs */}
          <path d="M38 74 L37 98 L43 98 L45 74 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M70 74 L69 98 L75 98 L76 74 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M34 72 L32 99 L39 99 L42 74 Z" fill="#CBD5E1" {...inkProps(1.45)} />
          <path d="M62 73 L61 99 L68 99 L69 74 Z" fill="#CBD5E1" {...inkProps(1.45)} />
          <path d="M32 96 L39 96 L39 100 L32 100 Z M61 96 L68 96 L68 100 L61 100 Z" fill="#334155" />
          {/* Compact pony body */}
          <path d="M26 66 C24 52, 46 46, 68 50 C82 54, 86 66, 80 78 C72 86, 30 84, 26 66 Z" fill="#E2E8F0" {...inkProps()} />
          {/* Dainty arched neck & silver mane */}
          <path d="M64 52 Q66 32 74 28 L86 38 Q82 54 76 66 Z" fill="#E2E8F0" {...inkProps()} />
          <path d="M64 48 C58 38, 66 26, 72 26 C76 34, 73 48, 69 56 Z" fill="#F8FAFC" {...inkProps(1.3)} />
          {/* Small pricked ears */}
          <path d="M74 26 Q71 16 77 19 Q79 23 78 28 Z" fill="#CBD5E1" {...inkProps(1.2)} />
          <path d="M82 27 Q86 17 90 22 Q88 26 85 30 Z" fill="#CBD5E1" {...inkProps(1.2)} />
          {/* Dished storybook head & fine muzzle */}
          <path d="M72 32 C74 24, 90 25, 93 34 C96 41, 91 47, 83 47 C75 47, 71 40, 72 32 Z" fill="#E2E8F0" {...inkProps()} />
          <ellipse cx="88" cy="42" rx="4.8" ry="3.6" fill="#94A3B8" {...inkProps(1.1)} />
          <circle cx="90" cy="41" r="1.2" fill="#1E293B" />
          <CheekBlush x1={79} y1={39} r={2.5} />
          <Eyes x1={80} y1={33} startled={startled} radius={2.4} />
        </svg>
      );

    // 9. Black Friesian Stallion
    case 'stable_black_friesian':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Cascading dramatic wavy tail */}
          <path d="M26 62 Q10 70 8 96 Q16 100 20 88 Q24 74 30 64 Z" fill="#0F172A" {...inkProps(1.4)} />
          <path d="M14 74 Q8 88 12 98 Q18 94 20 86" stroke="#334155" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Legs with luxuriant feathering over hooves */}
          <path d="M38 74 L36 96 Q32 102 42 102 L44 74 Z" fill="#1E293B" {...inkProps(1.45)} />
          <path d="M72 74 L70 96 Q66 102 76 102 L78 74 Z" fill="#1E293B" {...inkProps(1.45)} />
          <path d="M33 72 L31 94 Q25 102 40 102 L41 72 Z" fill="#0F172A" {...inkProps(1.5)} />
          <path d="M63 73 L61 94 Q55 102 70 102 L71 73 Z" fill="#0F172A" {...inkProps(1.5)} />
          {/* Fetlock feather curls */}
          <path d="M26 94 Q24 101 32 102 Q35 98 32 94 Z M56 94 Q54 101 62 102 Q65 98 62 94 Z" fill="#1E293B" />
          <path d="M32 99 L39 99 L39 102 L32 102 Z M62 99 L69 99 L69 102 L62 102 Z" fill="#020617" />
          {/* Powerful jet-black body with blue-slate sheen */}
          <path d="M26 66 C24 48, 48 44, 72 48 C88 52, 92 66, 86 80 C76 88, 30 86, 26 66 Z" fill="#0F172A" {...inkProps()} />
          <SketchHatch x={48} y={62} count={3} dx={5} dy={1.5} len={4} opacity={0.4} color="#334155" />
          {/* Proud arched high crest & flowing wavy raven mane */}
          <path d="M66 50 Q66 26 78 22 L94 34 Q86 54 78 66 Z" fill="#0F172A" {...inkProps()} />
          <path d="M65 48 C56 34, 68 18, 76 20 C82 32, 74 54, 70 64 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M68 34 Q58 48 64 62" stroke="#475569" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M72 38 Q64 52 70 66" stroke="#475569" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          {/* Alert curved ears */}
          <path d="M78 22 Q75 11 82 14 Q84 18 83 24 Z" fill="#0F172A" {...inkProps(1.3)} />
          <path d="M87 23 Q91 12 95 17 Q93 22 90 26 Z" fill="#0F172A" {...inkProps(1.3)} />
          {/* Noble Head & Muzzle */}
          <path d="M75 28 C77 20, 98 21, 102 31 C105 39, 100 48, 90 48 C80 48, 74 39, 75 28 Z" fill="#0F172A" {...inkProps()} />
          <ellipse cx="94" cy="43" rx="5.5" ry="4" fill="#1E293B" {...inkProps(1.1)} />
          <path d="M93 45 Q96 46 98 44" stroke="#475569" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="95" cy="42" r="1.3" fill="#020617" />
          <CheekBlush x1={84} y1={39} r={2.5} color="#F43F5E" />
          <Eyes x1={86} y1={30} color="#FFFFFF" startled={startled} radius={2.4} />
        </svg>
      );

    // 10. Spotted Appaloosa
    case 'stable_appaloosa':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail */}
          <path d="M26 62 Q10 70 14 92 Q22 94 24 82 Q26 70 32 62 Z" fill="#78350F" {...inkProps(1.35)} />
          {/* Legs with Striped Hooves */}
          <path d="M38 74 L37 98 L43 98 L45 74 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M72 74 L71 98 L77 98 L78 74 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M34 72 L32 99 L39 99 L42 74 Z" fill="#92400E" {...inkProps(1.45)} />
          <path d="M64 73 L63 99 L70 99 L71 74 Z" fill="#92400E" {...inkProps(1.45)} />
          <path d="M32 96 L39 96 L39 100 L32 100 Z M63 96 L70 96 L70 100 L63 100 Z" fill="#292524" />
          {/* Body with Iconic White Spotted Blanket over Rump */}
          <path d="M28 66 C26 50, 48 46, 70 50 C86 53, 90 66, 84 78 C76 86, 32 84, 28 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M28 66 C26 52, 42 48, 54 54 C56 68, 48 78, 36 80 C30 78, 28 72, 28 66 Z" fill="#FFFBEB" />
          {/* Leopard Spots across Rump */}
          <g fill="#78350F">
            <circle cx="34" cy="62" r="2.2" />
            <circle cx="42" cy="58" r="2.6" />
            <circle cx="48" cy="65" r="2.4" />
            <circle cx="36" cy="72" r="2.8" />
            <circle cx="44" cy="74" r="2.2" />
          </g>
          {/* Neck & Mane */}
          <path d="M66 52 Q68 32 78 28 L92 38 Q86 54 80 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M66 48 Q60 38 72 26 Q76 36 74 54 Z" fill="#451A03" {...inkProps(1.3)} />
          {/* Ears */}
          <path d="M78 26 Q74 15 82 18 Q84 22 83 28 Z" fill="#92400E" {...inkProps(1.3)} />
          <path d="M87 27 Q91 16 95 21 Q93 26 90 30 Z" fill="#92400E" {...inkProps(1.3)} />
          {/* Head & Mottled Pink-and-Grey Muzzle */}
          <path d="M75 32 C77 24, 96 25, 100 35 C103 42, 99 50, 89 50 C80 50, 74 42, 75 32 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="94" cy="45" rx="5.5" ry="4" fill="#FDBA74" {...inkProps(1.1)} />
          <circle cx="92" cy="44" r="1.1" fill="#78350F" opacity={0.6} />
          <circle cx="95" cy="46" r="1.1" fill="#78350F" opacity={0.6} />
          <circle cx="96" cy="44" r="1.3" fill="#1C1917" />
          <CheekBlush x1={84} y1={42} r={2.5} />
          <Eyes x1={86} y1={34} startled={startled} radius={2.4} />
        </svg>
      );

    // 11. Miniature Horse
    case 'stable_miniature_horse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy tail */}
          <path d="M28 68 Q14 74 16 92 Q24 94 26 84 Q28 76 34 70 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Tiny legs */}
          <path d="M40 76 L39 94 L43 94 L45 76 Z" fill="#92400E" {...inkProps(1.35)} />
          <path d="M64 76 L63 94 L67 94 L69 76 Z" fill="#92400E" {...inkProps(1.35)} />
          <path d="M36 74 L34 95 L39 95 L42 75 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M59 74 L58 95 L63 95 L65 75 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M34 92 L39 92 L39 96 L34 96 Z M58 92 L63 92 L63 96 L58 96 Z" fill="#1C1917" />
          {/* Petite round body */}
          <path d="M28 68 C26 56, 42 50, 60 54 C72 57, 76 68, 70 78 C62 84, 32 82, 28 68 Z" fill="#B45309" {...inkProps()} />
          {/* Cute neck & mane */}
          <path d="M56 54 Q58 38 66 34 L76 42 Q72 56 68 64 Z" fill="#B45309" {...inkProps()} />
          <path d="M56 50 C50 38, 58 26, 66 28 C70 36, 66 48, 62 56 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Miniature ears */}
          <path d="M65 32 Q62 22 67 25 Q69 29 68 33 Z" fill="#B45309" {...inkProps(1.2)} />
          <path d="M72 33 Q75 23 80 27 Q78 31 76 35 Z" fill="#B45309" {...inkProps(1.2)} />
          {/* Button head with big loving eyes */}
          <path d="M64 36 C66 28, 80 30, 83 38 C86 44, 82 50, 75 50 C68 50, 64 42, 64 36 Z" fill="#D97706" {...inkProps()} />
          <ellipse cx="80" cy="45" rx="4.5" ry="3.5" fill="#FDBA74" {...inkProps(1.1)} />
          <circle cx="82" cy="44" r="1.1" fill="#1C1917" />
          <CheekBlush x1={72} y1={42} r={2.6} />
          <Eyes x1={73} y1={36} startled={startled} radius={2.4} />
        </svg>
      );

    // 12. Golden Haflinger
    case 'stable_haflinger':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Thick flaxen tail */}
          <path d="M26 62 Q10 70 14 92 Q22 94 24 82 Q26 70 32 62 Z" fill="#FFFBEB" {...inkProps(1.35)} />
          <path d="M18 72 Q14 84 18 92" stroke="#FEF3C7" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Sturdy mountain legs */}
          <path d="M38 74 L37 98 L43 98 L45 74 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M70 74 L69 98 L75 98 L76 74 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M34 72 L32 99 L39 99 L42 74 Z" fill="#D97706" {...inkProps(1.45)} />
          <path d="M62 73 L61 99 L68 99 L69 74 Z" fill="#D97706" {...inkProps(1.45)} />
          <path d="M32 96 L39 96 L39 100 L32 100 Z M61 96 L68 96 L68 100 L61 100 Z" fill="#3F2212" />
          {/* Deep Golden Chestnut Body */}
          <path d="M26 66 C24 50, 46 44, 68 48 C84 52, 88 66, 82 78 C74 86, 30 84, 26 66 Z" fill="#D97706" {...inkProps()} />
          <SketchHatch x={46} y={62} count={3} dx={4.5} dy={1} len={3.5} opacity={0.3} color="#78350F" />
          {/* Neck & Windswept Snowy Flaxen Mane */}
          <path d="M64 50 Q66 30 76 26 L90 36 Q84 54 78 66 Z" fill="#D97706" {...inkProps()} />
          <path d="M64 48 C56 36, 66 22, 74 24 C78 34, 75 48, 71 58 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <path d="M67 34 Q59 46 64 56" stroke="#FEF3C7" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <path d="M76 24 Q72 13 80 16 Q82 20 81 26 Z" fill="#D97706" {...inkProps(1.3)} />
          <path d="M85 25 Q89 14 93 19 Q91 24 88 28 Z" fill="#D97706" {...inkProps(1.3)} />
          {/* Forelock with a cute mountain flower */}
          <path d="M80 24 Q85 33 87 28 Q84 24 81 24 Z" fill="#FFFBEB" />
          <circle cx="81" cy="23" r="1.8" fill="#FACC15" />
          {/* Head & Muzzle */}
          <path d="M74 30 C76 22, 94 23, 98 33 C101 40, 97 48, 87 48 C78 48, 73 40, 74 30 Z" fill="#D97706" {...inkProps()} />
          <ellipse cx="92" cy="43" rx="5.2" ry="3.8" fill="#FDBA74" {...inkProps(1.1)} />
          <circle cx="94" cy="42" r="1.3" fill="#1C1917" />
          <CheekBlush x1={83} y1={40} r={2.5} />
          <Eyes x1={84} y1={32} startled={startled} radius={2.4} />
        </svg>
      );

    // 13. Dutch Warmblood (Olympic Dressage & Jumper)
    case 'stable_warmblood':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* High set, sculpted tail */}
          <path d="M24 60 Q10 68 12 88 Q18 92 22 82 Q26 68 30 62 Z" fill="#1C1917" {...inkProps(1.35)} />
          {/* Tall, perfectly sculpted legs */}
          <path d="M38 72 L36 99 L42 99 L44 72 Z" fill="#1C1917" {...inkProps(1.4)} />
          <path d="M74 72 L73 99 L79 99 L80 72 Z" fill="#1C1917" {...inkProps(1.4)} />
          <path d="M33 70 L31 100 L38 100 L41 72 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M65 71 L64 100 L71 100 L72 72 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M31 92 L38 92 L38 98 L31 98 Z" fill="#FFFBEB" />
          <path d="M31 98 L38 98 L38 101 L31 101 Z M64 98 L71 98 L71 101 L64 101 Z" fill="#1C1917" />
          {/* Regal Dark Bay Body */}
          <path d="M26 64 C24 48, 48 42, 72 46 C88 50, 92 64, 86 76 C78 84, 30 82, 26 64 Z" fill="#78350F" {...inkProps()} />
          <SketchHatch x={48} y={60} count={3} dx={5} dy={1.5} len={4} opacity={0.3} color="#1C1917" />
          {/* Arched Neck with Tidy Button Braids */}
          <path d="M68 48 Q70 28 80 24 L94 34 Q88 52 82 64 Z" fill="#78350F" {...inkProps()} />
          <g fill="#1C1917">
            <circle cx="70" cy="46" r="2.2" />
            <circle cx="72" cy="40" r="2.2" />
            <circle cx="75" cy="34" r="2.2" />
            <circle cx="78" cy="28" r="2.2" />
          </g>
          {/* Ears */}
          <path d="M80 22 Q76 11 84 14 Q86 18 85 24 Z" fill="#78350F" {...inkProps(1.3)} />
          <path d="M89 23 Q93 12 97 17 Q95 22 92 26 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Refined Sport Horse Head */}
          <path d="M77 28 C79 20, 98 21, 102 31 C105 38, 101 46, 91 46 C82 46, 76 38, 77 28 Z" fill="#78350F" {...inkProps()} />
          <ellipse cx="96" cy="42" rx="5.2" ry="3.8" fill="#1C1917" {...inkProps(1.1)} />
          <circle cx="97" cy="41" r="1.3" fill="#0C0A09" />
          <CheekBlush x1={86} y1={38} r={2.5} />
          <Eyes x1={88} y1={30} startled={startled} radius={2.4} />
        </svg>
      );

    // 14. Norwegian Fjord Horse
    case 'stable_fjord_horse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Silver-and-black tail */}
          <path d="M26 62 Q12 70 14 90 Q20 94 24 84 Q26 72 32 64 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          <path d="M19 72 Q17 84 21 90" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Legs with primitive zebra striping */}
          <path d="M38 72 L37 98 L43 98 L45 72 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M70 72 L69 98 L75 98 L76 72 Z" fill="#94A3B8" {...inkProps(1.4)} />
          <path d="M33 70 L31 99 L38 99 L41 72 Z" fill="#D1D5DB" {...inkProps(1.45)} />
          <path d="M63 71 L62 99 L69 99 L70 72 Z" fill="#D1D5DB" {...inkProps(1.45)} />
          {/* Zebra stripes on legs */}
          <path d="M32 82 L37 82 M32 86 L37 86 M63 82 L68 82" stroke="#4B5563" strokeWidth="1.3" />
          <path d="M31 97 L38 97 L38 100 L31 100 Z M62 97 L69 97 L69 100 L62 100 Z" fill="#1F2937" />
          {/* Creamy Dun Body with Dark Dorsal Stripe */}
          <path d="M26 66 C24 50, 46 44, 68 48 C84 52, 88 66, 82 78 C74 86, 30 84, 26 66 Z" fill="#E5E7EB" {...inkProps()} />
          <path d="M28 54 Q50 50 72 52" stroke="#1F2937" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Iconic Cropped Upright Crest Mane (Black Center with Silver Outer) */}
          <path d="M66 50 Q68 30 78 26 L90 36 Q84 54 78 66 Z" fill="#E5E7EB" {...inkProps()} />
          <path d="M66 48 C60 38, 68 24, 76 24 C80 32, 78 46, 73 56 Z" fill="#F3F4F6" {...inkProps(1.3)} />
          <path d="M67 46 C63 36, 69 26, 74 26 C77 32, 75 44, 71 52 Z" fill="#1F2937" />
          {/* Ears */}
          <path d="M78 24 Q74 13 81 16 Q84 20 83 26 Z" fill="#D1D5DB" {...inkProps(1.3)} />
          <path d="M87 25 Q91 14 95 19 Q93 24 90 28 Z" fill="#D1D5DB" {...inkProps(1.3)} />
          {/* Head & Soft Mealy Muzzle */}
          <path d="M75 30 C77 22, 94 23, 98 33 C101 40, 97 48, 87 48 C78 48, 73 40, 74 30 Z" fill="#E5E7EB" {...inkProps()} />
          <ellipse cx="93" cy="43" rx="5.2" ry="3.8" fill="#FEF3C7" {...inkProps(1.1)} />
          <circle cx="95" cy="42" r="1.3" fill="#1F2937" />
          <CheekBlush x1={84} y1={40} r={2.5} />
          <Eyes x1={85} y1={32} startled={startled} radius={2.4} />
        </svg>
      );

    // 15. Friendly Paddock Donkey
    case 'stable_riding_donkey':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Ropey tail with black tassel brush */}
          <path d="M26 66 Q16 74 18 90" stroke="#64748B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M16 88 Q14 98 22 96 Q24 88 18 88 Z" fill="#1E293B" {...inkProps(1.2)} />
          {/* Sturdy donkey legs */}
          <path d="M36 74 L35 97 L41 97 L43 74 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M66 74 L65 97 L71 97 L72 74 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M32 72 L30 98 L37 98 L40 74 Z" fill="#64748B" {...inkProps(1.45)} />
          <path d="M59 73 L58 98 L65 98 L66 74 Z" fill="#64748B" {...inkProps(1.45)} />
          <path d="M30 95 L37 95 L37 99 L30 99 Z M58 95 L65 95 L65 99 L58 99 Z" fill="#1E293B" />
          {/* Donkey body with dorsal cross stripe */}
          <path d="M26 68 C24 54, 44 48, 64 52 C78 55, 82 68, 76 78 C68 86, 30 84, 26 68 Z" fill="#64748B" {...inkProps()} />
          <path d="M54 52 L54 62" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="50" cy="74" rx="13" ry="7" fill="#94A3B8" opacity={0.6} />
          {/* Neck & upright donkey mane */}
          <path d="M58 54 Q60 36 68 32 L80 40 Q76 56 70 66 Z" fill="#64748B" {...inkProps()} />
          <path d="M58 50 L54 48 M61 44 L57 42 M64 38 L60 36" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Famous Extra Long Velvet Donkey Ears with Fluffy White Inside */}
          <path d="M66 32 C60 12, 64 6, 70 8 C74 10, 72 24, 71 33 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M66 28 C62 14, 65 10, 68 11 C70 12, 70 20, 69 28 Z" fill="#FFFDF9" />
          <path d="M76 33 C76 13, 82 7, 88 10 C91 13, 85 25, 80 35 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M78 29 C79 16, 82 12, 85 13 C87 15, 83 23, 80 29 Z" fill="#FFFDF9" />
          {/* Head & Soft White Muzzle */}
          <path d="M66 36 C68 28, 84 30, 87 39 C90 46, 86 52, 78 52 C70 52, 65 44, 66 36 Z" fill="#64748B" {...inkProps()} />
          <ellipse cx="84" cy="46" rx="5.8" ry="4.2" fill="#FFFDF9" {...inkProps(1.15)} />
          <path d="M83 48 Q86 49 88 47" stroke="#1E293B" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <circle cx="86" cy="45" r="1.3" fill="#1E293B" />
          <CheekBlush x1={74} y1={42} r={2.8} />
          <Eyes x1={75} y1={36} startled={startled} radius={2.5} />
        </svg>
      );

    // 16. Barn Tabby Cat
    case 'stable_barn_cat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Swishing striped tail */}
          <path d="M32 78 Q14 74 16 54 Q22 52 24 66 Q26 78 36 80 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M16 62 Q20 60 22 66 M18 70 Q22 68 24 74" stroke="#78350F" strokeWidth="1.4" />
          {/* Little white paws */}
          <ellipse cx="44" cy="94" rx="6" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          <ellipse cx="66" cy="94" rx="6" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          {/* Ginger striped tabby body */}
          <path d="M34 76 C30 60, 44 52, 60 54 C76 56, 82 70, 76 84 C68 92, 38 92, 34 76 Z" fill="#D97706" {...inkProps()} />
          {/* Tabby stripes */}
          <path d="M42 64 Q50 62 56 68 M44 72 Q52 70 58 76 M64 64 Q70 66 74 72" stroke="#78350F" strokeWidth="1.8" strokeLinecap="round" />
          {/* White bib */}
          <path d="M58 54 Q68 58 66 74 Q56 76 54 66 Z" fill="#FFFDF9" />
          {/* Ears with pink inner */}
          <path d="M60 36 L62 18 L74 30 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M63 28 L64 22 L70 28 Z" fill="#FDBA74" />
          <path d="M78 36 L86 18 L88 32 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M81 28 L84 22 L86 28 Z" fill="#FDBA74" />
          {/* Round storybook cat head */}
          <circle cx="74" cy="44" r="16" fill="#D97706" {...inkProps()} />
          <ellipse cx="74" cy="51" rx="8" ry="6" fill="#FFFDF9" />
          <path d="M72 48 L76 48 L74 51 Z" fill="#FB7185" />
          <Whiskers cx={74} cy={51} len={8} />
          <CheekBlush x1={65} y1={46} x2={83} y2={46} r={2.6} />
          <Eyes x1={68} y1={40} x2={80} y2={40} startled={startled} radius={2.3} />
        </svg>
      );

    // 17. Paddock Corgi Pup
    case 'stable_corgi_pup':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Happy nubby tail */}
          <ellipse cx="28" cy="68" rx="4.5" ry="5.5" fill="#FFFDF9" {...inkProps(1.3)} />
          {/* Little stubby paws */}
          <ellipse cx="40" cy="94" rx="6" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          <ellipse cx="64" cy="94" rx="6" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          {/* Low-rider golden fawn body */}
          <path d="M28 72 C26 58, 46 52, 64 56 C78 59, 80 72, 74 84 C66 90, 32 88, 28 72 Z" fill="#D97706" {...inkProps()} />
          <path d="M48 66 Q60 58 66 74 Q56 82 48 76 Z" fill="#FFFDF9" />
          {/* Giant fox-like corgi ears */}
          <path d="M60 36 L58 14 L74 26 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M62 26 L61 18 L70 24 Z" fill="#FDBA74" />
          <path d="M78 36 L88 14 L90 30 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M81 26 L86 18 L87 25 Z" fill="#FDBA74" />
          {/* Head & Smiling Muzzle with Pink Tongue */}
          <circle cx="75" cy="44" r="16" fill="#D97706" {...inkProps()} />
          <path d="M71 34 Q75 42 75 48 Q72 44 71 34 Z" fill="#FFFDF9" />
          <ellipse cx="78" cy="49" rx="7" ry="5" fill="#FFFDF9" />
          <circle cx="81" cy="47" r="1.8" fill="#1C1917" />
          {/* Happy little open pink tongue */}
          <path d="M79 52 Q81 58 83 52 Z" fill="#FB7185" />
          <CheekBlush x1={67} y1={46} x2={83} y2={46} r={2.8} />
          <Eyes x1={69} y1={40} x2={81} y2={40} startled={startled} radius={2.4} />
        </svg>
      );

    // 18. Sunrise Stable Rooster
    case 'stable_sunrise_rooster':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing arched sickle tail feathers in emerald & amber */}
          <path d="M38 70 C16 66, 12 36, 28 26 C36 21, 42 32, 34 46 C30 52, 32 66, 42 72 Z" fill="#047857" {...inkProps(1.35)} />
          <path d="M42 68 C24 58, 22 34, 34 28 C40 25, 46 36, 38 48 Z" fill="#D97706" />
          {/* Golden spurred legs */}
          <path d="M52 86 L50 99 M50 99 L44 101 M50 99 L55 101 M64 86 L64 99 M64 99 L59 101 M64 99 L69 101" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Plump body with iridescent golden & crimson plumage */}
          <path d="M36 68 C34 50, 68 46, 76 60 C80 72, 74 86, 60 86 C46 86, 36 82, 36 68 Z" fill="#B45309" {...inkProps()} />
          <path d="M54 58 C66 56, 74 64, 72 74 C66 82, 54 80, 50 70 Z" fill="#D97706" {...inkProps(1.2)} />
          {/* Crimson jagged comb on head */}
          <path d="M72 32 L70 20 L75 25 L79 18 L83 26 L87 22 L86 34 Z" fill="#DC2626" {...inkProps(1.2)} />
          {/* Proud arched neck & head */}
          <circle cx="78" cy="38" r="10" fill="#B45309" {...inkProps()} />
          {/* Golden beak */}
          <path d="M86 36 L95 40 L86 44 Z" fill="#F59E0B" {...inkProps(1.2)} />
          {/* Crimson wattle under chin */}
          <path d="M84 44 Q86 52 82 52 Q80 48 83 44 Z" fill="#DC2626" />
          <CheekBlush x1={75} y1={42} r={2.4} />
          <Eyes x1={78} y1={36} startled={startled} radius={2.2} />
        </svg>
      );

    // 19. Stable Jack Russell Terrier
    case 'stable_jack_russell':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Alert upright tail */}
          <path d="M34 76 Q24 64 28 54 Q34 56 36 68 Z" fill="#FFFDF9" {...inkProps(1.3)} />
          {/* Paws */}
          <ellipse cx="42" cy="94" rx="5.5" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          <ellipse cx="64" cy="94" rx="5.5" ry="3.5" fill="#FFFDF9" {...inkProps(1.2)} />
          {/* Compact white body with tan saddle spot */}
          <path d="M32 72 C30 58, 48 52, 64 56 C76 59, 78 72, 72 84 C64 90, 36 88, 32 72 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="48" cy="66" r="6" fill="#B45309" />
          {/* Folded button ears (one tan, one white) */}
          <path d="M60 36 L62 22 Q68 22 68 28 L66 36 Z" fill="#B45309" {...inkProps(1.25)} />
          <path d="M78 36 L80 22 Q86 22 86 28 L84 36 Z" fill="#FFFDF9" {...inkProps(1.25)} />
          {/* Head with tan patch over right eye */}
          <circle cx="74" cy="44" r="14" fill="#FFFDF9" {...inkProps()} />
          <path d="M64 42 C64 34, 72 34, 74 42 C72 48, 66 48, 64 42 Z" fill="#B45309" />
          <ellipse cx="78" cy="48" rx="6" ry="4.5" fill="#FFFDF9" />
          <circle cx="82" cy="46" r="1.6" fill="#1C1917" />
          <CheekBlush x1={67} y1={46} x2={81} y2={46} r={2.5} />
          <Eyes x1={69} y1={40} x2={79} y2={40} startled={startled} radius={2.3} />
        </svg>
      );

    // 20. Pasture Golden Retriever
    case 'stable_golden_retriever':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Feathered wagging golden tail */}
          <path d="M28 66 Q10 68 12 88 Q20 92 24 82 Q26 72 32 66 Z" fill="#F59E0B" {...inkProps(1.35)} />
          <path d="M14 74 Q18 84 22 84" stroke="#FDE68A" strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* Paws */}
          <ellipse cx="42" cy="94" rx="6.5" ry="4" fill="#FBBF24" {...inkProps(1.25)} />
          <ellipse cx="68" cy="94" rx="6.5" ry="4" fill="#FBBF24" {...inkProps(1.25)} />
          {/* Loving golden body */}
          <path d="M28 68 C26 52, 50 46, 72 50 C86 54, 88 68, 80 80 C70 88, 32 86, 28 68 Z" fill="#FBBF24" {...inkProps()} />
          <path d="M54 60 C64 58, 70 66, 68 76 C62 82, 52 80, 48 70 Z" fill="#FDE68A" opacity={0.65} />
          {/* Floppy feathered retriever ears */}
          <path d="M60 36 C56 46, 58 60, 66 58 C70 52, 68 40, 66 36 Z" fill="#D97706" {...inkProps(1.3)} />
          <path d="M82 36 C86 46, 84 60, 76 58 C72 52, 74 40, 76 36 Z" fill="#D97706" {...inkProps(1.3)} />
          {/* Expressive warm head */}
          <circle cx="74" cy="44" r="15" fill="#FBBF24" {...inkProps()} />
          <ellipse cx="78" cy="50" rx="7.5" ry="5.5" fill="#FDE68A" />
          <circle cx="82" cy="47" r="2.2" fill="#1C1917" />
          <path d="M78 52 Q82 55 86 51" stroke="#451A03" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <CheekBlush x1={66} y1={46} x2={82} y2={46} r={2.8} />
          <Eyes x1={68} y1={39} x2={80} y2={39} startled={startled} radius={2.4} />
        </svg>
      );

    // 21. Curious Pygmy Goat
    case 'stable_pygmy_goat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Little upright tail */}
          <path d="M30 68 Q20 64 24 56 Q30 58 32 66 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Clattering goat hooves */}
          <path d="M40 76 L39 96 L44 96 L45 76 Z" fill="#78350F" {...inkProps(1.35)} />
          <path d="M64 76 L63 96 L68 96 L69 76 Z" fill="#78350F" {...inkProps(1.35)} />
          <path d="M39 94 L44 94 L44 98 L39 98 Z M63 94 L68 94 L68 98 L63 98 Z" fill="#1C1917" />
          {/* Spotted goat body */}
          <path d="M28 68 C26 54, 46 48, 64 52 C76 55, 78 68, 72 78 C64 84, 32 82, 28 68 Z" fill="#D6D3D1" {...inkProps()} />
          <circle cx="44" cy="62" r="5" fill="#78350F" />
          <circle cx="58" cy="68" r="6" fill="#78350F" />
          {/* Curved storybook horns */}
          <path d="M64 30 Q60 16 54 18 Q58 24 62 32 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <path d="M72 30 Q72 16 66 18 Q68 24 70 32 Z" fill="#F59E0B" {...inkProps(1.2)} />
          {/* Floppy ears */}
          <path d="M58 36 Q50 42 54 48 Q60 44 62 38 Z" fill="#D6D3D1" {...inkProps(1.2)} />
          <path d="M78 36 Q86 42 82 48 Q76 44 74 38 Z" fill="#D6D3D1" {...inkProps(1.2)} />
          {/* Head & Chin Goatee Beard */}
          <circle cx="70" cy="40" r="12" fill="#D6D3D1" {...inkProps()} />
          <path d="M74 48 Q78 56 74 58 Q72 54 72 48 Z" fill="#FFFDF9" />
          <circle cx="78" cy="42" r="1.4" fill="#1C1917" />
          <CheekBlush x1={64} y1={42} r={2.5} />
          <Eyes x1={66} y1={36} startled={startled} radius={2.2} />
        </svg>
      );

    // 22. Rafter Barn Swallow
    case 'stable_barn_swallow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Classic long scissor-forked swallow tail */}
          <path d="M38 74 L18 98 L28 82 L22 102 L44 80 Z" fill="#1E3A8A" {...inkProps(1.35)} />
          {/* Swept aerodynamic wings */}
          <path d="M50 56 C32 44, 22 24, 28 14 C40 24, 48 42, 54 52 Z" fill="#1E3A8A" {...inkProps(1.3)} />
          <path d="M68 56 C86 44, 96 24, 90 14 C78 24, 70 42, 64 52 Z" fill="#1E3A8A" {...inkProps(1.3)} />
          {/* Plump swallow body */}
          <ellipse cx="59" cy="58" rx="14" ry="18" fill="#1E3A8A" {...inkProps()} />
          {/* Creamy peach belly & rusty chestnut throat */}
          <ellipse cx="59" cy="62" rx="9" ry="12" fill="#FFEDD5" />
          <path d="M53 44 C53 38, 65 38, 65 44 C65 48, 53 48, 53 44 Z" fill="#9A3412" />
          {/* Beak & eyes */}
          <path d="M57 36 L61 36 L59 32 Z" fill="#1E293B" />
          <CheekBlush x1={53} y1={42} x2={65} y2={42} r={2.2} />
          <Eyes x1={54} y1={38} x2={64} y2={38} startled={startled} radius={2.1} />
        </svg>
      );

    // 23. Hayloft Barn Owl
    case 'stable_loft_barn_owl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Talons */}
          <path d="M48 90 L46 100 M48 100 L43 102 M48 100 L52 102 M72 90 L74 100 M74 100 L69 102 M74 100 L78 102" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Plump buff & golden body */}
          <path d="M34 62 C32 36, 88 36, 86 62 C86 84, 74 92, 60 92 C46 92, 34 84, 34 62 Z" fill="#D97706" {...inkProps()} />
          <path d="M43 60 C43 48, 77 48, 77 60 C77 80, 69 89, 60 89 C51 89, 43 80, 43 60 Z" fill="#FFFBEB" {...inkProps(1.2)} />
          <SketchHatch x={52} y={66} count={3} dx={5.5} dy={1} len={3} opacity={0.35} />
          {/* Folded speckled wings */}
          <path d="M35 56 C28 66, 31 82, 42 84 C45 74, 44 62, 35 56 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M85 56 C92 66, 89 82, 78 84 C75 74, 76 62, 85 56 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Heart-shaped facial disc */}
          <path d="M40 38 C40 24, 80 24, 80 38 C80 51, 66 57, 60 59 C54 57, 40 51, 40 38 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <CheekBlush x1={46} y1={46} x2={74} y2={46} r={2.5} />
          <path d="M57 44 L63 44 L60 51 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={50} y1={39} x2={70} y2={39} startled={startled} radius={2.5} />
        </svg>
      );

    // 24. Working Border Collie
    case 'stable_border_collie':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bushy black tail with white tip */}
          <path d="M28 68 Q10 70 12 88 Q20 92 24 82 Q26 72 32 66 Z" fill="#0F172A" {...inkProps(1.35)} />
          <path d="M12 86 Q16 92 20 86" stroke="#FFFDF9" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {/* White paws */}
          <ellipse cx="42" cy="94" rx="6" ry="3.8" fill="#FFFDF9" {...inkProps(1.25)} />
          <ellipse cx="68" cy="94" rx="6" ry="3.8" fill="#FFFDF9" {...inkProps(1.25)} />
          {/* Glossy black body with full white collar */}
          <path d="M28 68 C26 52, 50 46, 72 50 C86 54, 88 68, 80 80 C70 88, 32 86, 28 68 Z" fill="#0F172A" {...inkProps()} />
          <path d="M54 54 C66 52, 74 60, 72 74 C62 82, 50 80, 46 68 Z" fill="#FFFDF9" />
          {/* Semi-pricked collie ears */}
          <path d="M60 36 L62 20 Q68 20 66 26 L64 36 Z" fill="#0F172A" {...inkProps(1.3)} />
          <path d="M82 36 L84 20 Q90 20 88 26 L86 36 Z" fill="#0F172A" {...inkProps(1.3)} />
          {/* Head with iconic white blaze down muzzle */}
          <circle cx="74" cy="44" r="15" fill="#0F172A" {...inkProps()} />
          <path d="M71 30 Q74 40 74 48 Q71 44 71 30 Z" fill="#FFFDF9" />
          <ellipse cx="78" cy="49" rx="6.5" ry="5" fill="#FFFDF9" />
          <circle cx="82" cy="47" r="1.8" fill="#020617" />
          <CheekBlush x1={66} y1={46} x2={82} y2={46} r={2.6} />
          <Eyes x1={68} y1={39} x2={80} y2={39} color="#FFFFFF" startled={startled} radius={2.4} />
        </svg>
      );

    // 25. Clover Lop Bunny
    case 'stable_lop_bunny':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Soft white cottontail */}
          <ellipse cx="30" cy="74" rx="6" ry="6" fill="#FFFDF9" {...inkProps(1.2)} />
          {/* Tucked feet */}
          <ellipse cx="46" cy="93" rx="7" ry="4" fill="#E2E8F0" {...inkProps(1.25)} />
          <ellipse cx="68" cy="93" rx="7" ry="4" fill="#E2E8F0" {...inkProps(1.25)} />
          {/* Round soft bunny body */}
          <path d="M34 72 C32 56, 52 48, 70 54 C82 58, 84 72, 78 84 C70 92, 38 90, 34 72 Z" fill="#E2E8F0" {...inkProps()} />
          <ellipse cx="58" cy="74" rx="14" ry="10" fill="#FFFDF9" />
          {/* Long Velvety Drooping Lop Ears Hanging Down */}
          <path d="M60 40 C52 46, 50 68, 56 78 C60 78, 62 60, 64 44 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M54 50 C52 62, 54 72, 57 74" stroke="#FDBA74" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M84 40 C92 46, 94 68, 88 78 C84 78, 82 60, 80 44 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M90 50 C92 62, 90 72, 87 74" stroke="#FDBA74" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Sweet rounded head */}
          <circle cx="72" cy="44" r="14" fill="#E2E8F0" {...inkProps()} />
          <ellipse cx="76" cy="49" rx="5" ry="4" fill="#FFFDF9" />
          <circle cx="78" cy="47" r="1.3" fill="#FB7185" />
          <Whiskers cx={76} cy={48} len={7} />
          {/* Cute clover stem in mouth */}
          <path d="M78 50 Q86 52 88 56" stroke="#16A34A" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <circle cx="89" cy="56" r="2.2" fill="#22C55E" />
          <CheekBlush x1={65} y1={46} x2={79} y2={46} r={2.8} />
          <Eyes x1={66} y1={38} x2={78} y2={38} startled={startled} radius={2.4} />
        </svg>
      );

    // 26. Hayloft Field Mouse
    case 'stable_hayloft_mouse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long curly tail */}
          <path d="M36 78 C18 84, 16 64, 28 58 C34 55, 34 68, 22 72" stroke="#A8A29E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Tucked feet */}
          <ellipse cx="50" cy="94" rx="5" ry="3" fill="#D6D3D1" {...inkProps(1.2)} />
          <ellipse cx="68" cy="94" rx="5" ry="3" fill="#D6D3D1" {...inkProps(1.2)} />
          {/* Round plump field mouse body */}
          <path d="M38 76 C36 62, 50 54, 66 58 C78 62, 80 74, 76 86 C68 94, 42 92, 38 76 Z" fill="#A8A29E" {...inkProps()} />
          <ellipse cx="60" cy="76" rx="10" ry="8" fill="#F5F5F4" />
          {/* Big round translucent ears with pink centers */}
          <circle cx="62" cy="36" r="9" fill="#A8A29E" {...inkProps(1.3)} />
          <circle cx="62" cy="36" r="5.5" fill="#FDBA74" />
          <circle cx="78" cy="36" r="9" fill="#A8A29E" {...inkProps(1.3)} />
          <circle cx="78" cy="36" r="5.5" fill="#FDBA74" />
          {/* Pointed sweet snout */}
          <circle cx="72" cy="46" r="11" fill="#A8A29E" {...inkProps()} />
          <circle cx="82" cy="46" r="1.5" fill="#1C1917" />
          <Whiskers cx={80} cy={46} len={8} />
          {/* Tiny paws holding a golden wheat oat seed */}
          <ellipse cx="70" cy="56" rx="3.5" ry="5.5" fill="#FACC15" {...inkProps(1.1)} transform="rotate(30 70 56)" />
          <CheekBlush x1={65} y1={47} x2={79} y2={47} r={2.4} />
          <Eyes x1={67} y1={40} x2={77} y2={40} startled={startled} radius={2.2} />
        </svg>
      );

    // 27. Trough Yellow Duckling
    case 'stable_paddock_duckling':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Water ripples */}
          <ellipse cx="60" cy="92" rx="26" ry="6" fill="none" stroke="#38BDF8" strokeWidth="1.6" opacity={0.65} />
          {/* Fuzzy round downy yellow body */}
          <ellipse cx="56" cy="74" rx="20" ry="16" fill="#FDE047" {...inkProps()} />
          <ellipse cx="64" cy="76" rx="13" ry="10" fill="#FEF08A" />
          {/* Tiny wing */}
          <path d="M46 70 Q54 62 64 68 Q58 76 48 76 Z" fill="#FACC15" {...inkProps(1.2)} />
          {/* Cute round head */}
          <circle cx="70" cy="50" r="13" fill="#FDE047" {...inkProps()} />
          {/* Curved orange duck bill */}
          <path d="M78 48 C88 46, 92 52, 78 56 Z" fill="#F97316" {...inkProps(1.25)} />
          <CheekBlush x1={66} y1={52} r={2.8} />
          <Eyes x1={68} y1={46} startled={startled} radius={2.4} />
        </svg>
      );

    // 28. Meadow Spring Lamb
    case 'stable_pasture_lamb':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bouncy playful spring-hop legs */}
          <path d="M40 76 L36 98 L41 98 L44 76 Z" fill="#1C1917" {...inkProps(1.35)} />
          <path d="M66 76 L65 98 L70 98 L72 76 Z" fill="#1C1917" {...inkProps(1.35)} />
          {/* Fluffy cloud-like curly fleece wool */}
          <g fill="#FFFDF9" {...inkProps()}>
            <circle cx="36" cy="66" r="10" />
            <circle cx="48" cy="58" r="12" />
            <circle cx="62" cy="58" r="12" />
            <circle cx="72" cy="68" r="10" />
            <circle cx="60" cy="74" r="11" />
            <circle cx="44" cy="74" r="11" />
          </g>
          {/* Soft dark face with floppy ears */}
          <path d="M66 38 C62 38, 56 46, 58 54 Q66 58 74 54 C76 46, 70 38, 66 38 Z" fill="#292524" {...inkProps()} />
          {/* Floppy ears */}
          <path d="M58 40 Q46 44 48 50 Q56 48 60 44 Z" fill="#292524" {...inkProps(1.2)} />
          <path d="M74 40 Q86 44 84 50 Q76 48 72 44 Z" fill="#292524" {...inkProps(1.2)} />
          {/* Cute pink nose & mouth */}
          <circle cx="66" cy="54" r="1.3" fill="#FB7185" />
          <CheekBlush x1={60} y1={48} x2={72} y2={48} r={2.4} />
          <Eyes x1={62} y1={43} x2={70} y2={43} color="#FFFFFF" startled={startled} radius={2.2} />
        </svg>
      );

    // 29. Fence-Post Robin
    case 'stable_woodland_robin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Wooden fence rail top */}
          <path d="M10 92 L110 92" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          {/* Little bird feet gripping rail */}
          <path d="M54 84 L54 92 M64 84 L64 92" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          {/* Perky cocked tail */}
          <path d="M34 66 L18 54 L24 72 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Plump storybook robin body */}
          <circle cx="58" cy="68" r="18" fill="#78350F" {...inkProps()} />
          {/* Fiery orange-red breast */}
          <path d="M50 56 C64 54, 76 62, 74 76 C66 84, 52 84, 46 74 C44 66, 46 58, 50 56 Z" fill="#EA580C" />
          {/* Eye & sharp bill */}
          <path d="M72 58 L82 60 L72 64 Z" fill="#1C1917" {...inkProps(1.2)} />
          <CheekBlush x1={64} y1={64} r={2.4} />
          <Eyes x1={66} y1={58} startled={startled} radius={2.2} />
        </svg>
      );

    // 30. Pasture Edge Fawn
    case 'stable_spotted_fawn':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy white underside tail */}
          <path d="M29 64 Q19 57 24 51 Q30 53 33 61 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          {/* Slender legs */}
          <path d="M39 76 L38 103 L42 103 L44 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M68 76 L68 103 L72 103 L73 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M31 66 C29 52, 50 49, 70 54 C78 58, 79 73, 70 78 C54 82, 32 79, 31 66 Z" fill="#D97706" {...inkProps()} />
          <path d="M34 75 L33 103 L37 103 L39 76 Z" fill="#F59E0B" {...inkProps(1.4)} />
          <path d="M62 76 L62 103 L66 103 L67 76 Z" fill="#F59E0B" {...inkProps(1.4)} />
          {/* Soft white dappled spots */}
          <g fill="#FFFBEB">
            <circle cx="43" cy="60" r="2.6" />
            <circle cx="53" cy="57" r="2.4" />
            <circle cx="62" cy="63" r="2.6" />
            <circle cx="48" cy="69" r="2.2" />
          </g>
          {/* Neck, soft ears & face */}
          <path d="M65 57 Q69 40 75 31 L83 35 Q80 48 73 63 Z" fill="#F59E0B" {...inkProps(1.4)} />
          <path d="M72 28 Q61 20 66 30 Q70 33 75 31 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <path d="M84 28 Q94 18 93 29 Q89 33 84 31 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <path d="M73 33 C73 23, 92 23, 96 34 C98 41, 91 45, 83 44 C76 44, 73 39, 73 33 Z" fill="#FBBF24" {...inkProps()} />
          <circle cx="96" cy="36" r="1.9" fill="#1E293B" />
          <CheekBlush x1={81} y1={39} r={2.6} />
          <Eyes x1={83} y1={32} startled={startled} radius={2.4} />
        </svg>
      );

    // 31. Grand Prix Showjumper Champion
    case 'stable_grand_prix_champion':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Proud arched tail with polished wrap */}
          <path d="M24 60 Q10 68 12 88 Q18 92 22 82 Q26 68 30 62 Z" fill="#1E293B" {...inkProps(1.35)} />
          {/* Legs */}
          <path d="M38 72 L36 99 L42 99 L44 72 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M74 72 L73 99 L79 99 L80 72 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M33 70 L31 100 L38 100 L41 72 Z" fill="#854D0E" {...inkProps(1.45)} />
          <path d="M65 71 L64 100 L71 100 L72 72 Z" fill="#854D0E" {...inkProps(1.45)} />
          {/* Polished white socks */}
          <path d="M31 92 L38 92 L38 98 L31 98 Z M64 92 L71 92 L71 98 L64 98 Z" fill="#FFFBEB" />
          <path d="M31 98 L38 98 L38 101 L31 101 Z M64 98 L71 98 L71 101 L64 101 Z" fill="#0F172A" />
          {/* Noble warmblood body wearing a pristine show pad */}
          <path d="M26 64 C24 48, 48 42, 72 46 C88 50, 92 64, 86 76 C78 84, 30 82, 26 64 Z" fill="#854D0E" {...inkProps()} />
          {/* Crisp white saddle cloth pad with gold trim */}
          <path d="M46 52 L68 52 L66 66 L44 66 Z" fill="#FFFDF9" stroke="#EAB308" strokeWidth="1.2" />
          {/* Arched neck with braided button plaits */}
          <path d="M68 48 Q70 28 80 24 L94 34 Q88 52 82 64 Z" fill="#854D0E" {...inkProps()} />
          <g fill="#1E293B">
            <circle cx="70" cy="46" r="2.2" />
            <circle cx="72" cy="40" r="2.2" />
            <circle cx="75" cy="34" r="2.2" />
            <circle cx="78" cy="28" r="2.2" />
          </g>
          {/* Prestigious Champion Rosette Ribbon on Bridle */}
          <g transform="translate(76, 26)">
            <circle cx="0" cy="0" r="5" fill="#2563EB" stroke="#FACC15" strokeWidth="1.2" />
            <circle cx="0" cy="0" r="2.5" fill="#FACC15" />
            <path d="M-2 4 L-4 12 L0 9 L4 12 L2 4 Z" fill="#2563EB" />
          </g>
          {/* Ears */}
          <path d="M80 22 Q76 11 84 14 Q86 18 85 24 Z" fill="#854D0E" {...inkProps(1.3)} />
          <path d="M89 23 Q93 12 97 17 Q95 22 92 26 Z" fill="#854D0E" {...inkProps(1.3)} />
          {/* Refined champion head */}
          <path d="M77 28 C79 20, 98 21, 102 31 C105 38, 101 46, 91 46 C82 46, 76 38, 77 28 Z" fill="#854D0E" {...inkProps()} />
          <ellipse cx="96" cy="42" rx="5.2" ry="3.8" fill="#1E293B" {...inkProps(1.1)} />
          <circle cx="97" cy="41" r="1.3" fill="#0C0A09" />
          <CheekBlush x1={86} y1={38} r={2.5} />
          <Eyes x1={88} y1={30} startled={startled} radius={2.4} />
        </svg>
      );

    // 32. Starlight Pegasus (Celestial Winged Steed)
    case 'stable_starlight_pegasus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing celestial stardust tail */}
          <path d="M26 62 Q6 70 8 94 Q18 96 22 84 Q26 70 32 62 Z" fill="#E0F2FE" {...inkProps(1.35)} />
          <path d="M14 74 Q8 86 12 94" stroke="#FDE047" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Celestial legs with golden glowing hooves */}
          <path d="M38 72 L37 98 L43 98 L45 72 Z" fill="#BAE6FD" {...inkProps(1.4)} />
          <path d="M72 72 L71 98 L77 98 L78 72 Z" fill="#BAE6FD" {...inkProps(1.4)} />
          <path d="M34 70 L32 99 L39 99 L42 72 Z" fill="#F0F9FF" {...inkProps(1.45)} />
          <path d="M64 71 L63 99 L70 99 L71 72 Z" fill="#F0F9FF" {...inkProps(1.45)} />
          {/* Gilded celestial hooves */}
          <path d="M32 96 L39 96 L39 100 L32 100 Z M63 96 L70 96 L70 100 L63 100 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="1" />
          {/* Pristine Alabaster Body */}
          <path d="M28 66 C26 50, 48 44, 70 48 C86 52, 90 66, 84 78 C76 86, 32 84, 28 66 Z" fill="#F0F9FF" {...inkProps()} />
          {/* Magnificent Feathered Celestial Wings Arched High */}
          <g fill="#E0F2FE" {...inkProps(1.35)}>
            {/* Primary wing feathers */}
            <path d="M50 54 C30 34, 28 8, 48 10 C62 12, 60 38, 56 56 Z" fill="#F0F9FF" />
            <path d="M42 22 C34 32, 40 46, 52 50" stroke="#BAE6FD" strokeWidth="1.5" fill="none" />
            <path d="M48 14 C42 26, 48 40, 56 46" stroke="#BAE6FD" strokeWidth="1.5" fill="none" />
          </g>
          {/* Twinkling Constellation Stars */}
          <g fill="#FACC15">
            <circle cx="28" cy="22" r="1.8" />
            <circle cx="22" cy="38" r="1.4" />
            <circle cx="34" cy="46" r="1.6" />
          </g>
          {/* Arched Neck & Luminous Shimmering Mane */}
          <path d="M66 50 Q68 30 78 26 L92 36 Q86 54 80 66 Z" fill="#F0F9FF" {...inkProps()} />
          <path d="M66 48 C58 36, 68 22, 78 24 C82 34, 76 48, 72 58 Z" fill="#E0F2FE" {...inkProps(1.3)} />
          <path d="M68 34 Q60 46 66 56" stroke="#FDE047" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          {/* Ears */}
          <path d="M78 24 Q74 13 82 16 Q84 20 83 26 Z" fill="#F0F9FF" {...inkProps(1.3)} />
          <path d="M87 25 Q91 14 95 19 Q93 24 90 28 Z" fill="#F0F9FF" {...inkProps(1.3)} />
          {/* Head & Soft Ivory Muzzle */}
          <path d="M75 30 C77 22, 96 23, 100 33 C103 40, 99 48, 89 48 C80 48, 74 40, 75 30 Z" fill="#F0F9FF" {...inkProps()} />
          <ellipse cx="94" cy="43" rx="5.5" ry="4" fill="#E0F2FE" {...inkProps(1.1)} />
          <circle cx="96" cy="42" r="1.3" fill="#0284C7" />
          <CheekBlush x1={84} y1={40} r={2.6} color="#F472B6" />
          <Eyes x1={86} y1={32} color="#0284C7" startled={startled} radius={2.5} />
        </svg>
      );

    default:
      return null;
  }
}
