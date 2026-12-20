import React from 'react';
import { CheekBlush, INK, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export const EXPANSION_PRESET_IDS = new Set([
  // Savanna (+2)
  'greater_kudu',
  'crowned_eagle',
  // Coral Reef (+2)
  'ribbon_eel',
  'blue_whale',
  // Woodland (+2)
  'pine_goshawk',
  'silver_stag_spirit',
  // Arctic (+2)
  'snow_petrel',
  'ice_seal_pup',
  // Christmas (+2)
  'sugarplum_sparrow',
  'north_star_phoenix',
  // Tour de France 2027 (+12)
  'tdf_magpie_marshal',
  'tdf_clover_rabbit',
  'tdf_normandy_cow',
  'tdf_cornflower_butterfly',
  'tdf_lavender_sparrow',
  'tdf_loire_otter',
  'tdf_cardiff_swan',
  'tdf_yorkshire_terrier',
  'tdf_alpe_chamois',
  'tdf_ventoux_eagle',
  'tdf_tricolor_falcon',
  'tdf_elysees_white_stag',
  // Wimbledon (+12)
  'wim_clover_sparrow',
  'wim_strawberry_mouse',
  'wim_pond_frog',
  'wim_hydrangea_butterfly',
  'wim_pavilion_cat',
  'wim_net_kingfisher',
  'wim_terrace_hedgehog',
  'wim_chalk_mallard',
  'wim_centre_terrier',
  'wim_grass_badger',
  'wim_purple_peacock',
  'wim_royal_crown_lion',
]);

export function renderExpansionPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    // --- SAVANNA (+2) ---
    case 'greater_kudu':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M40 76 L39 102 L44 102 L46 76 Z M66 76 L66 102 L71 102 L72 76 Z" fill="#A16207" {...inkProps(1.4)} />
          <ellipse cx="55" cy="70" rx="22" ry="15" fill="#B45309" {...inkProps()} />
          <path d="M44 60 L45 78 M52 59 L53 79 M60 60 L61 78" {...sketchProps(1.6, 0.7)} stroke="#FEF3C7" />
          <path d="M68 62 L75 40 L84 44 L76 66 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Spiral Horns */}
          <path d="M78 34 C72 22, 84 14, 77 6" fill="none" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M84 35 C90 22, 78 14, 86 6" fill="none" stroke="#451A03" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="83" cy="41" rx="11" ry="8.5" fill="#D97706" {...inkProps()} />
          <CheekBlush x1={81} y1={44} r={2.4} />
          <Eyes x1={85} y1={39} startled={startled} radius={2.2} />
        </svg>
      );

    case 'crowned_eagle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M44 58 C12 30, 10 62, 38 72 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M76 58 C108 30, 110 62, 82 72 Z" fill="#78350F" {...inkProps(1.4)} />
          <ellipse cx="60" cy="64" rx="19" ry="22" fill="#92400E" {...inkProps()} />
          <ellipse cx="60" cy="71" rx="12" ry="14" fill="#FEF3C7" />
          <path d="M51 35 L55 21 L60 32 L65 21 L69 35 Z" fill="#FACC15" {...inkProps(1.2)} />
          <circle cx="60" cy="44" r="12" fill="#B45309" {...inkProps()} />
          <path d="M56 46 L65 49 L56 53 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={54} y1={42} x2={66} y2={42} startled={startled} radius={2.2} />
        </svg>
      );

    // --- CORAL REEF (+2) ---
    case 'ribbon_eel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M18 74 C28 50, 48 92, 64 62 C78 36, 92 64, 98 54" fill="none" stroke="#2563EB" strokeWidth="13" strokeLinecap="round" />
          <path d="M18 74 C28 50, 48 92, 64 62 C78 36, 92 64, 98 54" fill="none" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" transform="translate(0,-4)" />
          <path d="M18 74 C28 50, 48 92, 64 62 C78 36, 92 64, 98 54" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity={0.6} />
          <circle cx="98" cy="52" r="8" fill="#2563EB" {...inkProps(1.35)} />
          <path d="M102 48 L110 43 M102 52 L111 52" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <Eyes x1={98} y1={50} startled={startled} radius={2.1} />
        </svg>
      );

    case 'blue_whale':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M16 58 L4 44 L10 58 L4 72 Z" fill="#1D4ED8" {...inkProps(1.4)} />
          <path d="M16 58 C24 34, 88 30, 106 58 C96 76, 36 82, 16 58 Z" fill="#2563EB" {...inkProps()} />
          <path d="M40 68 C58 76, 88 74, 102 60 C84 64, 58 64, 40 68 Z" fill="#DBEAFE" opacity="0.9" />
          <path d="M52 72 L78 70 M54 75 L76 74" {...sketchProps(1.1, 0.55)} />
          <path d="M68 62 Q60 76 50 74 Z" fill="#1E40AF" {...inkProps(1.25)} />
          <circle cx="88" cy="30" r="2.2" fill="#BAE6FD" />
          <circle cx="94" cy="24" r="3" fill="#BAE6FD" />
          <Eyes x1={88} y1={53} startled={startled} radius={2.3} />
        </svg>
      );

    // --- WOODLAND (+2) ---
    case 'pine_goshawk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 32, 12 62, 38 72 Z" fill="#475569" {...inkProps(1.35)} />
          <path d="M74 58 C102 32, 108 62, 82 72 Z" fill="#475569" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="19" ry="22" fill="#64748B" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="12" ry="13" fill="#F1F5F9" />
          <path d="M52 67 L68 67 M51 73 L69 73 M53 79 L67 79" {...sketchProps(1.2, 0.55)} />
          <circle cx="60" cy="44" r="12" fill="#475569" {...inkProps()} />
          <path d="M49 39 L71 39" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M56 46 L65 49 L56 52 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={54} y1={42} x2={66} y2={42} startled={startled} radius={2.1} />
        </svg>
      );

    case 'silver_stag_spirit':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M42 78 L41 104 M50 78 L50 104 M66 78 L66 104 M74 78 L75 104" stroke="#CBD5E1" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="58" cy="72" rx="23" ry="15" fill="#F1F5F9" {...inkProps()} />
          <path d="M68 62 L76 40 L84 44 L78 68 Z" fill="#F8FAFC" {...inkProps(1.4)} />
          <path d="M78 32 L70 12 M74 22 L66 20 M72 16 L77 14" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M84 32 L92 12 M88 22 L96 20 M90 16 L85 14" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="82" cy="40" r="11" fill="#FFFFFF" {...inkProps()} />
          <CheekBlush x1={80} y1={44} color="#7DD3FC" r={2.4} />
          <Eyes x1={84} y1={38} startled={startled} radius={2.2} />
        </svg>
      );

    // --- ARCTIC (+2) ---
    case 'snow_petrel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C14 34, 10 64, 38 70 Z" fill="#F8FAFC" {...inkProps(1.35)} />
          <path d="M74 58 C106 34, 110 64, 82 70 Z" fill="#F8FAFC" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="18" ry="20" fill="#FFFFFF" {...inkProps()} />
          <circle cx="60" cy="46" r="11.5" fill="#FFFFFF" {...inkProps()} />
          <path d="M57 47 L67 50 L57 53 Z" fill="#1E293B" {...inkProps(1.1)} />
          <CheekBlush x1={52} y1={50} x2={68} y2={50} color="#93C5FD" r={2.4} />
          <Eyes x1={55} y1={44} x2={65} y2={44} startled={startled} radius={2.1} />
        </svg>
      );

    case 'ice_seal_pup':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M22 72 L8 60 L12 74 L6 86 L24 80 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <ellipse cx="56" cy="70" rx="30" ry="18" fill="#F8FAFC" {...inkProps()} />
          <path d="M58 76 Q46 88 38 82 Z" fill="#E2E8F0" {...inkProps(1.3)} />
          <circle cx="80" cy="54" r="15" fill="#FFFFFF" {...inkProps()} />
          <Whiskers cx={84} cy={58} side="both" len={7} />
          <CheekBlush x1={72} y1={58} x2={88} y2={58} r={2.5} />
          <circle cx="82" cy="57" r="2.3" fill={INK} />
          <Eyes x1={74} y1={51} x2={86} y2={51} startled={startled} radius={2.5} />
        </svg>
      );

    // --- CHRISTMAS (+2) ---
    case 'sugarplum_sparrow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 34, 14 64, 38 72 Z" fill="#F472B6" {...inkProps(1.35)} />
          <path d="M74 58 C102 34, 106 64, 82 72 Z" fill="#F472B6" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="20" ry="22" fill="#EC4899" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="13" ry="14" fill="#FCE7F3" />
          <path d="M52 40 L60 28 L68 40 Z" fill="#FDE047" {...inkProps(1.2)} />
          <path d="M57 52 L66 55 L57 58 Z" fill="#F59E0B" {...inkProps(1.1)} />
          <CheekBlush x1={50} y1={53} x2={70} y2={53} r={2.5} />
          <Eyes x1={54} y1={48} x2={66} y2={48} startled={startled} radius={2.2} />
        </svg>
      );

    case 'north_star_phoenix':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M54 78 Q38 102 48 112 M60 80 Q60 106 62 114 M66 78 Q82 102 72 112" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <path d="M46 56 C10 22, 8 62, 38 72 Z" fill="#38BDF8" {...inkProps(1.35)} />
          <path d="M74 56 C110 22, 112 62, 82 72 Z" fill="#38BDF8" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="18" ry="22" fill="#F59E0B" {...inkProps()} />
          <ellipse cx="60" cy="68" rx="11" ry="13" fill="#FEF08A" />
          <path d="M54 36 L60 18 L66 36 Z" fill="#FDE047" {...inkProps(1.2)} />
          <circle cx="60" cy="44" r="11.5" fill="#F97316" {...inkProps()} />
          <path d="M57 46 L65 49 L57 52 Z" fill="#FEF08A" {...inkProps(1.1)} />
          <Eyes x1={54} y1={42} x2={66} y2={42} style="sparkle" startled={startled} radius={2.2} />
        </svg>
      );

    // --- TOUR DE FRANCE 2027 (+12) ---
    case 'tdf_magpie_marshal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 34, 14 64, 38 72 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M74 58 C102 34, 106 64, 82 72 Z" fill="#1E293B" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="19" ry="22" fill="#0F172A" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="12" ry="14" fill="#F8FAFC" />
          <circle cx="60" cy="45" r="11.5" fill="#0F172A" {...inkProps()} />
          <path d="M56 47 L67 50 L56 53 Z" fill="#FACC15" {...inkProps(1.2)} />
          <Eyes x1={54} y1={43} x2={66} y2={43} startled={startled} radius={2.1} />
        </svg>
      );

    case 'tdf_clover_rabbit':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="52" cy="24" rx="5.5" ry="16" fill="#D6D3D1" {...inkProps(1.4)} transform="rotate(-10 52 24)" />
          <ellipse cx="68" cy="24" rx="5.5" ry="16" fill="#D6D3D1" {...inkProps(1.4)} transform="rotate(10 68 24)" />
          <ellipse cx="60" cy="72" rx="22" ry="20" fill="#E7E5E4" {...inkProps()} />
          <circle cx="60" cy="48" r="15" fill="#F5F5F4" {...inkProps()} />
          <path d="M44 62 Q60 70 76 62" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
          <CheekBlush x1={50} y1={51} x2={70} y2={51} r={2.5} />
          <Eyes x1={54} y1={45} x2={66} y2={45} startled={startled} radius={2.2} />
        </svg>
      );

    case 'tdf_normandy_cow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M36 78 L36 100 M48 78 L48 100 M68 78 L68 100 M78 78 L78 100" stroke="#1E293B" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="56" cy="68" rx="28" ry="19" fill="#FFFFFF" {...inkProps()} />
          <ellipse cx="48" cy="64" rx="8" ry="6" fill="#92400E" />
          <ellipse cx="64" cy="72" rx="7" ry="5" fill="#78350F" />
          <circle cx="80" cy="48" r="15" fill="#FFFFFF" {...inkProps()} />
          <ellipse cx="84" cy="54" rx="9" ry="6" fill="#FBCFE8" {...inkProps(1.2)} />
          <path d="M70 36 L66 26 M90 36 L94 26" stroke="#FDE68A" strokeWidth="3.5" strokeLinecap="round" />
          <Eyes x1={76} y1={44} x2={86} y2={44} startled={startled} radius={2.2} />
        </svg>
      );

    case 'tdf_cornflower_butterfly':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M56 56 C24 22, 14 58, 48 66 C18 76, 32 100, 56 76 Z" fill="#3B82F6" {...inkProps(1.4)} />
          <path d="M64 56 C96 22, 106 58, 72 66 C102 76, 88 100, 64 76 Z" fill="#3B82F6" {...inkProps(1.4)} />
          <circle cx="38" cy="48" r="5" fill="#FDE047" />
          <circle cx="82" cy="48" r="5" fill="#FDE047" />
          <ellipse cx="60" cy="62" rx="5" ry="20" fill="#1E293B" {...inkProps(1.3)} />
          <path d="M57 42 Q50 30 46 32 M63 42 Q70 30 74 32" stroke={INK} strokeWidth="1.5" fill="none" />
        </svg>
      );

    case 'tdf_lavender_sparrow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 34, 14 64, 38 72 Z" fill="#A855F7" {...inkProps(1.35)} />
          <path d="M74 58 C102 34, 106 64, 82 72 Z" fill="#A855F7" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="19" ry="21" fill="#8B5CF6" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="12" ry="13" fill="#F3E8FF" />
          <path d="M57 52 L66 55 L57 58 Z" fill="#FACC15" {...inkProps(1.1)} />
          <Eyes x1={54} y1={47} x2={66} y2={47} startled={startled} radius={2.1} />
        </svg>
      );

    case 'tdf_loire_otter':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 70 Q10 66 12 52 Q20 58 34 62 Z" fill="#78350F" {...inkProps(1.4)} />
          <ellipse cx="56" cy="68" rx="28" ry="16" fill="#92400E" {...inkProps()} />
          <ellipse cx="58" cy="72" rx="16" ry="9" fill="#FDE68A" opacity="0.7" />
          <circle cx="82" cy="52" r="14" fill="#B45309" {...inkProps()} />
          <Whiskers cx={84} cy={56} side="both" len={7} />
          <CheekBlush x1={74} y1={56} x2={90} y2={56} r={2.3} />
          <Eyes x1={77} y1={49} x2={87} y2={49} startled={startled} radius={2.2} />
        </svg>
      );

    case 'tdf_cardiff_swan':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="52" cy="74" rx="28" ry="16" fill="#FFFFFF" {...inkProps()} />
          <path d="M68 68 Q78 44 74 30 Q72 22 82 26 Q86 30 82 40 Q78 58 76 72" fill="#FFFFFF" {...inkProps()} />
          <path d="M84 28 L94 31 L84 34 Z" fill="#F97316" {...inkProps(1.2)} />
          <Eyes x1={79} y1={28} startled={startled} radius={2} />
        </svg>
      );

    case 'tdf_yorkshire_terrier':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M36 78 L36 98 M46 78 L46 98 M66 78 L66 98 M76 78 L76 98" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="56" cy="72" rx="24" ry="16" fill="#475569" {...inkProps()} />
          <path d="M40 66 Q56 76 74 66" stroke="#FACC15" strokeWidth="4.5" fill="none" />
          <circle cx="78" cy="48" r="15" fill="#D97706" {...inkProps()} />
          <path d="M68 38 L63 22 L76 34 Z M88 38 L93 22 L80 34 Z" fill="#B45309" {...inkProps(1.3)} />
          <Eyes x1={73} y1={46} x2={83} y2={46} startled={startled} radius={2.2} />
        </svg>
      );

    case 'tdf_alpe_chamois':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M40 78 L39 102 M50 78 L50 102 M66 78 L66 102 M74 78 L75 102" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="56" cy="70" rx="23" ry="15" fill="#92400E" {...inkProps()} />
          <path d="M76 34 Q72 18 66 24 M84 34 Q88 18 94 24" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" fill="none" />
          <circle cx="80" cy="44" r="13" fill="#FDE68A" {...inkProps()} />
          <path d="M74 44 L86 44" stroke="#451A03" strokeWidth="4" strokeLinecap="round" />
          <Eyes x1={76} y1={42} x2={84} y2={42} startled={startled} radius={2.1} />
        </svg>
      );

    case 'tdf_ventoux_eagle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M44 58 C10 26, 8 60, 38 72 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M76 58 C110 26, 112 60, 82 72 Z" fill="#78350F" {...inkProps(1.4)} />
          <ellipse cx="60" cy="64" rx="20" ry="22" fill="#92400E" {...inkProps()} />
          <circle cx="60" cy="44" r="12" fill="#D97706" {...inkProps()} />
          <path d="M56 46 L66 49 L56 52 Z" fill="#FACC15" {...inkProps(1.2)} />
          <Eyes x1={54} y1={42} x2={66} y2={42} startled={startled} radius={2.2} />
        </svg>
      );

    case 'tdf_tricolor_falcon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C12 28, 10 60, 38 72 Z" fill="#1D4ED8" {...inkProps(1.35)} />
          <path d="M74 58 C108 28, 110 60, 82 72 Z" fill="#DC2626" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="18" ry="21" fill="#F8FAFC" {...inkProps()} />
          <circle cx="60" cy="44" r="11.5" fill="#1E3A8A" {...inkProps()} />
          <path d="M56 46 L65 49 L56 52 Z" fill="#FACC15" {...inkProps(1.2)} />
          <Eyes x1={54} y1={42} x2={66} y2={42} startled={startled} radius={2.1} />
        </svg>
      );

    case 'tdf_elysees_white_stag':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M42 78 L41 104 M50 78 L50 104 M66 78 L66 104 M74 78 L75 104" stroke="#E2E8F0" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="58" cy="72" rx="24" ry="15" fill="#FFFFFF" {...inkProps()} />
          <path d="M44 68 Q58 76 74 68" stroke="#FACC15" strokeWidth="4.5" fill="none" />
          <path d="M68 62 L76 40 L84 44 L78 68 Z" fill="#FFFFFF" {...inkProps(1.4)} />
          <path d="M78 32 L70 12 M74 22 L66 20" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M84 32 L92 12 M88 22 L96 20" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="82" cy="40" r="11" fill="#FFFFFF" {...inkProps()} />
          <Eyes x1={84} y1={38} startled={startled} radius={2.2} />
        </svg>
      );

    // --- WIMBLEDON (+12) ---
    case 'wim_clover_sparrow':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 34, 14 64, 38 72 Z" fill="#78350F" {...inkProps(1.35)} />
          <path d="M74 58 C102 34, 106 64, 82 72 Z" fill="#78350F" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="19" ry="21" fill="#A16207" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="12" ry="13" fill="#FEF3C7" />
          <circle cx="60" cy="45" r="11" fill="#92400E" {...inkProps()} />
          <path d="M57 47 L66 50 L57 53 Z" fill="#F59E0B" {...inkProps(1.1)} />
          <Eyes x1={54} y1={43} x2={66} y2={43} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_strawberry_mouse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M32 76 Q14 78 16 62" stroke="#F472B6" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <circle cx="48" cy="38" r="9" fill="#CBD5E1" {...inkProps(1.35)} />
          <circle cx="72" cy="38" r="9" fill="#CBD5E1" {...inkProps(1.35)} />
          <ellipse cx="60" cy="70" rx="22" ry="18" fill="#E2E8F0" {...inkProps()} />
          <circle cx="60" cy="52" r="14" fill="#F1F5F9" {...inkProps()} />
          <circle cx="60" cy="76" r="7" fill="#EF4444" {...inkProps(1.1)} />
          <Whiskers cx={60} cy={55} side="both" len={8} />
          <Eyes x1={54} y1={49} x2={66} y2={49} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_pond_frog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="60" cy="84" rx="34" ry="10" fill="#16A34A" {...inkProps(1.35)} />
          <ellipse cx="60" cy="66" rx="22" ry="16" fill="#4ADE80" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="14" ry="9" fill="#FEF08A" />
          <circle cx="49" cy="48" r="7.5" fill="#4ADE80" {...inkProps(1.3)} />
          <circle cx="71" cy="48" r="7.5" fill="#4ADE80" {...inkProps(1.3)} />
          <CheekBlush x1={46} y1={60} x2={74} y2={60} r={2.5} />
          <Eyes x1={49} y1={48} x2={71} y2={48} startled={startled} radius={2.4} />
        </svg>
      );

    case 'wim_hydrangea_butterfly':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M56 56 C22 20, 14 58, 48 66 C18 76, 32 100, 56 76 Z" fill="#A855F7" {...inkProps(1.4)} />
          <path d="M64 56 C98 20, 106 58, 72 66 C102 76, 88 100, 64 76 Z" fill="#16A34A" {...inkProps(1.4)} />
          <ellipse cx="60" cy="62" rx="4.5" ry="20" fill="#1E293B" {...inkProps(1.3)} />
          <path d="M57 42 Q50 30 46 32 M63 42 Q70 30 74 32" stroke={INK} strokeWidth="1.5" fill="none" />
        </svg>
      );

    case 'wim_pavilion_cat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M32 76 Q14 66 20 48" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" fill="none" />
          <ellipse cx="58" cy="72" rx="22" ry="18" fill="#F97316" {...inkProps()} />
          <circle cx="60" cy="46" r="15" fill="#FB923C" {...inkProps()} />
          <path d="M47 36 L44 20 L56 32 Z M73 36 L76 20 L64 32 Z" fill="#EA580C" {...inkProps(1.3)} />
          <Whiskers cx={60} cy={50} side="both" len={8} />
          <CheekBlush x1={50} y1={50} x2={70} y2={50} r={2.5} />
          <Eyes x1={54} y1={44} x2={66} y2={44} startled={startled} radius={2.2} />
        </svg>
      );

    case 'wim_net_kingfisher':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 58 C18 34, 14 64, 38 72 Z" fill="#0284C7" {...inkProps(1.35)} />
          <path d="M74 58 C102 34, 106 64, 82 72 Z" fill="#0284C7" {...inkProps(1.35)} />
          <ellipse cx="60" cy="64" rx="18" ry="20" fill="#0EA5E9" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="12" ry="13" fill="#F97316" />
          <circle cx="60" cy="45" r="11.5" fill="#0284C7" {...inkProps()} />
          <path d="M58 46 L76 49 L58 52 Z" fill="#1E293B" {...inkProps(1.2)} />
          <Eyes x1={55} y1={43} x2={65} y2={43} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_terrace_hedgehog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 76 C22 46, 74 42, 82 74 Z" fill="#78350F" {...inkProps()} />
          <SketchHatch x={38} y={56} count={4} dx={7} dy={1} len={5} color="#FEF3C7" opacity={0.65} />
          <ellipse cx="78" cy="72" rx="14" ry="12" fill="#FDE68A" {...inkProps()} />
          <circle cx="91" cy="70" r="2.4" fill={INK} />
          <CheekBlush x1={80} y1={75} r={2.3} />
          <Eyes x1={79} y1={68} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_chalk_mallard':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="52" cy="70" rx="28" ry="16" fill="#A8A29E" {...inkProps()} />
          <path d="M68 62 Q76 42 74 32 L84 32 Q86 48 76 66 Z" fill="#15803D" {...inkProps(1.4)} />
          <circle cx="78" cy="30" r="10.5" fill="#166534" {...inkProps()} />
          <path d="M84 30 L96 33 L84 36 Z" fill="#FACC15" {...inkProps(1.2)} />
          <Eyes x1={80} y1={28} startled={startled} radius={2} />
        </svg>
      );

    case 'wim_centre_terrier':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M36 78 L36 98 M46 78 L46 98 M66 78 L66 98 M76 78 L76 98" stroke="#F8FAFC" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="56" cy="72" rx="24" ry="16" fill="#FFFFFF" {...inkProps()} />
          <path d="M40 66 Q56 76 74 66" stroke="#7E22CE" strokeWidth="4.5" fill="none" />
          <circle cx="78" cy="48" r="15" fill="#FFFFFF" {...inkProps()} />
          <path d="M68 38 L63 22 L76 34 Z M88 38 L93 22 L80 34 Z" fill="#CBD5E1" {...inkProps(1.3)} />
          <Eyes x1={73} y1={46} x2={83} y2={46} startled={startled} radius={2.2} />
        </svg>
      );

    case 'wim_grass_badger':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="56" cy="72" rx="28" ry="18" fill="#475569" {...inkProps()} />
          <path d="M40 68 Q56 76 74 68" stroke="#16A34A" strokeWidth="4.5" fill="none" />
          <circle cx="80" cy="52" r="15" fill="#FFFFFF" {...inkProps()} />
          <path d="M72 44 L76 58 M88 44 L84 58" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <Eyes x1={75} y1={50} x2={85} y2={50} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_purple_peacock':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="54" r="34" fill="#7E22CE" opacity="0.88" stroke={INK} strokeWidth="1.6" />
          <circle cx="38" cy="40" r="4.5" fill="#16A34A" stroke="#FACC15" strokeWidth="1.5" />
          <circle cx="60" cy="30" r="4.5" fill="#16A34A" stroke="#FACC15" strokeWidth="1.5" />
          <circle cx="82" cy="40" r="4.5" fill="#16A34A" stroke="#FACC15" strokeWidth="1.5" />
          <ellipse cx="60" cy="72" rx="16" ry="20" fill="#6B21A8" {...inkProps()} />
          <circle cx="60" cy="48" r="10.5" fill="#7E22CE" {...inkProps()} />
          <path d="M57 50 L64 53 L57 56 Z" fill="#FACC15" {...inkProps(1.1)} />
          <Eyes x1={55} y1={46} x2={65} y2={46} startled={startled} radius={2.1} />
        </svg>
      );

    case 'wim_royal_crown_lion':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M28 74 Q12 66 16 48" stroke="#D97706" strokeWidth="5" strokeLinecap="round" fill="none" />
          <ellipse cx="56" cy="74" rx="23" ry="17" fill="#F59E0B" {...inkProps()} />
          <circle cx="78" cy="48" r="20" fill="#7E22CE" {...inkProps()} />
          <circle cx="78" cy="48" r="13.5" fill="#FBBF24" {...inkProps()} />
          <path d="M70 31 L73 20 L78 28 L83 20 L86 31 Z" fill="#FACC15" {...inkProps(1.2)} />
          <CheekBlush x1={71} y1={52} x2={85} y2={52} r={2.3} />
          <Eyes x1={73} y1={46} x2={83} y2={46} startled={startled} radius={2.2} />
        </svg>
      );
  }
}
