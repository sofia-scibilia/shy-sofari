import React from 'react';
import { CheekBlush, INK, SketchHatch, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export function renderCoralPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    case 'clownfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fan tail */}
          <path d="M27 60 Q11 43 13 60 Q11 77 27 60 Z" fill="#F97316" {...inkProps(1.45)} />
          <path d="M25 60 L15 52 M25 60 L15 60 M25 60 L15 68" {...sketchProps(1.1, 0.55)} />
          {/* Dorsal fins */}
          <path d="M40 43 Q48 26 62 39 Z" fill="#EA580C" {...inkProps(1.4)} />
          <path d="M64 41 Q72 28 80 44 Z" fill="#F97316" {...inkProps(1.4)} />
          {/* Plump oval body */}
          <path d="M25 60 C25 36, 95 36, 97 60 C95 84, 25 84, 25 60 Z" fill="#F97316" {...inkProps()} />
          {/* Bold white ink-edged clownfish bands */}
          <path d="M41 42 C46 53, 46 67, 41 78 L49 79 C54 67, 54 53, 49 41 Z" fill="#FFFDF9" {...inkProps(1.3)} />
          <path d="M64 39 C70 52, 70 68, 64 81 L73 80 C78 67, 78 53, 73 40 Z" fill="#FFFDF9" {...inkProps(1.3)} />
          {/* Side pectoral fin with rays */}
          <path d="M60 62 Q47 71 57 78 Q66 74 63 63 Z" fill="#FB923C" {...inkProps(1.3)} />
          <path d="M61 65 L55 73 M62 67 L58 75" {...sketchProps(1.05, 0.55)} />
          <CheekBlush x1={81} y1={65} r={2.8} />
          <path d="M88 64 Q93 67 96 63" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={83} y1={55} startled={startled} radius={2.45} />
        </svg>
      );

    case 'seahorse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluttering dorsal fin */}
          <path d="M45 50 Q27 52 29 66 Q29 76 46 74 Z" fill="#FDE047" {...inkProps(1.35)} />
          <path d="M44 55 L33 58 M44 62 L32 64 M44 69 L34 70" {...sketchProps(1.1, 0.6)} />
          {/* Head coronet */}
          <path d="M51 22 L47 13 L56 19 L62 12 L64 22 Z" fill="#F59E0B" {...inkProps(1.3)} />
          {/* Curled seahorse silhouette */}
          <path d="M54 22 C42 25, 42 40, 50 48 C40 60, 44 82, 54 94 C62 104, 77 104, 78 93 C79 84, 67 83, 66 90 C66 95, 72 95, 72 91 C71 99, 60 96, 59 88 C69 78, 70 55, 62 44 C68 41, 70 36, 70 34 L86 35 C89 35, 89 29, 86 29 L70 30 C69 24, 63 20, 54 22 Z" fill="#FBBF24" {...inkProps()} />
          {/* Segmented belly plates */}
          <path d="M56 54 Q63 55 66 54 M55 62 Q63 63 66 62 M54 70 Q62 71 65 70 M55 78 Q61 79 64 78" {...sketchProps(1.25, 0.55)} />
          <CheekBlush x1={60} y1={35} r={2.6} />
          <Eyes x1={61} y1={29} startled={startled} radius={2.3} />
        </svg>
      );

    case 'sea_turtle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Hind flipper */}
          <path d="M27 72 Q12 80 18 89 Q28 87 34 76 Z" fill="#10B981" {...inkProps(1.4)} />
          {/* Front paddle flipper */}
          <path d="M62 72 Q52 98 68 100 Q77 91 74 72 Z" fill="#10B981" {...inkProps(1.45)} />
          {/* Dome carapace */}
          <path d="M22 66 C20 34, 80 30, 84 64 C84 76, 66 80, 50 79 C32 78, 22 73, 22 66 Z" fill="#047857" {...inkProps()} />
          {/* Watercolor scutes */}
          <path d="M32 60 L44 45 L62 45 L72 60 L60 71 L42 71 Z" fill="#10B981" {...inkProps(1.2)} />
          <path d="M44 45 L42 36 M62 45 L64 36 M32 60 L23 62 M72 60 L82 62" {...sketchProps(1.2, 0.65)} />
          {/* Head & soft smile */}
          <path d="M77 56 C80 42, 102 42, 104 56 C105 66, 95 70, 84 68 C78 67, 76 62, 77 56 Z" fill="#34D399" {...inkProps()} />
          <CheekBlush x1={90} y1={60} r={2.6} />
          <path d="M94 62 Q99 64 102 60" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={93} y1={52} startled={startled} radius={2.4} />
        </svg>
      );

    case 'octopus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Curving ink-outlined tentacles */}
          <path d="M40 66 Q20 76 23 94 Q27 98 33 93 Q31 82 46 74 Z" fill="#E11D48" {...inkProps(1.4)} />
          <path d="M48 70 Q36 88 42 103 Q49 105 51 96 Q50 86 55 74 Z" fill="#FB7185" {...inkProps(1.4)} />
          <path d="M62 72 Q60 92 67 104 Q74 103 72 93 Q70 84 69 72 Z" fill="#FB7185" {...inkProps(1.4)} />
          <path d="M76 66 Q94 78 90 95 Q85 98 81 92 Q83 82 70 73 Z" fill="#E11D48" {...inkProps(1.4)} />
          {/* Little suction cup dots */}
          <g fill="#FECDD3" stroke={INK} strokeWidth="0.7">
            <circle cx="27" cy="90" r="1.8" />
            <circle cx="44" cy="97" r="1.8" />
            <circle cx="69" cy="97" r="1.8" />
            <circle cx="86" cy="90" r="1.8" />
          </g>
          {/* Bulbous mantle head */}
          <path d="M35 50 C33 22, 87 22, 85 50 C85 68, 74 75, 60 75 C46 75, 35 68, 35 50 Z" fill="#FB7185" {...inkProps()} />
          <ellipse cx="52" cy="36" rx="10" ry="6" fill="#FDA4AF" opacity={0.65} />
          <SketchHatch x={65} y={32} count={3} dx={4} dy={1} len={3.5} opacity={0.3} />
          <CheekBlush x1={43} y1={59} x2={77} y2={59} color="#BE123C" r={2.8} />
          <path d="M56 61 Q60 65 64 61" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={50} y1={53} x2={70} y2={53} startled={startled} radius={2.5} />
        </svg>
      );

    case 'manta_ray':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Whip tail */}
          <path d="M60 76 Q56 96 63 108" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          {/* Broad sweeping pectoral wings */}
          <path d="M60 36 C74 36, 98 46, 108 58 C94 72, 74 82, 60 82 C46 82, 26 72, 12 58 C22 46, 46 36, 60 36 Z" fill="#1E293B" {...inkProps()} />
          {/* Pale wing shoulder patches */}
          <path d="M30 55 C38 46, 52 44, 54 54 C46 62, 34 62, 30 55 Z" fill="#CBD5E1" opacity={0.82} />
          <path d="M90 55 C82 46, 68 44, 66 54 C74 62, 86 62, 90 55 Z" fill="#CBD5E1" opacity={0.82} />
          {/* Cephalic head lobes */}
          <path d="M50 38 Q46 28 53 31 L56 38 Z" fill="#334155" {...inkProps(1.3)} />
          <path d="M70 38 Q74 28 67 31 L64 38 Z" fill="#334155" {...inkProps(1.3)} />
          <path d="M54 62 Q60 66 66 62" stroke="#94A3B8" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <Eyes x1={51} y1={43} x2={69} y2={43} color="#FEF08A" startled={startled} radius={2.25} />
        </svg>
      );

    case 'blue_tang':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bright yellow wedge tail */}
          <path d="M27 60 L10 43 L14 60 L10 77 Z" fill="#FACC15" {...inkProps(1.45)} />
          <path d="M24 60 L14 50 M24 60 L14 60 M24 60 L14 70" {...sketchProps(1.1, 0.55)} />
          {/* Dorsal & ventral fins */}
          <path d="M40 42 Q58 26 78 43 Z" fill="#2563EB" {...inkProps(1.4)} />
          <path d="M42 78 Q58 92 75 76 Z" fill="#2563EB" {...inkProps(1.4)} />
          {/* Cobalt body */}
          <path d="M25 60 C25 36, 95 36, 97 60 C95 84, 25 84, 25 60 Z" fill="#2563EB" {...inkProps()} />
          {/* Iconic black palette swoosh */}
          <path d="M35 55 C44 43, 72 43, 81 55 C72 60, 56 59, 44 66 C39 67, 34 61, 35 55 Z" fill="#0F172A" />
          <ellipse cx="60" cy="56" rx="10" ry="6" fill="#3B82F6" />
          {/* Yellow pectoral fin */}
          <path d="M62 63 Q50 72 60 77 Q69 72 65 63 Z" fill="#FACC15" {...inkProps(1.25)} />
          <CheekBlush x1={82} y1={64} color="#60A5FA" r={2.6} />
          <Eyes x1={84} y1={54} startled={startled} radius={2.4} />
        </svg>
      );

    case 'lionfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing fan tail & venomous dorsal spines */}
          <path d="M26 60 L10 44 L14 60 L10 76 Z" fill="#FECDD3" {...inkProps(1.3)} />
          <path d="M42 44 L34 19 M50 42 L48 15 M58 41 L61 16 M66 43 L73 21 M74 47 L83 28" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M42 44 L34 19 M50 42 L48 15 M58 41 L61 16 M66 43 L73 21 M74 47 L83 28" stroke="#BE123C" strokeWidth="1.6" strokeLinecap="round" />
          {/* Flowing lower pectoral plumes */}
          <path d="M46 72 L38 96 M55 74 L52 99 M65 74 L68 97" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M46 72 L38 96 M55 74 L52 99 M65 74 L68 97" stroke="#9F1239" strokeWidth="1.6" strokeLinecap="round" />
          {/* Striped oval body */}
          <path d="M26 60 C26 40, 92 40, 94 60 C92 80, 26 80, 26 60 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M42 43 L44 77 M54 41 L56 79 M66 42 L68 78 M78 46 L79 74" stroke="#BE123C" strokeWidth="4.2" strokeLinecap="round" />
          <Eyes x1={83} y1={55} startled={startled} radius={2.35} />
        </svg>
      );

    case 'pufferfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M25 60 L11 49 L14 60 L11 71 Z" fill="#D97706" {...inkProps(1.4)} />
          {/* Spines around puff */}
          <g stroke="#78350F" strokeWidth="1.8" strokeLinecap="round">
            <path d="M60 28 L60 20 M42 33 L36 26 M78 33 L84 26 M32 48 L24 44 M88 48 L96 44 M32 72 L24 76 M88 72 L96 76 M60 92 L60 100 M42 87 L36 94 M78 87 L84 94" />
          </g>
          {/* Balloon sphere */}
          <circle cx="60" cy="60" r="31" fill="#FDE047" {...inkProps()} />
          <path d="M35 66 C42 84, 78 84, 85 66 C74 71, 46 71, 35 66 Z" fill="#FFFBEB" />
          {/* Little flutter fins */}
          <path d="M36 58 Q25 54 27 65 Q34 66 36 60 Z" fill="#FBBF24" {...inkProps(1.25)} />
          <path d="M84 58 Q95 54 93 65 Q86 66 84 60 Z" fill="#FBBF24" {...inkProps(1.25)} />
          <circle cx="48" cy="44" r="3" fill="#B45309" opacity={0.45} />
          <circle cx="71" cy="42" r="2.4" fill="#B45309" opacity={0.45} />
          <CheekBlush x1={43} y1={61} x2={77} y2={61} r={3} />
          <circle cx="60" cy="62" r="2.4" fill="#FFFDF9" stroke={INK} strokeWidth="1.2" />
          <Eyes x1={48} y1={52} x2={72} y2={52} startled={startled} radius={2.6} />
        </svg>
      );

    case 'moray_eel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Dorsal crest ribbon */}
          <path d="M18 68 Q34 48 52 62 Q70 72 86 46 Q74 62 54 54 Q34 42 18 68 Z" fill="#A3E635" {...inkProps(1.2)} />
          {/* Sinuous ribbon body */}
          <path d="M18 74 C26 56, 44 56, 56 68 C68 80, 82 78, 92 58 C97 48, 86 42, 78 46 C73 58, 63 60, 52 50 C38 38, 20 46, 16 66 Z" fill="#4D7C0F" {...inkProps()} />
          {/* Eel head & open toothy grin */}
          <path d="M76 48 C78 36, 98 34, 106 46 L94 50 L105 56 C96 63, 80 61, 76 48 Z" fill="#65A30D" {...inkProps()} />
          <path d="M94 48 L96 51 L98 48 M100 47 L102 50 L104 47" fill="#FFFDF9" stroke={INK} strokeWidth="0.7" />
          <SketchHatch x={34} y={56} count={3} dx={5} dy={2} len={3.5} opacity={0.35} />
          <Eyes x1={88} y1={42} color="#FEF08A" startled={startled} radius={2.25} />
        </svg>
      );

    case 'dolphin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail flukes */}
          <path d="M26 66 L10 53 Q18 66 10 80 L28 70 Z" fill="#38BDF8" {...inkProps(1.45)} />
          {/* Curved dorsal fin */}
          <path d="M46 44 Q42 25 60 40 Z" fill="#0284C7" {...inkProps(1.4)} />
          {/* Arched sleek dolphin body */}
          <path d="M24 68 C26 42, 62 34, 88 46 C94 50, 99 54, 108 55 C110 59, 102 63, 93 62 C82 74, 46 80, 24 68 Z" fill="#38BDF8" {...inkProps()} />
          {/* Pale belly wash */}
          <path d="M36 68 C50 74, 76 70, 89 60 C77 65, 52 68, 36 68 Z" fill="#E0F2FE" />
          {/* Pectoral flipper */}
          <path d="M62 66 Q50 84 65 84 Q72 76 69 65 Z" fill="#0284C7" {...inkProps(1.35)} />
          <CheekBlush x1={86} y1={57} r={2.5} />
          <Eyes x1={88} y1={50} startled={startled} radius={2.35} />
        </svg>
      );

    case 'hammerhead':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Crescent shark tail */}
          <path d="M26 64 L10 42 Q18 62 12 80 L28 68 Z" fill="#475569" {...inkProps(1.45)} />
          {/* Tall dorsal fin */}
          <path d="M48 47 L52 20 L67 45 Z" fill="#475569" {...inkProps(1.45)} />
          {/* Torso */}
          <path d="M24 65 C28 45, 64 40, 86 52 C92 58, 90 70, 74 75 C52 80, 28 75, 24 65 Z" fill="#64748B" {...inkProps()} />
          <path d="M34 68 C50 75, 72 74, 84 66 C70 69, 48 70, 34 68 Z" fill="#E2E8F0" />
          {/* Gill slits & pectoral fin */}
          <path d="M72 56 L72 64 M76 56 L76 64 M80 57 L80 63" {...sketchProps(1.3, 0.7)} />
          <path d="M58 68 Q46 86 62 85 Q69 78 66 67 Z" fill="#475569" {...inkProps(1.35)} />
          {/* Distinct cephalofoil hammer head */}
          <path d="M84 42 C90 30, 102 32, 102 42 L99 58 L102 74 C102 84, 90 86, 84 74 C86 64, 86 52, 84 42 Z" fill="#64748B" {...inkProps()} />
          <Eyes x1={96} y1={39} x2={96} y2={77} color="#FEF08A" startled={startled} radius={2.2} />
        </svg>
      );

    case 'starfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M60 16 C64 34, 68 42, 74 46 C86 46, 98 44, 104 50 C102 58, 88 64, 80 69 C84 82, 92 96, 84 102 C76 102, 66 90, 60 82 C54 90, 44 102, 36 102 C28 96, 36 82, 40 69 C32 64, 18 58, 16 50 C22 44, 34 46, 46 46 C52 42, 56 34, 60 16 Z" fill="#FB7185" {...inkProps()} />
          {/* Inner shaded ridges & texture dots */}
          <path d="M60 26 L60 62 M26 52 L60 62 M94 52 L60 62 M40 94 L60 62 M80 94 L60 62" {...sketchProps(1.25, 0.35)} />
          <g fill="#FFF1F2" stroke={INK} strokeWidth="0.7" opacity={0.85}>
            <circle cx="60" cy="30" r="2" />
            <circle cx="32" cy="52" r="2" />
            <circle cx="88" cy="52" r="2" />
            <circle cx="43" cy="87" r="2" />
            <circle cx="77" cy="87" r="2" />
          </g>
          <CheekBlush x1={47} y1={64} x2={73} y2={64} color="#BE123C" r={2.8} />
          <path d="M56 66 Q60 70 64 66" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={52} y1={57} x2={68} y2={57} startled={startled} radius={2.4} />
        </svg>
      );

    case 'jellyfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flowing ribbon tentacles */}
          <path d="M40 66 Q32 82 40 96 Q45 103 38 108" fill="none" stroke="#F472B6" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M52 68 Q58 84 50 98 Q46 105 53 110" fill="none" stroke="#C084FC" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M66 68 Q62 86 70 98 Q75 104 68 110" fill="none" stroke="#F472B6" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M79 66 Q88 82 80 95 Q75 102 82 108" fill="none" stroke="#C084FC" strokeWidth="3.6" strokeLinecap="round" />
          {/* Scalloped translucent bell */}
          <path d="M26 60 C24 24, 96 24, 94 60 C89 67, 81 67, 76 62 C70 67, 63 67, 58 62 C52 67, 45 67, 40 62 C35 67, 28 66, 26 60 Z" fill="#F472B6" {...inkProps()} />
          <path d="M35 50 C38 30, 82 30, 85 50 C70 46, 50 46, 35 50 Z" fill="#FCE7F3" opacity={0.55} />
          <CheekBlush x1={43} y1={54} x2={77} y2={54} color="#DB2777" r={2.8} />
          <Eyes x1={50} y1={48} x2={70} y2={48} startled={startled} radius={2.45} />
        </svg>
      );

    case 'nautilus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Wiggling tentacles */}
          <path d="M74 62 Q94 58 101 66 M74 67 Q95 69 102 76 M72 72 Q91 79 94 87 M66 76 Q82 86 83 94" fill="none" stroke="#F97316" strokeWidth="3.6" strokeLinecap="round" />
          {/* Chambered pearly spiral shell */}
          <path d="M24 58 C22 26, 78 22, 82 54 C84 74, 68 86, 48 84 C32 82, 24 72, 24 58 Z" fill="#FFFBEB" {...inkProps()} />
          {/* Tiger shell stripes */}
          <path d="M32 45 Q44 48 52 58 M42 32 Q50 42 54 55 M58 29 Q58 43 58 55 M71 37 Q66 47 61 55" stroke="#C2410C" strokeWidth="3.2" strokeLinecap="round" fill="none" opacity={0.85} />
          {/* Spiral swirl */}
          <path d="M55 56 C55 50, 64 50, 64 58 C64 67, 50 70, 44 62 C38 52, 46 38, 60 38" {...sketchProps(1.6, 0.75)} />
          {/* Hood & pinhole eye */}
          <path d="M62 54 C68 48, 85 50, 86 64 C84 74, 70 74, 64 66 Z" fill="#FDBA74" {...inkProps(1.4)} />
          <Eyes x1={76} y1={59} startled={startled} radius={2.35} />
        </svg>
      );

    case 'angelfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 60 L12 45 L16 60 L12 75 Z" fill="#FACC15" {...inkProps(1.4)} />
          {/* Sweeping tall dorsal & anal fins */}
          <path d="M40 44 C36 22, 54 14, 74 44 Z" fill="#3B82F6" {...inkProps(1.45)} />
          <path d="M40 76 C36 98, 54 106, 74 76 Z" fill="#3B82F6" {...inkProps(1.45)} />
          {/* Disc body */}
          <path d="M25 60 C32 34, 86 34, 96 60 C86 86, 32 86, 25 60 Z" fill="#FDE047" {...inkProps()} />
          {/* Bold blue stripes */}
          <path d="M46 42 L48 78 M62 39 L64 81" stroke="#1D4ED8" strokeWidth="5.2" strokeLinecap="round" />
          <path d="M77 45 L79 75" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
          <CheekBlush x1={82} y1={63} r={2.5} />
          <Eyes x1={85} y1={54} startled={startled} radius={2.3} />
        </svg>
      );

    case 'parrotfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 60 L10 42 L15 60 L10 78 Z" fill="#2DD4BF" {...inkProps(1.4)} />
          <path d="M36 42 Q58 29 80 43 Z" fill="#F472B6" {...inkProps(1.35)} />
          <path d="M24 60 C24 36, 94 36, 98 60 C94 84, 24 84, 24 60 Z" fill="#14B8A6" {...inkProps()} />
          {/* Iridescent pink-peach belly & scales */}
          <path d="M32 68 C48 80, 78 80, 92 64 C76 70, 48 70, 32 68 Z" fill="#FBCFE8" opacity={0.82} />
          <path d="M44 54 Q48 58 44 62 M54 52 Q58 56 54 60 M64 54 Q68 58 64 62" {...sketchProps(1.3, 0.45)} />
          {/* Pectoral fin */}
          <path d="M62 62 Q48 72 59 77 Q69 73 65 62 Z" fill="#FACC15" {...inkProps(1.25)} />
          {/* Parrot beak mouth */}
          <path d="M93 57 L102 60 L93 64 Z" fill="#FFFDF9" {...inkProps(1.2)} />
          <CheekBlush x1={82} y1={65} r={2.6} />
          <Eyes x1={85} y1={53} startled={startled} radius={2.4} />
        </svg>
      );

    case 'hermit_crab':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Spiral conch home */}
          <path d="M20 74 C14 48, 42 22, 68 32 C82 38, 86 64, 74 76 C56 84, 26 84, 20 74 Z" fill="#F59E0B" {...inkProps()} />
          <path d="M36 68 Q40 42 58 34 M48 72 Q52 48 68 42" {...sketchProps(1.5, 0.65)} />
          <path d="M22 65 L35 58 L25 51" {...sketchProps(1.4, 0.7)} />
          {/* Little crab claws & legs */}
          <path d="M62 76 L56 93 M72 78 L71 95 M82 76 L88 92" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M64 68 C64 56, 92 56, 94 70 C94 78, 82 81, 72 79 C65 78, 64 73, 64 68 Z" fill="#FB923C" {...inkProps(1.45)} />
          {/* Big front pincer */}
          <path d="M88 69 Q104 64 104 53 Q97 53 96 60 Q91 53 86 58 Z" fill="#EA580C" {...inkProps(1.3)} />
          {/* Eye stalks */}
          <path d="M73 59 L71 48 M84 59 L86 48" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <Eyes x1={71} y1={46} x2={86} y2={46} startled={startled} radius={2.35} />
        </svg>
      );

    case 'dugong':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluked whale-like tail */}
          <path d="M25 65 L10 54 Q17 65 10 77 L27 69 Z" fill="#94A3B8" {...inkProps(1.45)} />
          {/* Plump sea-cow body */}
          <path d="M24 66 C24 42, 68 38, 92 48 C102 53, 102 71, 88 76 C64 82, 26 79, 24 66 Z" fill="#CBD5E1" {...inkProps()} />
          <ellipse cx="62" cy="70" rx="22" ry="7" fill="#F1F5F9" opacity={0.8} />
          {/* Paddle flipper */}
          <path d="M65 68 Q54 87 68 87 Q76 80 73 67 Z" fill="#94A3B8" {...inkProps(1.35)} />
          {/* Whiskered soft muzzle */}
          <ellipse cx="95" cy="61" rx="8.5" ry="7" fill="#E2E8F0" {...inkProps(1.3)} />
          <circle cx="93" cy="61" r="1.3" fill={INK} />
          <circle cx="99" cy="61" r="1.3" fill={INK} />
          <CheekBlush x1={84} y1={63} r={2.8} />
          <Eyes x1={84} y1={52} startled={startled} radius={2.3} />
        </svg>
      );

    case 'mandarin_fish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 60 L10 44 L14 60 L10 76 Z" fill="#2563EB" {...inkProps(1.4)} />
          <path d="M40 43 L48 22 L62 41 Z" fill="#F97316" {...inkProps(1.35)} />
          <path d="M42 77 L50 94 L64 76 Z" fill="#10B981" {...inkProps(1.35)} />
          {/* Psychedelic reef body */}
          <path d="M24 60 C24 38, 92 38, 96 60 C92 82, 24 82, 24 60 Z" fill="#3B82F6" {...inkProps()} />
          <path d="M36 56 Q48 45 58 58 T78 56" fill="none" stroke="#FB923C" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 67 Q52 74 64 64 T82 66" fill="none" stroke="#4ADE80" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 62 Q48 72 58 77 Q67 72 64 62 Z" fill="#FACC15" {...inkProps(1.2)} />
          <Eyes x1={83} y1={54} color="#FDE047" startled={startled} radius={2.4} />
        </svg>
      );

    case 'spotted_eagle_ray':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Whip tail */}
          <path d="M60 76 Q56 96 62 110" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
          {/* Angular swept wings */}
          <path d="M60 36 L108 56 L60 80 L12 56 Z" fill="#1E293B" {...inkProps()} />
          {/* Dotted white constellation spots */}
          <g fill="#FFFDF9" opacity={0.9}>
            <circle cx="38" cy="55" r="2.2" />
            <circle cx="48" cy="60" r="2" />
            <circle cx="42" cy="65" r="1.8" />
            <circle cx="82" cy="55" r="2.2" />
            <circle cx="72" cy="60" r="2" />
            <circle cx="78" cy="65" r="1.8" />
          </g>
          {/* Duckbill snout */}
          <path d="M52 38 Q60 22 68 38 Z" fill="#334155" {...inkProps(1.35)} />
          <Eyes x1={53} y1={42} x2={67} y2={42} color="#FEF08A" startled={startled} radius={2.15} />
        </svg>
      );

    case 'damselfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M28 60 L12 45 L18 60 L12 75 Z" fill="#38BDF8" {...inkProps(1.4)} />
          <path d="M40 44 Q58 29 76 44 Z" fill="#0EA5E9" {...inkProps(1.35)} />
          <path d="M26 60 C26 38, 92 38, 95 60 C92 82, 26 82, 26 60 Z" fill="#0EA5E9" {...inkProps()} />
          <path d="M35 66 C48 80, 78 80, 91 64 C74 71, 48 71, 35 66 Z" fill="#FDE047" />
          <path d="M61 61 Q50 71 59 76 Q67 71 64 61 Z" fill="#7DD3FC" {...inkProps(1.2)} />
          <CheekBlush x1={81} y1={63} r={2.5} />
          <Eyes x1={83} y1={54} startled={startled} radius={2.4} />
        </svg>
      );

    case 'butterflyfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 60 L13 48 L16 60 L13 72 Z" fill="#FDE047" {...inkProps(1.4)} />
          <path d="M25 60 C28 32, 84 32, 92 56 L104 60 L92 64 C84 88, 28 88, 25 60 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Golden wing edges */}
          <path d="M34 45 C44 35, 70 36, 78 46 C64 44, 46 44, 34 45 Z" fill="#FACC15" />
          <path d="M34 75 C44 85, 70 84, 78 74 C64 76, 46 76, 34 75 Z" fill="#FACC15" />
          {/* Dark eye band & decoy tail spot */}
          <path d="M78 44 L81 76" stroke="#1E293B" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="42" cy="54" r="5" fill="#1E293B" stroke="#FFFDF9" strokeWidth="1.5" />
          <path d="M44 60 L66 60 M48 66 L68 66" {...sketchProps(1.2, 0.45)} />
          <Eyes x1={81} y1={54} color="#FFFFFF" startled={startled} radius={2.15} />
        </svg>
      );

    case 'cleaner_shrimp':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long expressive antennae */}
          <path d="M88 46 Q106 24 114 28 M88 50 Q110 38 114 48" fill="none" stroke="#FFFDF9" strokeWidth="2" strokeLinecap="round" />
          <path d="M88 46 Q106 24 114 28 M88 50 Q110 38 114 48" fill="none" stroke={INK} strokeWidth="0.8" strokeLinecap="round" opacity={0.5} />
          {/* Tiny walking legs */}
          <path d="M52 72 L48 87 M60 72 L58 88 M68 72 L70 87" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" />
          {/* Tail fan */}
          <path d="M28 68 L13 60 L15 72 L13 82 Z" fill="#E11D48" {...inkProps(1.3)} />
          {/* Segmented curved carapace */}
          <path d="M26 70 C28 46, 72 42, 90 54 C92 64, 76 74, 54 74 C38 74, 28 73, 26 70 Z" fill="#FB7185" {...inkProps()} />
          <path d="M36 54 Q58 46 84 54" stroke="#FFFDF9" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M44 52 L45 72 M56 49 L57 73 M68 50 L69 72" {...sketchProps(1.2, 0.55)} />
          <Eyes x1={85} y1={52} startled={startled} radius={2.25} />
        </svg>
      );

    case 'blenny':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M25 68 L11 56 L14 68 L11 80 Z" fill="#F59E0B" {...inkProps(1.35)} />
          {/* Long ribbon dorsal fin */}
          <path d="M26 55 Q56 38 82 48 L82 60 L26 60 Z" fill="#FBBF24" {...inkProps(1.35)} />
          <path d="M24 68 C24 52, 88 46, 94 64 C94 78, 30 82, 24 68 Z" fill="#F59E0B" {...inkProps()} />
          {/* Little whisker cirri */}
          <path d="M84 44 L80 35 M87 44 L88 35" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
          <CheekBlush x1={82} y1={68} r={2.6} />
          <Eyes x1={85} y1={56} startled={startled} radius={2.5} />
        </svg>
      );

    case 'cuttlefish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Wavy skirt fin */}
          <path d="M20 58 Q30 40 48 44 Q64 40 76 50 L74 72 Q58 82 42 76 Q26 80 20 58 Z" fill="#C084FC" {...inkProps(1.35)} />
          {/* Tentacle cluster */}
          <path d="M74 56 Q96 52 103 60 M75 62 Q97 64 103 71 M73 68 Q93 74 96 82" fill="none" stroke="#9333EA" strokeWidth="3.8" strokeLinecap="round" />
          {/* Mantle body */}
          <path d="M24 59 C24 41, 76 41, 82 59 C82 75, 24 75, 24 59 Z" fill="#A855F7" {...inkProps()} />
          {/* Ripple zebra bands */}
          <path d="M36 48 Q42 59 36 70 M49 46 Q55 59 49 72 M62 48 Q67 59 62 70" stroke="#F3E8FF" strokeWidth="2.6" strokeLinecap="round" fill="none" opacity={0.75} />
          <Eyes x1={74} y1={56} color="#FEF08A" startled={startled} radius={2.4} />
        </svg>
      );

    case 'boxfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 60 L12 50 L14 60 L12 70 Z" fill="#FACC15" {...inkProps(1.35)} />
          {/* Cute boxy rounded cube */}
          <path d="M28 48 C28 36, 92 36, 92 48 L92 72 C92 84, 28 84, 28 72 Z" fill="#FDE047" {...inkProps()} />
          <path d="M36 42 L84 42" stroke="#FEF9C3" strokeWidth="3" strokeLinecap="round" opacity={0.7} />
          {/* Polka dots */}
          <g fill="#1E293B">
            <circle cx="44" cy="52" r="2.6" />
            <circle cx="58" cy="48" r="2.4" />
            <circle cx="52" cy="64" r="2.8" />
            <circle cx="67" cy="62" r="2.3" />
            <circle cx="40" cy="70" r="2.2" />
          </g>
          {/* Side paddle fin */}
          <path d="M62 63 Q51 70 59 75 Q67 71 64 63 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <circle cx="94" cy="62" r="2.8" fill="#FB923C" {...inkProps(1.1)} />
          <CheekBlush x1={81} y1={66} r={2.5} />
          <Eyes x1={81} y1={53} startled={startled} radius={2.45} />
        </svg>
      );

    case 'coral_goby':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 62 L13 51 L15 62 L13 73 Z" fill="#FB7185" {...inkProps(1.35)} />
          <path d="M40 46 Q56 32 72 46 Z" fill="#F43F5E" {...inkProps(1.3)} />
          <path d="M25 62 C25 42, 91 42, 94 62 C91 82, 25 82, 25 62 Z" fill="#FB7185" {...inkProps()} />
          <ellipse cx="60" cy="70" rx="22" ry="7" fill="#FFE4E6" opacity={0.78} />
          <path d="M61 63 Q51 71 59 76 Q67 72 64 63 Z" fill="#FECDD3" {...inkProps(1.2)} />
          <CheekBlush x1={80} y1={66} color="#E11D48" r={2.6} />
          <Eyes x1={82} y1={56} startled={startled} radius={2.45} />
        </svg>
      );

    case 'sea_dragon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Kelp-leaf camouflage fronds */}
          <path d="M42 48 Q26 30 22 44 Q28 56 44 54 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <path d="M55 44 Q48 24 38 30 Q42 42 56 46 Z" fill="#FBBF24" {...inkProps(1.3)} />
          <path d="M46 72 Q26 84 32 95 Q44 92 52 76 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <path d="M62 74 Q58 96 70 98 Q74 86 67 74 Z" fill="#FBBF24" {...inkProps(1.3)} />
          {/* Leafy sea dragon spine */}
          <path d="M22 80 C28 96, 42 92, 46 76 C50 60, 62 56, 68 42 L88 38 L88 32 L68 35 C62 24, 52 26, 52 38 C52 52, 40 58, 36 74 C34 82, 26 82, 22 80 Z" fill="#EA580C" {...inkProps()} />
          <Eyes x1={62} y1={33} startled={startled} radius={2.2} />
        </svg>
      );

    case 'sunfish':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tall rudder dorsal & anal paddles */}
          <path d="M46 34 Q48 10 64 26 L62 40 Z" fill="#64748B" {...inkProps(1.45)} />
          <path d="M46 86 Q48 110 64 94 L62 80 Z" fill="#64748B" {...inkProps(1.45)} />
          {/* Big flat mola disc */}
          <path d="M28 60 C28 30, 86 30, 92 60 C86 90, 28 90, 28 60 Z" fill="#94A3B8" {...inkProps()} />
          {/* Scalloped clavus tail edge */}
          <path d="M28 48 Q21 53 27 59 Q21 65 28 71" fill="#64748B" {...inkProps(1.3)} />
          <ellipse cx="64" cy="64" rx="18" ry="16" fill="#CBD5E1" opacity={0.7} />
          <path d="M58 62 Q48 70 57 74 Q64 70 61 62 Z" fill="#E2E8F0" {...inkProps(1.2)} />
          <circle cx="92" cy="61" r="2.2" fill="#475569" />
          <CheekBlush x1={77} y1={63} r={2.8} />
          <Eyes x1={79} y1={52} startled={startled} radius={2.5} />
        </svg>
      );

    case 'whale_shark':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail fin */}
          <path d="M24 62 L8 42 Q15 62 9 80 L26 67 Z" fill="#334155" {...inkProps(1.45)} />
          {/* Dorsal fin */}
          <path d="M48 44 Q50 22 68 42 Z" fill="#334155" {...inkProps(1.4)} />
          {/* Massive gentle giant body */}
          <path d="M22 64 C24 38, 72 34, 98 48 C104 54, 102 70, 86 75 C58 82, 26 76, 22 64 Z" fill="#475569" {...inkProps()} />
          <path d="M34 68 C54 76, 82 74, 96 64 C78 68, 52 70, 34 68 Z" fill="#F8FAFC" />
          {/* Pectoral fin */}
          <path d="M62 66 Q49 86 66 86 Q74 78 70 65 Z" fill="#334155" {...inkProps(1.35)} />
          {/* Constellation polka-dot grid */}
          <g fill="#FFFDF9" opacity={0.9}>
            <circle cx="40" cy="52" r="2" />
            <circle cx="48" cy="50" r="2" />
            <circle cx="56" cy="50" r="2" />
            <circle cx="64" cy="52" r="2" />
            <circle cx="44" cy="59" r="1.8" />
            <circle cx="53" cy="59" r="1.8" />
            <circle cx="62" cy="59" r="1.8" />
            <circle cx="71" cy="57" r="1.8" />
          </g>
          {/* Gill slits */}
          <path d="M77 56 L77 64 M81 56 L81 64 M85 57 L85 63" {...sketchProps(1.2, 0.7)} />
          <Eyes x1={93} y1={54} startled={startled} radius={2.35} />
        </svg>
      );
  }
}
