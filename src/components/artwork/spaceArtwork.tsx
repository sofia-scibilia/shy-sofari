import React from 'react';

export const SPACE_COSMIC_PRESET_IDS = new Set([
  // 11 Common
  'ringed_exoplanet',
  'halley_comet',
  'asteroid_belt',
  'white_dwarf',
  'ice_moon',
  'kuiper_dwarf',
  'meteor_shower',
  'crab_nebula',
  'ring_nebula',
  'crescent_moon_phase',
  'binary_stars',
  // 9 Uncommon
  'red_supergiant',
  'blue_hypergiant',
  'solar_flare',
  'protostar',
  'globular_cluster',
  'lava_exoplanet',
  'hex_telescope',
  'spiral_galaxy',
  'pulsar',
  // 5 Rare
  'solar_eclipse',
  'dark_matter_halo',
  'space_aurora',
  'deep_space_probe',
  'pillars_nebula',
  // 4 Epic
  'quasar',
  'magnetar',
  'gravity_lens',
  'dyson_ring',
  // 3 Legendary
  'supernova',
  'wormhole',
  'black_hole',
]);

export function renderSpacePreset(presetId: string, startled: boolean): React.ReactNode {
  const glowScale = startled ? 1.0 : 0.88;
  const starPulse = startled ? 1.0 : 0.78;

  switch (presetId) {
    case 'black_hole':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-bh-halo" cx="50%" cy="50%" r="50%">
              <stop offset="28%" stopColor="#020617" stopOpacity="0" />
              <stop offset="46%" stopColor="#F59E0B" stopOpacity="0.88" />
              <stop offset="68%" stopColor="#EA580C" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7C2D12" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sp-bh-disk" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FB923C" stopOpacity="0.3" />
              <stop offset="30%" stopColor="#FEF08A" stopOpacity="0.98" />
              <stop offset="65%" stopColor="#F59E0B" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C2410C" stopOpacity="0.35" />
            </linearGradient>
            <radialGradient id="sp-bh-core" cx="44%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#000000" />
              <stop offset="82%" stopColor="#030712" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="52" fill="url(#sp-bh-halo)" opacity={glowScale} />
          {/* Lensed upper photon arch */}
          <path d="M27 59 C27 22, 93 22, 93 59" fill="none" stroke="#FEF08A" strokeWidth="4.8" strokeLinecap="round" opacity="0.9" />
          <path d="M32 59 C32 29, 88 29, 88 59" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
          {/* Lensed lower mirror arch */}
          <path d="M34 62 C34 90, 86 90, 86 62" fill="none" stroke="#F59E0B" strokeWidth="3.6" strokeLinecap="round" opacity="0.78" />
          {/* Back accretion ellipse */}
          <ellipse cx="60" cy="60" rx="53" ry="13.5" fill="none" stroke="url(#sp-bh-disk)" strokeWidth="7.5" transform="rotate(-14 60 60)" opacity="0.72" />
          {/* Event Horizon */}
          <circle cx="60" cy="60" r="20.5" fill="url(#sp-bh-core)" stroke="#FEF9C3" strokeWidth="1.6" />
          {/* Front bright relativistic plasma ribbon */}
          <path d="M9 72 C24 61, 96 42, 111 47 C99 61, 29 80, 9 72 Z" fill="url(#sp-bh-disk)" />
          <path d="M16 71 C32 63, 89 49, 105 51" fill="none" stroke="#FFFBEB" strokeWidth="1.8" strokeLinecap="round" opacity="0.92" />
          <circle cx="24" cy="30" r="1.4" fill="#FEF08A" />
          <circle cx="98" cy="84" r="1.6" fill="#7DD3FC" />
        </svg>
      );

    case 'quasar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-qu-jet1" x1="50%" y1="50%" x2="10%" y2="10%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sp-qu-jet2" x1="50%" y1="50%" x2="90%" y2="90%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sp-qu-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#FEF08A" />
              <stop offset="80%" stopColor="#C084FC" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M55 52 L8 12 L22 4 L63 48 Z" fill="url(#sp-qu-jet1)" />
          <path d="M65 68 L112 108 L98 116 L57 72 Z" fill="url(#sp-qu-jet2)" />
          <line x1="12" y1="8" x2="108" y2="112" stroke="#E0F2FE" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
          <ellipse cx="60" cy="60" rx="42" ry="13" fill="#4C1D95" stroke="#C084FC" strokeWidth="2" transform="rotate(-38 60 60)" opacity="0.92" />
          <ellipse cx="60" cy="60" rx="28" ry="8" fill="#0EA5E9" stroke="#BAE6FD" strokeWidth="1.2" transform="rotate(-38 60 60)" opacity="0.8" />
          <circle cx="60" cy="60" r="22" fill="url(#sp-qu-core)" />
          <path d="M60 36 L62.5 57.5 L84 60 L62.5 62.5 L60 84 L57.5 62.5 L36 60 L57.5 57.5 Z" fill="#FFFFFF" opacity={starPulse} />
        </svg>
      );

    case 'spiral_galaxy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-gal-disk" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.96" />
              <stop offset="28%" stopColor="#FDE68A" stopOpacity="0.82" />
              <stop offset="64%" stopColor="#6366F1" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <g transform="rotate(-20 60 60)">
            <ellipse cx="60" cy="60" rx="54" ry="29" fill="url(#sp-gal-disk)" />
            <path d="M60 60 C72 41, 100 43, 107 60 C109 79, 76 89, 44 82 C20 76, 12 58, 22 44" fill="none" stroke="#7DD3FC" strokeWidth="5.2" strokeLinecap="round" opacity="0.72" />
            <path d="M60 60 C48 79, 20 77, 13 60 C11 41, 44 31, 76 38 C100 44, 108 62, 98 76" fill="none" stroke="#D8B4FE" strokeWidth="4.6" strokeLinecap="round" opacity="0.72" />
            <path d="M60 60 C68 48, 88 50, 92 60 C92 70, 70 76, 48 72" fill="none" stroke="#E0F2FE" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
            <ellipse cx="60" cy="60" rx="14" ry="8.5" fill="#FEF08A" />
            <circle cx="60" cy="60" r="6" fill="#FFFFFF" />
          </g>
          <g fill="#F8FAFC" opacity="0.9">
            <circle cx="24" cy="48" r="1.5" />
            <circle cx="96" cy="68" r="1.6" />
            <circle cx="76" cy="34" r="1.3" />
            <circle cx="42" cy="86" r="1.4" />
            <circle cx="88" cy="44" r="1.2" fill="#F9A8D4" />
          </g>
        </svg>
      );

    case 'pulsar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-pu-cone1" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sp-pu-cone2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <ellipse cx="36" cy="60" rx="24" ry="34" fill="none" stroke="#818CF8" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.72" />
          <ellipse cx="84" cy="60" rx="24" ry="34" fill="none" stroke="#818CF8" strokeWidth="1.6" strokeDasharray="3 3" opacity="0.72" />
          <ellipse cx="44" cy="60" rx="15" ry="22" fill="none" stroke="#67E8F9" strokeWidth="1.3" opacity="0.58" />
          <ellipse cx="76" cy="60" rx="15" ry="22" fill="none" stroke="#67E8F9" strokeWidth="1.3" opacity="0.58" />
          <polygon points="60,60 6,16 28,4" fill="url(#sp-pu-cone1)" opacity={glowScale} />
          <polygon points="60,60 114,104 92,116" fill="url(#sp-pu-cone2)" opacity={glowScale} />
          <circle cx="60" cy="60" r="13" fill="#0EA5E9" stroke="#E0F2FE" strokeWidth="2" />
          <circle cx="60" cy="60" r="7" fill="#FFFFFF" />
        </svg>
      );

    case 'supernova':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-sn-shell" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="22%" stopColor="#FEF08A" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#FB7185" stopOpacity="0.62" />
              <stop offset="82%" stopColor="#7C3AED" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#sp-sn-shell)" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#FDA4AF" strokeWidth="2.8" strokeDasharray="11 5 4 5" opacity="0.88" />
          <circle cx="60" cy="60" r="29" fill="none" stroke="#FDE047" strokeWidth="2.4" strokeDasharray="8 4" opacity="0.85" />
          <path d="M60 10 L64 49 L110 60 L64 71 L60 110 L56 71 L10 60 L56 49 Z" fill="#FEF9C3" opacity="0.92" />
          <circle cx="60" cy="60" r="10.5" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="28" cy="34" r="2" fill="#67E8F9" />
          <circle cx="92" cy="32" r="1.8" fill="#FEF08A" />
          <circle cx="90" cy="88" r="2" fill="#F472B6" />
        </svg>
      );

    case 'ringed_exoplanet':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-re-globe" cx="38%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="48%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </radialGradient>
            <linearGradient id="sp-re-ring" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.45" />
              <stop offset="50%" stopColor="#FEF08A" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.5" />
            </linearGradient>
          </defs>
          <path d="M12 68 C22 44, 98 28, 108 52" fill="none" stroke="#FDE68A" strokeWidth="6" opacity="0.55" />
          <circle cx="60" cy="60" r="25" fill="url(#sp-re-globe)" stroke="#1E1B4B" strokeWidth="1.6" />
          <path d="M37 51 Q60 44 83 51" fill="none" stroke="#E0F2FE" strokeWidth="3.5" opacity="0.65" />
          <path d="M36 62 Q60 55 84 62" fill="none" stroke="#7DD3FC" strokeWidth="4.2" opacity="0.58" />
          <path d="M41 72 Q60 66 79 72" fill="none" stroke="#312E81" strokeWidth="3.5" opacity="0.38" />
          <path d="M12 68 C22 90, 98 74, 108 52" fill="none" stroke="url(#sp-re-ring)" strokeWidth="6" strokeLinecap="round" />
          <path d="M20 67 C30 82, 91 69, 100 53" fill="none" stroke="#FBCFE8" strokeWidth="2" strokeLinecap="round" opacity="0.88" />
        </svg>
      );

    case 'wormhole':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-wh-well" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#020617" />
              <stop offset="35%" stopColor="#1E1B4B" stopOpacity="0.92" />
              <stop offset="72%" stopColor="#0EA5E9" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#sp-wh-well)" />
          <ellipse cx="60" cy="60" rx="44" ry="38" fill="none" stroke="#38BDF8" strokeWidth="2.2" opacity="0.85" />
          <ellipse cx="60" cy="60" rx="34" ry="29" fill="none" stroke="#818CF8" strokeWidth="2.2" opacity="0.9" />
          <ellipse cx="60" cy="60" rx="24" ry="20" fill="none" stroke="#C084FC" strokeWidth="2.2" opacity="0.92" />
          <ellipse cx="60" cy="60" rx="14" ry="12" fill="#020617" stroke="#67E8F9" strokeWidth="1.8" />
          <path d="M20 42 Q60 55 100 42 M20 78 Q60 65 100 78 M42 18 Q55 60 42 102 M78 18 Q65 60 78 102" fill="none" stroke="#BAE6FD" strokeWidth="1.1" opacity="0.6" />
          <circle cx="60" cy="60" r="4.5" fill="#E0F2FE" />
        </svg>
      );

    case 'halley_comet':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-hc-ion" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sp-hc-dust" x1="0%" y1="100%" x2="100%" y2="30%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M35 74 L108 16 L94 42 L42 82 Z" fill="url(#sp-hc-ion)" />
          <path d="M38 80 L112 44 L103 66 L44 88 Z" fill="url(#sp-hc-dust)" />
          <circle cx="38" cy="78" r="20" fill="#7DD3FC" opacity="0.38" />
          <path d="M25 78 C23 68, 36 63, 46 70 C52 76, 48 89, 36 90 C28 90, 25 84, 25 78 Z" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
          <circle cx="34" cy="75" r="2.6" fill="#94A3B8" opacity="0.65" />
          <circle cx="42" cy="82" r="1.8" fill="#94A3B8" opacity="0.65" />
        </svg>
      );

    case 'binary_stars':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-bs-blue" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sp-bs-gold" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="48%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="60" rx="44" ry="18" fill="none" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="4 4" transform="rotate(-20 60 60)" opacity="0.72" />
          <path d="M38 66 Q58 46 82 52" fill="none" stroke="#FDE68A" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
          <circle cx="80" cy="52" r="22" fill="url(#sp-bs-blue)" />
          <circle cx="80" cy="52" r="11" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="80" cy="52" r="5" fill="#FFFFFF" />
          <circle cx="38" cy="68" r="20" fill="url(#sp-bs-gold)" />
          <circle cx="38" cy="68" r="9.5" fill="#FDE047" stroke="#FFFBEB" strokeWidth="1.6" />
          <circle cx="38" cy="68" r="4.5" fill="#FFFFFF" />
        </svg>
      );

    case 'asteroid_belt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-ab-rock" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="60%" stopColor="#64748B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <path d="M36 46 L58 34 L82 44 L86 68 L66 84 L38 78 L30 58 Z" fill="url(#sp-ab-rock)" stroke="#1E1B4B" strokeWidth="1.8" />
          <ellipse cx="52" cy="53" rx="6" ry="4.5" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
          <circle cx="70" cy="65" r="4.2" fill="#475569" stroke="#CBD5E1" strokeWidth="1" />
          <path d="M56 36 L62 22 L68 38 Z" fill="#C084FC" stroke="#1E1B4B" strokeWidth="1.2" />
          <path d="M80 50 L93 43 L85 60 Z" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="1.2" />
          <path d="M15 74 L26 68 L30 80 L19 86 Z" fill="#94A3B8" stroke="#1E1B4B" strokeWidth="1.4" />
          <path d="M86 84 L98 80 L102 92 L89 95 Z" fill="#475569" stroke="#1E1B4B" strokeWidth="1.4" />
        </svg>
      );

    case 'red_supergiant':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-rs-halo" cx="50%" cy="50%" r="50%">
              <stop offset="40%" stopColor="#EF4444" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#7F1D1D" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sp-rs-body" cx="38%" cy="36%" r="62%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#991B1B" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#sp-rs-halo)" />
          <path d="M22 48 Q10 32 28 28" fill="none" stroke="#FB923C" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M96 68 Q110 84 92 88" fill="none" stroke="#F97316" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="60" r="33" fill="url(#sp-rs-body)" stroke="#FED7AA" strokeWidth="1.6" />
          <circle cx="72" cy="70" r="5" fill="#991B1B" opacity="0.45" />
          <circle cx="52" cy="48" r="4" fill="#FEF9C3" opacity="0.55" />
        </svg>
      );

    case 'blue_hypergiant':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-bhg-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="32%" stopColor="#38BDF8" stopOpacity="0.88" />
              <stop offset="70%" stopColor="#2563EB" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="48" fill="url(#sp-bhg-glow)" />
          <path d="M60 8 L64.5 55.5 L112 60 L64.5 64.5 L60 112 L55.5 64.5 L8 60 L55.5 55.5 Z" fill="#E0F2FE" opacity="0.92" />
          <circle cx="60" cy="60" r="20" fill="#38BDF8" stroke="#F0F9FF" strokeWidth="2" />
          <circle cx="60" cy="60" r="10.5" fill="#FFFFFF" />
        </svg>
      );

    case 'white_dwarf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-wd-neb" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.9" />
              <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.35" />
              <stop offset="85%" stopColor="#F472B6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="45" fill="url(#sp-wd-neb)" />
          <circle cx="60" cy="60" r="40" fill="none" stroke="#34D399" strokeWidth="4.2" opacity="0.55" />
          <circle cx="60" cy="60" r="33" fill="none" stroke="#F472B6" strokeWidth="3" opacity="0.6" />
          <path d="M60 35 L63 57 L85 60 L63 63 L60 85 L57 63 L35 60 L57 57 Z" fill="#FFFFFF" />
          <circle cx="60" cy="60" r="8" fill="#F0F9FF" stroke="#FFFFFF" strokeWidth="1.6" />
        </svg>
      );

    case 'magnetar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-mag-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M60 44 C18 12, 12 108, 60 76" fill="none" stroke="#2DD4BF" strokeWidth="2.8" />
          <path d="M60 44 C102 12, 108 108, 60 76" fill="none" stroke="#2DD4BF" strokeWidth="2.8" />
          <path d="M60 44 C30 26, 30 94, 60 76" fill="none" stroke="#C084FC" strokeWidth="2.2" />
          <path d="M60 44 C90 26, 90 94, 60 76" fill="none" stroke="#C084FC" strokeWidth="2.2" />
          <circle cx="60" cy="60" r="24" fill="url(#sp-mag-core)" />
          <circle cx="60" cy="60" r="14" fill="#14B8A6" stroke="#CCFBF1" strokeWidth="2" />
          <circle cx="60" cy="60" r="6.5" fill="#FFFFFF" />
        </svg>
      );

    case 'pillars_nebula':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-pil-1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#4C1D95" />
            </linearGradient>
            <linearGradient id="sp-pil-2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="48%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
            <linearGradient id="sp-pil-3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBCFE8" />
              <stop offset="55%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#3B0764" />
            </linearGradient>
          </defs>
          <ellipse cx="60" cy="64" rx="48" ry="40" fill="#4C1D95" opacity="0.32" />
          <path d="M22 100 L27 46 Q34 34 42 46 L46 100 Z" fill="url(#sp-pil-1)" stroke="#FDE68A" strokeWidth="1.2" />
          <path d="M46 100 L52 24 Q61 12 69 24 L74 100 Z" fill="url(#sp-pil-2)" stroke="#FEF08A" strokeWidth="1.4" />
          <path d="M74 100 L79 54 Q87 42 94 54 L98 100 Z" fill="url(#sp-pil-3)" stroke="#FBCFE8" strokeWidth="1.2" />
          <circle cx="35" cy="36" r="2.4" fill="#FFFFFF" />
          <circle cx="61" cy="18" r="2.8" fill="#FEF08A" />
          <circle cx="87" cy="46" r="2.2" fill="#67E8F9" />
          <circle cx="56" cy="56" r="1.6" fill="#FFFFFF" />
        </svg>
      );

    case 'solar_eclipse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-se-cor" cx="50%" cy="50%" r="50%">
              <stop offset="45%" stopColor="#FEF9C3" stopOpacity="0.92" />
              <stop offset="78%" stopColor="#FDE047" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="url(#sp-se-cor)" />
          <path d="M60 12 L66 35 L95 26 L80 50 L108 60 L80 70 L95 94 L66 85 L60 108 L54 85 L25 94 L40 70 L12 60 L40 50 L25 26 L54 35 Z" fill="#FEF08A" opacity="0.72" />
          <circle cx="60" cy="60" r="24" fill="#020617" stroke="#FEF08A" strokeWidth="2.2" />
          <circle cx="81" cy="43" r="8" fill="#FEF08A" opacity="0.55" />
          <circle cx="81" cy="43" r="4.2" fill="#FFFFFF" />
        </svg>
      );

    case 'solar_flare':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-sf-sun" cx="50%" cy="100%" r="85%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#C2410C" />
            </radialGradient>
          </defs>
          <path d="M16 84 C28 54, 92 54, 104 84 L104 104 L16 104 Z" fill="url(#sp-sf-sun)" stroke="#FED7AA" strokeWidth="1.6" />
          <path d="M35 66 C24 20, 96 20, 85 66" fill="none" stroke="#FB923C" strokeWidth="7.5" strokeLinecap="round" opacity="0.75" />
          <path d="M38 66 C29 26, 91 26, 82 66" fill="none" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
          <circle cx="60" cy="29" r="3" fill="#FFFFFF" />
        </svg>
      );

    case 'dark_matter_halo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-dm-web" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.55" />
              <stop offset="70%" stopColor="#4C1D95" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="url(#sp-dm-web)" />
          <path d="M22 36 Q60 18 98 36 Q102 74 78 98 Q38 102 22 72 Z" fill="none" stroke="#A78BFA" strokeWidth="1.8" opacity="0.85" />
          <path d="M22 36 L60 60 L98 36 M60 60 L78 98 M60 60 L22 72" stroke="#818CF8" strokeWidth="1.8" opacity="0.78" />
          <circle cx="60" cy="60" r="14" fill="#1E1B4B" stroke="#C084FC" strokeWidth="2.2" />
          <circle cx="22" cy="36" r="4" fill="#67E8F9" />
          <circle cx="98" cy="36" r="4" fill="#F472B6" />
          <circle cx="78" cy="98" r="4" fill="#FDE047" />
          <circle cx="22" cy="72" r="4" fill="#67E8F9" />
        </svg>
      );

    case 'gravity_lens':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-gl-core" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="48%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M23 44 A41 41 0 0 1 97 44" fill="none" stroke="#38BDF8" strokeWidth="5.2" strokeLinecap="round" opacity="0.92" />
          <path d="M23 76 A41 41 0 0 0 97 76" fill="none" stroke="#38BDF8" strokeWidth="5.2" strokeLinecap="round" opacity="0.92" />
          <path d="M18 56 A42 42 0 0 0 22 70" fill="none" stroke="#F472B6" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M102 56 A42 42 0 0 1 98 70" fill="none" stroke="#F472B6" strokeWidth="3.8" strokeLinecap="round" />
          <ellipse cx="60" cy="60" rx="22" ry="15" fill="url(#sp-gl-core)" />
          <ellipse cx="60" cy="60" rx="15" ry="10" fill="#F59E0B" stroke="#FEF08A" strokeWidth="1.6" />
          <circle cx="60" cy="60" r="5.5" fill="#FFFFFF" />
        </svg>
      );

    case 'protostar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-ps-jet1" x1="50%" y1="100%" x2="50%" y2="0%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="sp-ps-jet2" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M60 44 L44 10 L76 10 Z" fill="url(#sp-ps-jet1)" />
          <path d="M60 76 L44 110 L76 110 Z" fill="url(#sp-ps-jet2)" />
          <ellipse cx="60" cy="60" rx="44" ry="11" fill="#78350F" stroke="#F59E0B" strokeWidth="1.8" />
          <ellipse cx="60" cy="60" rx="30" ry="6.5" fill="#F59E0B" opacity="0.68" />
          <circle cx="60" cy="60" r="11.5" fill="#FEF08A" stroke="#FFFFFF" strokeWidth="1.8" />
        </svg>
      );

    case 'globular_cluster':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-gc-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.7" />
              <stop offset="55%" stopColor="#FEF08A" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="42" fill="url(#sp-gc-glow)" />
          <g>
            {[
              [60, 60, 4.6, '#FFFFFF'],
              [52, 54, 3.2, '#FDE047'],
              [68, 56, 3.2, '#7DD3FC'],
              [57, 68, 3, '#F9A8D4'],
              [65, 66, 2.8, '#FEF08A'],
              [44, 62, 2.5, '#E0F2FE'],
              [76, 61, 2.5, '#FDE047'],
              [60, 44, 2.6, '#7DD3FC'],
              [60, 77, 2.6, '#FDE047'],
              [42, 46, 2, '#F9A8D4'],
              [79, 45, 2, '#E0F2FE'],
              [40, 76, 2, '#7DD3FC'],
              [80, 77, 2, '#FEF08A'],
              [30, 58, 1.8, '#FFFFFF'],
              [90, 58, 1.8, '#7DD3FC'],
              [60, 30, 1.8, '#FEF08A'],
              [60, 90, 1.8, '#F9A8D4'],
            ].map(([cx, cy, r, fill], idx) => (
              <circle key={idx} cx={cx as number} cy={cy as number} r={r as number} fill={fill as string} />
            ))}
          </g>
        </svg>
      );

    case 'ice_moon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-im-sphere" cx="35%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0369A1" />
            </radialGradient>
          </defs>
          <path d="M52 34 Q42 14 34 12 M60 32 Q60 10 64 8 M68 34 Q78 16 86 14" fill="none" stroke="#E0F2FE" strokeWidth="2.8" strokeLinecap="round" opacity="0.88" />
          <circle cx="60" cy="64" r="30" fill="url(#sp-im-sphere)" stroke="#0284C7" strokeWidth="1.6" />
          <path d="M40 52 Q58 60 80 48 M36 66 Q60 74 84 62 M44 79 Q62 84 78 76" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="48" r="3.5" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'lava_exoplanet':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-le-glow" cx="50%" cy="50%" r="50%">
              <stop offset="50%" stopColor="#F97316" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#9A3412" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="sp-le-crust" cx="35%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="55%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="37" fill="url(#sp-le-glow)" />
          <circle cx="60" cy="60" r="28" fill="url(#sp-le-crust)" stroke="#FB923C" strokeWidth="1.8" />
          <path d="M36 56 Q52 46 66 56 T86 58" fill="none" stroke="#F97316" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M42 74 Q58 66 78 74" fill="none" stroke="#FACC15" strokeWidth="3" strokeLinecap="round" />
          <circle cx="54" cy="44" r="5" fill="#EA580C" stroke="#FDE047" strokeWidth="1.4" />
          <circle cx="72" cy="64" r="3.2" fill="#FACC15" />
        </svg>
      );

    case 'kuiper_dwarf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-kd-body" cx="36%" cy="36%" r="65%">
              <stop offset="0%" stopColor="#F5EBE0" />
              <stop offset="55%" stopColor="#D6B49A" />
              <stop offset="100%" stopColor="#7C5D48" />
            </radialGradient>
          </defs>
          <circle cx="94" cy="30" r="8" fill="#CBD5E1" stroke="#334155" strokeWidth="1.4" />
          <circle cx="56" cy="64" r="28" fill="url(#sp-kd-body)" stroke="#334155" strokeWidth="1.6" />
          <path d="M54 56 C48 48, 38 56, 46 66 L56 76 L66 66 C74 56, 64 48, 58 56 Z" fill="#F8FAFC" opacity="0.88" />
          <circle cx="38" cy="52" r="3" fill="#9A7B65" opacity="0.6" />
        </svg>
      );

    case 'meteor_shower':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {[
            { x1: 22, y1: 42, x2: 88, y2: 16, color: '#FEF08A' },
            { x1: 38, y1: 72, x2: 106, y2: 44, color: '#67E8F9' },
            { x1: 18, y1: 92, x2: 78, y2: 68, color: '#F9A8D4' },
          ].map((m, idx) => (
            <g key={idx}>
              <line x1={m.x1} y1={m.y1} x2={m.x2} y2={m.y2} stroke={m.color} strokeWidth="3.8" strokeLinecap="round" opacity="0.85" />
              <circle cx={m.x1} cy={m.y1} r="5" fill="#FFFFFF" stroke={m.color} strokeWidth="2" />
            </g>
          ))}
        </svg>
      );

    case 'space_aurora':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="sp-sa-g" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6EE7B7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="sp-sa-p" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <path d="M16 58 Q36 22 58 46 T104 38 L104 68 Q80 76 58 56 T16 74 Z" fill="url(#sp-sa-g)" />
          <path d="M22 46 Q46 16 70 38 T102 28 L102 48 Q74 56 54 38 T22 58 Z" fill="url(#sp-sa-p)" />
          <path d="M14 96 C38 74, 82 74, 106 96 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.8" />
        </svg>
      );

    case 'dyson_ring':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-dr-sun" cx="42%" cy="42%" r="58%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="28" fill="#F59E0B" opacity="0.24" />
          <circle cx="60" cy="60" r="16.5" fill="url(#sp-dr-sun)" stroke="#FEF08A" strokeWidth="2" />
          <ellipse cx="60" cy="60" rx="44" ry="13" fill="none" stroke="#38BDF8" strokeWidth="3.8" strokeDasharray="8 4" transform="rotate(24 60 60)" />
          <ellipse cx="60" cy="60" rx="40" ry="12" fill="none" stroke="#E2E8F0" strokeWidth="3" strokeDasharray="10 5" transform="rotate(-32 60 60)" />
          <ellipse cx="60" cy="60" rx="34" ry="34" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="6 6" opacity="0.72" />
        </svg>
      );

    case 'deep_space_probe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M88 26 A16 16 0 0 1 102 40 M94 18 A24 24 0 0 1 112 38" fill="none" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <line x1="48" y1="68" x2="14" y2="96" stroke="#CBD5E1" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="56" y1="74" x2="88" y2="94" stroke="#94A3B8" strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="44,58 64,52 72,72 50,78" fill="#F59E0B" stroke="#1E1B4B" strokeWidth="1.8" />
          <ellipse cx="68" cy="44" rx="22" ry="11" fill="#F8FAFC" stroke="#1E1B4B" strokeWidth="1.8" transform="rotate(-35 68 44)" />
          <line x1="68" y1="44" x2="80" y2="30" stroke="#1E1B4B" strokeWidth="1.8" />
          <circle cx="80" cy="30" r="2.6" fill="#38BDF8" />
        </svg>
      );

    case 'hex_telescope':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <polygon points="18,86 60,72 104,88 60,104" fill="#94A3B8" stroke="#1E1B4B" strokeWidth="1.8" />
          <polygon points="24,80 60,68 98,82 60,94" fill="#E2E8F0" stroke="#1E1B4B" strokeWidth="1.5" />
          <g fill="#FACC15" stroke="#92400E" strokeWidth="1.3">
            <circle cx="60" cy="46" r="7" />
            <circle cx="48" cy="40" r="6.5" />
            <circle cx="72" cy="40" r="6.5" />
            <circle cx="48" cy="52" r="6.5" />
            <circle cx="72" cy="52" r="6.5" />
            <circle cx="60" cy="33" r="6.5" />
            <circle cx="60" cy="59" r="6.5" />
          </g>
          <path d="M46 38 L86 24 M74 42 L86 24 M60 58 L86 24" stroke="#CBD5E1" strokeWidth="1.8" />
          <circle cx="86" cy="24" r="3.5" fill="#38BDF8" stroke="#1E1B4B" strokeWidth="1.3" />
        </svg>
      );

    case 'ring_nebula':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-rn-ring" cx="50%" cy="50%" r="50%">
              <stop offset="26%" stopColor="#0F172A" stopOpacity="0.1" />
              <stop offset="48%" stopColor="#2DD4BF" stopOpacity="0.82" />
              <stop offset="72%" stopColor="#FB7185" stopOpacity="0.78" />
              <stop offset="90%" stopColor="#F59E0B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#312E81" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="60" cy="60" rx="46" ry="38" fill="url(#sp-rn-ring)" transform="rotate(-18 60 60)" />
          <ellipse cx="60" cy="60" rx="22" ry="17" fill="#0F172A" opacity="0.58" transform="rotate(-18 60 60)" />
          <circle cx="60" cy="60" r="4.5" fill="#FFFFFF" />
          <circle cx="60" cy="60" r="9" fill="#BAE6FD" opacity="0.45" />
        </svg>
      );

    case 'crescent_moon_phase':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-cm-moon" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="65%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D97706" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="36" fill="#FEF08A" opacity="0.16" />
          <path
            d="M72 24 C46 24, 30 42, 30 60 C30 82, 48 96, 72 96 C54 90, 48 76, 48 60 C48 44, 54 30, 72 24 Z"
            fill="url(#sp-cm-moon)"
            stroke="#FEF9C3"
            strokeWidth="1.5"
          />
          <path d="M84 34 L86 42 L94 44 L86 46 L84 54 L82 46 L74 44 L82 42 Z" fill="#FFFFFF" />
          <circle cx="78" cy="70" r="2" fill="#BAE6FD" />
        </svg>
      );

    case 'crab_nebula':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="sp-cn-cloud" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.92" />
              <stop offset="45%" stopColor="#0EA5E9" stopOpacity="0.65" />
              <stop offset="82%" stopColor="#7C3AED" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M28 42 C46 20, 84 24, 96 48 C104 68, 86 98, 58 98 C30 98, 16 72, 28 42 Z" fill="url(#sp-cn-cloud)" />
          <path d="M26 56 Q48 36 74 46 T96 66 M34 74 Q58 84 84 52" fill="none" stroke="#F472B6" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
          <path d="M36 44 Q58 60 80 78" fill="none" stroke="#FDE68A" strokeWidth="1.8" strokeLinecap="round" opacity="0.72" />
          <circle cx="60" cy="60" r="8" fill="#E0F2FE" />
          <circle cx="60" cy="60" r="4" fill="#FFFFFF" />
        </svg>
      );
  }
}
