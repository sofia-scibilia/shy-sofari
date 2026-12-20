import React from 'react';
import { CheekBlush, INK, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export function renderArcticPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    case 'penguin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Webbed golden feet */}
          <path d="M46 90 L38 99 L51 99 Z M74 90 L69 99 L82 99 Z" fill="#F59E0B" {...inkProps(1.35)} />
          {/* Flippers */}
          <path d="M36 56 Q22 68 32 79 Q39 74 40 62 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M84 56 Q98 68 88 79 Q81 74 80 62 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Penguin body */}
          <path d="M36 64 C35 34, 85 34, 84 64 C84 85, 73 93, 60 93 C47 93, 36 85, 36 64 Z" fill="#1E293B" {...inkProps()} />
          <path d="M45 61 C45 45, 75 45, 75 61 C75 81, 68 89, 60 89 C52 89, 45 81, 45 61 Z" fill="#FFFDF9" />
          {/* Golden emperor cheek patches */}
          <ellipse cx="47" cy="40" rx="4.5" ry="6" fill="#FBBF24" />
          <ellipse cx="73" cy="40" rx="4.5" ry="6" fill="#FBBF24" />
          <CheekBlush x1={48} y1={46} x2={72} y2={46} r={2.5} />
          <path d="M56 42 L64 42 L60 49 Z" fill="#F59E0B" {...inkProps(1.25)} />
          <Eyes x1={52} y1={38} x2={68} y2={38} startled={startled} radius={2.35} />
        </svg>
      );

    case 'arctic_fox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy snow plume tail */}
          <path d="M32 72 Q10 66 13 42 Q24 38 35 60 Z" fill="#F8FAFC" {...inkProps(1.45)} />
          <path d="M42 78 L41 99 L47 99 L48 78 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M68 78 L68 99 L74 99 L75 78 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M30 68 C29 52, 52 48, 72 54 C80 58, 80 74, 70 79 C53 84, 31 80, 30 68 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M40 72 Q56 76 70 72" {...sketchProps(1.1, 0.35)} />
          <path d="M35 76 L34 100 L40 100 L42 77 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M61 77 L61 100 L67 100 L68 77 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M67 36 L65 18 L78 29 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M68 28 L67 21 L73 27 Z" fill="#E0F2FE" />
          <path d="M83 36 L90 18 L93 34 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M86 28 L89 21 L91 29 Z" fill="#E0F2FE" />
          <path d="M65 44 C65 30, 95 30, 99 44 C99 52, 89 57, 79 57 C70 57, 65 51, 65 44 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="99" cy="46" r="2.2" fill="#1E293B" />
          <CheekBlush x1={74} y1={50} r={2.8} />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.35} />
        </svg>
      );

    case 'narwhal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluked tail */}
          <path d="M24 62 L9 50 Q16 62 9 74 L26 67 Z" fill="#64748B" {...inkProps(1.4)} />
          {/* Chubby mottled whale body */}
          <path d="M22 64 C22 38, 68 35, 90 48 C96 55, 94 71, 80 76 C56 82, 26 76, 22 64 Z" fill="#94A3B8" {...inkProps()} />
          <path d="M36 68 C54 76, 78 74, 90 64 C74 68, 52 70, 36 68 Z" fill="#F8FAFC" />
          <path d="M59 66 Q48 84 64 84 Q71 76 67 65 Z" fill="#64748B" {...inkProps(1.35)} />
          {/* Spiraled ivory tusk */}
          <path d="M90 52 L114 40 L92 56 Z" fill="#FEF3C7" {...inkProps(1.3)} />
          <path d="M96 50 L98 53 M102 47 L104 49 M108 44 L109 46" {...sketchProps(1, 0.6)} />
          <circle cx="48" cy="52" r="2.5" fill="#475569" opacity={0.45} />
          <circle cx="60" cy="48" r="2.2" fill="#475569" opacity={0.45} />
          <CheekBlush x1={80} y1={59} r={2.6} />
          <Eyes x1={82} y1={52} startled={startled} radius={2.35} />
        </svg>
      );

    case 'polar_bear':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="24" cy="64" r="5" fill="#FFFDF9" {...inkProps(1.35)} />
          <path d="M36 76 L35 100 L44 100 L45 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M64 76 L64 100 L73 100 L74 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          {/* Big gentle snow bear body */}
          <path d="M23 66 C22 44, 48 39, 72 44 C84 48, 86 70, 74 79 C55 86, 25 81, 23 66 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M29 75 L28 101 L38 101 L39 76 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <path d="M58 76 L58 101 L68 101 L69 76 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <SketchHatch x={44} y={56} count={3} dx={5} dy={1.5} len={4} opacity={0.28} />
          {/* Rounded ears & head */}
          <circle cx="71" cy="34" r="5.5" fill="#FFFDF9" {...inkProps(1.35)} />
          <circle cx="71" cy="34" r="2.5" fill="#BAE6FD" />
          <circle cx="89" cy="34" r="5.5" fill="#FFFDF9" {...inkProps(1.35)} />
          <circle cx="89" cy="34" r="2.5" fill="#BAE6FD" />
          <path d="M67 46 C67 32, 95 32, 99 46 C99 56, 90 61, 80 60 C71 59, 67 54, 67 46 Z" fill="#FFFDF9" {...inkProps()} />
          <ellipse cx="94" cy="52" rx="6" ry="4.5" fill="#E0F2FE" />
          <circle cx="98" cy="50" r="2.4" fill="#1E293B" />
          <CheekBlush x1={76} y1={52} r={2.8} />
          <Eyes x1={79} y1={44} x2={89} y2={44} startled={startled} radius={2.35} />
        </svg>
      );

    case 'walrus':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M24 72 Q12 79 18 87 Q28 85 32 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M64 74 Q54 94 69 94 Q75 86 72 74 Z" fill="#78350F" {...inkProps(1.4)} />
          {/* Blubbery brown walrus body */}
          <path d="M24 68 C24 44, 54 40, 76 48 C84 54, 84 76, 70 81 C50 86, 26 80, 24 68 Z" fill="#92400E" {...inkProps()} />
          <SketchHatch x={42} y={58} count={3} dx={5} dy={1.5} len={4} opacity={0.35} />
          {/* Head, ivory tusks & bristly moustache */}
          <path d="M66 48 C66 33, 94 33, 96 48 C96 60, 88 65, 80 65 C71 65, 66 59, 66 48 Z" fill="#B45309" {...inkProps()} />
          <path d="M77 62 L75 80 L81 63 Z M89 62 L91 80 L85 63 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <ellipse cx="83" cy="56" rx="11" ry="6.5" fill="#D6C4B0" {...inkProps(1.25)} />
          <Whiskers cx={83} cy={57} side="both" len={9} />
          <CheekBlush x1={72} y1={53} r={2.6} />
          <Eyes x1={76} y1={45} x2={88} y2={45} startled={startled} radius={2.3} />
        </svg>
      );

    case 'beluga':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M25 63 L10 50 Q17 63 10 76 L27 68 Z" fill="#E0F2FE" {...inkProps(1.45)} />
          {/* Snow-white whale with iconic rounded melon forehead */}
          <path d="M24 65 C24 40, 62 36, 84 42 C96 42, 102 52, 99 63 C95 73, 82 77, 64 78 C42 79, 26 75, 24 65 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M36 68 C52 75, 76 74, 92 64" {...sketchProps(1.1, 0.3)} />
          <path d="M61 66 Q50 85 66 85 Q73 77 70 65 Z" fill="#E0F2FE" {...inkProps(1.35)} />
          <CheekBlush x1={84} y1={60} r={2.8} />
          <path d="M88 61 Q93 64 97 60" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={86} y1={52} startled={startled} radius={2.35} />
        </svg>
      );

    case 'snowy_owl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M48 90 L46 100 M72 90 L74 100" stroke="#475569" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M46 84 L50 97 L60 94 L70 97 L74 84 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          <path d="M34 62 C32 34, 88 34, 86 62 C86 84, 74 92, 60 92 C46 92, 34 84, 34 62 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Subtle winter barring flecks */}
          <path d="M44 64 L49 64 M68 64 L73 64 M50 74 L55 74 M64 74 L69 74" stroke="#475569" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M35 56 C28 66, 31 82, 42 84 C45 74, 44 62, 35 56 Z" fill="#F1F5F9" {...inkProps(1.4)} />
          <path d="M85 56 C92 66, 89 82, 78 84 C75 74, 76 62, 85 56 Z" fill="#F1F5F9" {...inkProps(1.4)} />
          <circle cx="60" cy="39" r="17" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M57 43 L63 43 L60 49 Z" fill="#1E293B" {...inkProps(1.2)} />
          <Eyes x1={51} y1={37} x2={69} y2={37} color="#FACC15" startled={startled} radius={2.45} />
        </svg>
      );

    case 'harp_seal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Hind tail flippers */}
          <path d="M24 72 L10 66 L15 76 L10 86 L28 79 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          {/* Fluffy white pup body */}
          <path d="M24 72 C24 50, 56 46, 82 54 C94 58, 96 74, 82 80 C58 86, 26 83, 24 72 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M54 68 Q44 85 60 85 Q67 77 63 67 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          <SketchHatch x={44} y={60} count={3} dx={5} dy={1.5} len={4} opacity={0.28} />
          <CheekBlush x1={74} y1={63} x2={91} y2={63} r={2.9} />
          <Whiskers cx={86} cy={63} side="both" len={8.5} />
          <circle cx="88" cy="59" r="2.5" fill="#1E293B" />
          <Eyes x1={76} y1={55} x2={89} y2={55} startled={startled} radius={2.5} />
        </svg>
      );

    case 'puffin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 90 L38 99 L51 99 Z M74 90 L69 99 L81 99 Z" fill="#F97316" {...inkProps(1.35)} />
          <path d="M36 64 C35 38, 85 38, 84 64 C84 84, 72 91, 60 91 C48 91, 36 84, 36 64 Z" fill="#1E293B" {...inkProps()} />
          <path d="M45 62 C45 48, 75 48, 75 62 C75 80, 68 88, 60 88 C52 88, 45 80, 45 62 Z" fill="#FFFDF9" />
          <circle cx="60" cy="38" r="14" fill="#1E293B" {...inkProps(1.45)} />
          <ellipse cx="62" cy="39" rx="10" ry="9" fill="#FFFDF9" />
          {/* Iconic striped triangle puffin beak */}
          <path d="M70 35 L87 41 L70 47 Z" fill="#F97316" {...inkProps(1.3)} />
          <path d="M70 37 L77 41 L70 45 Z" fill="#FACC15" />
          <Eyes x1={63} y1={36} startled={startled} radius={2.35} />
        </svg>
      );

    case 'reindeer':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 67 Q20 62 24 55 Q29 56 33 62 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <path d="M39 76 L37 104 L42 104 L45 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M68 76 L68 104 L73 104 L74 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M29 66 C28 51, 50 48, 71 53 C80 57, 81 74, 71 79 C54 83, 30 80, 29 66 Z" fill="#92400E" {...inkProps()} />
          {/* Fluffy snow neck ruff */}
          <path d="M64 56 Q78 52 82 68 Q68 73 62 64 Z" fill="#FFFBEB" />
          <path d="M33 75 L31 104 L36 104 L39 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <path d="M62 76 L62 104 L67 104 L68 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <path d="M64 58 Q68 38 74 28 L84 32 Q80 48 74 66 Z" fill="#92400E" {...inkProps(1.4)} />
          {/* Antlers */}
          <g fill="none" stroke="#D6C4B0" strokeWidth="2.8" strokeLinecap="round">
            <path d="M76 26 Q66 13 62 5 M69 17 L60 15" />
            <path d="M84 26 Q94 13 98 5 M91 17 L100 15" />
          </g>
          <path d="M73 33 C73 23, 92 23, 97 34 C99 41, 91 45, 83 44 C76 44, 73 39, 73 33 Z" fill="#B45309" {...inkProps()} />
          <circle cx="97" cy="36" r="2.1" fill="#1E293B" />
          <CheekBlush x1={81} y1={39} r={2.4} />
          <Eyes x1={84} y1={32} startled={startled} radius={2.3} />
        </svg>
      );

    case 'arctic_hare':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="32" cy="76" r="7.5" fill="#FFFDF9" {...inkProps(1.4)} />
          <ellipse cx="64" cy="90" rx="14" ry="5" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M36 70 C36 52, 74 52, 76 74 C76 86, 65 90, 56 90 C44 90, 36 82, 36 70 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Black-tipped ears */}
          <ellipse cx="59" cy="24" rx="5.5" ry="15" fill="#FFFDF9" {...inkProps(1.4)} transform="rotate(-12 59 24)" />
          <path d="M54 11 Q57 8 60 12 L57 16 Z" fill="#1E293B" />
          <ellipse cx="72" cy="24" rx="5.5" ry="15" fill="#FFFDF9" {...inkProps(1.4)} transform="rotate(8 72 24)" />
          <path d="M70 11 Q73 8 76 12 L73 16 Z" fill="#1E293B" />
          <path d="M51 48 C51 35, 83 35, 85 48 C85 59, 77 63, 68 63 C59 63, 51 58, 51 48 Z" fill="#FFFDF9" {...inkProps()} />
          <CheekBlush x1={62} y1={54} x2={80} y2={54} r={2.8} />
          <Whiskers cx={82} cy={54} len={7} />
          <path d="M82 50 L86 50 L84 53 Z" fill="#FB7185" />
          <Eyes x1={74} y1={46} startled={startled} radius={2.45} />
        </svg>
      );

    case 'musk_ox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M36 80 L35 97 L43 97 L44 80 Z" fill="#451A03" {...inkProps(1.4)} />
          <path d="M64 80 L64 97 L72 97 L72 80 Z" fill="#451A03" {...inkProps(1.4)} />
          {/* Shaggy floor-length coat */}
          <path d="M22 68 C22 44, 52 38, 76 46 C86 52, 86 78, 74 84 L65 80 L55 86 L45 80 L34 85 C25 82, 22 76, 22 68 Z" fill="#57311A" {...inkProps()} />
          <path d="M36 58 L35 76 M48 56 L47 76 M60 58 L59 76" {...sketchProps(1.2, 0.5)} />
          {/* Swooping horns & boss */}
          <path d="M74 34 C66 44, 62 56, 70 58" fill="none" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" />
          <path d="M89 34 C97 44, 102 56, 94 58" fill="none" stroke="#FFFBEB" strokeWidth="4" strokeLinecap="round" />
          <path d="M71 48 C71 35, 93 35, 95 48 C95 58, 88 63, 82 63 C75 63, 71 57, 71 48 Z" fill="#78350F" {...inkProps()} />
          <Eyes x1={78} y1={46} x2={87} y2={46} startled={startled} radius={2.2} />
        </svg>
      );

    case 'orca':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M24 64 L9 50 Q16 64 9 78 L26 69 Z" fill="#0F172A" {...inkProps(1.45)} />
          {/* Tall iconic dorsal fin */}
          <path d="M48 44 L54 14 L68 42 Z" fill="#0F172A" {...inkProps(1.45)} />
          {/* Orca body + crisp white eye-patch & belly */}
          <path d="M22 65 C24 38, 72 34, 98 50 C102 58, 98 72, 82 76 C56 82, 26 76, 22 65 Z" fill="#0F172A" {...inkProps()} />
          <path d="M38 69 C56 76, 82 74, 94 64 C78 68, 52 70, 38 69 Z" fill="#FFFDF9" />
          <ellipse cx="83" cy="51" rx="7" ry="4" fill="#FFFDF9" transform="rotate(-14 83 51)" />
          <path d="M62 66 Q50 86 67 86 Q74 78 70 65 Z" fill="#1E293B" {...inkProps(1.35)} />
          <Eyes x1={90} y1={55} color="#FFFFFF" startled={startled} radius={2.25} />
        </svg>
      );

    case 'lemming':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="32" cy="76" r="4.5" fill="#92400E" {...inkProps(1.3)} />
          <ellipse cx="46" cy="83" rx="6.5" ry="4" fill="#78350F" {...inkProps(1.25)} />
          <ellipse cx="70" cy="83" rx="6.5" ry="4" fill="#78350F" {...inkProps(1.25)} />
          <path d="M31 68 C30 46, 62 42, 80 54 C88 62, 85 80, 62 83 C42 84, 31 78, 31 68 Z" fill="#B45309" {...inkProps()} />
          <path d="M38 56 Q56 46 74 54" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" fill="none" />
          <ellipse cx="64" cy="74" rx="14" ry="7" fill="#FEF3C7" />
          <CheekBlush x1={68} y1={63} x2={84} y2={63} r={2.8} />
          <Whiskers cx={86} cy={61} len={7} />
          <circle cx="88" cy="59" r="2.2" fill="#1C1917" />
          <Eyes x1={77} y1={54} startled={startled} radius={2.45} />
        </svg>
      );

    case 'sea_otter':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M31 74 Q10 82 11 71 Q18 65 34 65 Z" fill="#78350F" {...inkProps(1.45)} />
          <ellipse cx="42" cy="84" rx="6.5" ry="4" fill="#451A03" {...inkProps(1.3)} />
          <ellipse cx="68" cy="84" rx="6.5" ry="4" fill="#451A03" {...inkProps(1.3)} />
          <path d="M26 68 C26 52, 54 48, 76 54 C84 58, 84 76, 72 80 C52 86, 28 81, 26 68 Z" fill="#92400E" {...inkProps()} />
          {/* Creamy face */}
          <circle cx="71" cy="41" r="4" fill="#78350F" {...inkProps(1.25)} />
          <circle cx="91" cy="41" r="4" fill="#78350F" {...inkProps(1.25)} />
          <path d="M66 50 C66 35, 96 35, 96 50 C96 61, 88 65, 81 65 C73 65, 66 60, 66 50 Z" fill="#FEF3C7" {...inkProps()} />
          <CheekBlush x1={73} y1={56} x2={91} y2={56} r={2.6} />
          <Whiskers cx={83} cy={57} side="both" len={8.5} />
          <path d="M80 54 Q83 52 86 54 Q83 57 80 54 Z" fill="#1C1917" />
          <Eyes x1={76} y1={48} x2={88} y2={48} startled={startled} radius={2.35} />
        </svg>
      );

    case 'ptarmigan':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 80 L50 94 M63 80 L64 94" stroke="#CBD5E1" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M31 64 L14 68 L20 77 L38 71 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M33 60 C33 38, 66 36, 79 52 C85 62, 80 81, 58 82 C40 83, 33 73, 33 60 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M38 59 C46 50, 62 52, 64 64 C56 71, 42 69, 38 59 Z" fill="#F1F5F9" {...inkProps(1.3)} />
          {/* Crimson eyebrow comb */}
          <path d="M69 40 Q74 35 78 40" stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M78 48 L91 52 L78 55 Z" fill="#1E293B" {...inkProps(1.2)} />
          <Eyes x1={72} y1={46} startled={startled} radius={2.3} />
        </svg>
      );

    case 'wolverine':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 68 Q13 62 17 48 Q24 49 31 64 Z" fill="#451A03" {...inkProps(1.4)} />
          <path d="M36 77 L35 95 L43 95 L44 77 Z" fill="#291E17" {...inkProps(1.4)} />
          <path d="M63 77 L63 95 L71 95 L71 77 Z" fill="#291E17" {...inkProps(1.4)} />
          <path d="M25 68 C25 48, 52 44, 74 50 C84 54, 85 73, 73 79 C55 85, 26 81, 25 68 Z" fill="#451A03" {...inkProps()} />
          {/* Pale caramel side stripe */}
          <path d="M30 62 Q52 54 74 60" stroke="#D97706" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          <circle cx="71" cy="39" r="4.5" fill="#451A03" {...inkProps(1.25)} />
          <path d="M68 53 C68 40, 94 40, 98 53 C98 62, 89 67, 81 66 C73 65, 68 60, 68 53 Z" fill="#57311A" {...inkProps()} />
          <circle cx="98" cy="55" r="2.2" fill="#0F172A" />
          <Eyes x1={81} y1={48} x2={90} y2={48} color="#FEF08A" startled={startled} radius={2.2} />
        </svg>
      );

    case 'ermine':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* White tail with black tip */}
          <path d="M29 72 Q12 68 15 50 Q23 48 32 64 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <circle cx="17" cy="51" r="4" fill="#1E293B" />
          <path d="M30 68 C29 53, 52 50, 74 55 C82 59, 82 74, 70 79 C52 83, 31 79, 30 68 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="71" cy="35" r="4.5" fill="#FFFDF9" {...inkProps(1.3)} />
          <circle cx="88" cy="35" r="4.5" fill="#FFFDF9" {...inkProps(1.3)} />
          <path d="M67 45 C67 33, 93 33, 95 45 C95 54, 87 58, 80 58 C72 58, 67 53, 67 45 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="95" cy="48" r="1.9" fill="#FB7185" />
          <CheekBlush x1={74} y1={51} r={2.5} />
          <Whiskers cx={90} cy={50} len={7} />
          <Eyes x1={77} y1={43} x2={87} y2={43} startled={startled} radius={2.25} />
        </svg>
      );

    case 'arctic_tern':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Forked swallow tail */}
          <path d="M32 66 L10 60 L22 68 L12 78 L36 72 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          <path d="M46 52 C28 24, 14 30, 26 52 C34 62, 46 62, 56 58 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M34 62 C34 44, 64 42, 76 54 C82 62, 76 76, 56 78 C40 79, 34 71, 34 62 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="69" cy="42" r="11" fill="#FFFDF9" {...inkProps(1.4)} />
          {/* Black cap */}
          <path d="M58 38 C60 30, 77 30, 79 38 C74 39, 64 39, 58 38 Z" fill="#1E293B" />
          <path d="M80 41 L97 44 L80 47 Z" fill="#EF4444" {...inkProps(1.25)} />
          <Eyes x1={72} y1={40} startled={startled} radius={2.15} />
        </svg>
      );

    case 'king_eider':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 82 L44 95 M64 82 L66 95" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M29 66 C29 46, 62 44, 77 56 C83 64, 79 80, 58 82 C38 83, 29 76, 29 66 Z" fill="#1E293B" {...inkProps()} />
          <path d="M52 54 C65 52, 78 58, 76 72 C70 79, 56 79, 52 68 Z" fill="#FBCFE8" />
          {/* Powder blue crown */}
          <circle cx="69" cy="41" r="12" fill="#93C5FD" {...inkProps(1.4)} />
          <ellipse cx="69" cy="46" rx="8" ry="5" fill="#A7F3D0" />
          {/* Bright orange bill knob */}
          <path d="M77 36 Q84 30 88 38 L95 42 L79 46 Z" fill="#F97316" {...inkProps(1.3)} />
          <Eyes x1={72} y1={40} startled={startled} radius={2.2} />
        </svg>
      );

    case 'snow_bunting':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 80 L49 95 M63 80 L64 95" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 64 L14 68 L20 77 L38 71 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M33 60 C33 38, 66 36, 79 52 C85 62, 80 81, 58 82 C40 83, 33 73, 33 60 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M38 59 C46 50, 62 52, 64 64 C56 71, 42 69, 38 59 Z" fill="#FDBA74" {...inkProps(1.25)} />
          <path d="M78 48 L89 52 L78 55 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <CheekBlush x1={70} y1={54} r={2.4} />
          <Eyes x1={71} y1={47} startled={startled} radius={2.35} />
        </svg>
      );

    case 'guillemot':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 90 L39 99 L51 99 Z M74 90 L69 99 L81 99 Z" fill="#EF4444" {...inkProps(1.3)} />
          <path d="M36 64 C35 34, 85 34, 84 64 C84 85, 73 93, 60 93 C47 93, 36 85, 36 64 Z" fill="#1E293B" {...inkProps()} />
          <path d="M45 61 C45 45, 75 45, 75 61 C75 81, 68 89, 60 89 C52 89, 45 81, 45 61 Z" fill="#FFFDF9" />
          <ellipse cx="44" cy="64" rx="5" ry="9" fill="#FFFDF9" />
          <path d="M68 38 L86 42 L68 46 Z" fill="#1E293B" {...inkProps(1.25)} />
          <Eyes x1={63} y1={37} color="#FFFFFF" startled={startled} radius={2.2} />
        </svg>
      );

    case 'ice_crab':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M34 72 L18 82 L14 94 M38 78 L26 92 L24 102 M86 72 L102 82 L106 94 M82 78 L94 92 L96 102" fill="none" stroke="#38BDF8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M34 56 Q16 42 22 28 L31 37 L38 28 Q44 42 36 56 Z" fill="#0EA5E9" {...inkProps(1.4)} />
          <path d="M86 56 Q104 42 98 28 L89 37 L82 28 Q76 42 84 56 Z" fill="#0EA5E9" {...inkProps(1.4)} />
          <path d="M28 66 C28 42, 92 42, 92 66 C92 80, 78 84, 60 84 C42 84, 28 80, 28 66 Z" fill="#BAE6FD" {...inkProps()} />
          <CheekBlush x1={43} y1={68} x2={77} y2={68} r={2.8} />
          <Eyes x1={48} y1={52} x2={72} y2={52} startled={startled} radius={2.5} />
        </svg>
      );

    case 'aurora_krill':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M88 46 Q106 24 114 28 M88 50 Q110 38 114 48" fill="none" stroke="#67E8F9" strokeWidth="2" strokeLinecap="round" />
          <path d="M52 72 L48 87 M60 72 L58 88 M68 72 L70 87" stroke="#A7F3D0" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M28 68 L13 60 L15 72 L13 82 Z" fill="#2DD4BF" {...inkProps(1.3)} />
          <path d="M26 70 C28 46, 72 42, 90 54 C92 64, 76 74, 54 74 C38 74, 28 73, 26 70 Z" fill="#67E8F9" {...inkProps()} />
          <path d="M44 52 L45 72 M56 49 L57 73 M68 50 L69 72" {...sketchProps(1.2, 0.55)} />
          <Eyes x1={85} y1={52} startled={startled} radius={2.25} />
        </svg>
      );

    case 'ringed_seal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M24 72 L10 66 L15 76 L10 86 L28 79 Z" fill="#64748B" {...inkProps(1.4)} />
          <path d="M24 72 C24 50, 56 46, 82 54 C94 58, 96 74, 82 80 C58 86, 26 83, 24 72 Z" fill="#94A3B8" {...inkProps()} />
          <g fill="none" stroke="#FFFDF9" strokeWidth="1.8" opacity={0.85}>
            <circle cx="44" cy="63" r="4" />
            <circle cx="58" cy="59" r="3.5" />
            <circle cx="52" cy="71" r="3.2" />
          </g>
          <path d="M54 68 Q44 85 60 85 Q67 77 63 67 Z" fill="#64748B" {...inkProps(1.35)} />
          <CheekBlush x1={74} y1={63} x2={91} y2={63} r={2.8} />
          <Whiskers cx={86} cy={63} side="both" len={8} />
          <circle cx="88" cy="59" r="2.4" fill="#1E293B" />
          <Eyes x1={76} y1={55} x2={89} y2={55} startled={startled} radius={2.45} />
        </svg>
      );

    case 'gyrfalcon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 80 L49 95 M63 80 L64 95" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M31 68 L13 78 L21 86 L39 74 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M34 61 C34 41, 63 39, 75 53 C80 62, 76 79, 57 81 C40 82, 34 72, 34 61 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M38 60 C46 50, 62 53, 64 65 C57 72, 42 70, 38 60 Z" fill="#CBD5E1" {...inkProps(1.3)} />
          <SketchHatch x={47} y={62} count={3} dx={4} dy={1.5} len={3.5} opacity={0.45} />
          <circle cx="67" cy="40" r="12" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M77 38 L89 41 Q85 47 77 44 Z" fill="#64748B" {...inkProps(1.3)} />
          <Eyes x1={71} y1={37} startled={startled} radius={2.3} />
        </svg>
      );

    case 'arctic_porpoise':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 66 L10 53 Q18 66 10 80 L28 70 Z" fill="#475569" {...inkProps(1.45)} />
          <path d="M24 68 C26 42, 68 38, 94 50 C100 56, 98 70, 82 75 C56 81, 28 77, 24 68 Z" fill="#64748B" {...inkProps()} />
          <path d="M36 68 C50 74, 76 70, 89 60 C77 65, 52 68, 36 68 Z" fill="#F8FAFC" />
          <path d="M62 66 Q50 84 65 84 Q72 76 69 65 Z" fill="#475569" {...inkProps(1.35)} />
          <Eyes x1={87} y1={52} startled={startled} radius={2.35} />
        </svg>
      );

    case 'arctic_wolf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 68 Q12 62 15 45 Q24 44 33 62 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L73 100 L74 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M28 67 C27 52, 50 48, 70 53 C80 57, 81 74, 71 79 C54 83, 30 80, 28 67 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M69 35 L66 17 L78 29 Z" fill="#FFFDF9" {...inkProps(1.35)} />
          <path d="M84 35 L91 17 L94 33 Z" fill="#FFFDF9" {...inkProps(1.35)} />
          <path d="M67 43 C67 30, 95 30, 99 44 C99 52, 90 56, 80 56 C71 56, 67 51, 67 43 Z" fill="#FFFDF9" {...inkProps()} />
          <circle cx="99" cy="46" r="2.2" fill="#0F172A" />
          <CheekBlush x1={76} y1={49} r={2.5} />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={78} y1={40} x2={88} y2={40} color="#38BDF8" startled={startled} radius={2.3} />
        </svg>
      );

    case 'snow_lynx':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 66 Q20 61 23 53 Q29 53 33 61 Z" fill="#F1F5F9" {...inkProps(1.35)} />
          <path d="M39 76 L37 99 L46 99 L46 76 Z" fill="#CBD5E1" {...inkProps(1.4)} />
          <path d="M66 76 L65 99 L74 99 L73 76 Z" fill="#CBD5E1" {...inkProps(1.4)} />
          <path d="M29 67 C28 52, 50 48, 70 54 C79 58, 79 74, 69 79 C53 83, 30 80, 29 67 Z" fill="#F8FAFC" {...inkProps()} />
          <circle cx="46" cy="63" r="2.2" fill="#94A3B8" />
          <circle cx="57" cy="60" r="2" fill="#94A3B8" />
          <circle cx="62" cy="68" r="2.2" fill="#94A3B8" />
          <path d="M33 75 L31 100 L40 100 L40 76 Z" fill="#F8FAFC" {...inkProps(1.45)} />
          <path d="M60 76 L59 100 L68 100 L67 76 Z" fill="#F8FAFC" {...inkProps(1.45)} />
          <path d="M69 35 L68 17 L79 29 Z" fill="#F8FAFC" {...inkProps(1.35)} />
          <path d="M68 17 L64 8 M68 17 L68 7" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M85 35 L91 17 L94 33 Z" fill="#F8FAFC" {...inkProps(1.35)} />
          <path d="M91 17 L95 8 M91 17 L91 7" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M65 44 C65 30, 96 30, 96 44 C99 52, 91 58, 82 57 C72 58, 63 52, 65 44 Z" fill="#FFFDF9" {...inkProps()} />
          <CheekBlush x1={74} y1={49} x2={89} y2={49} r={2.5} />
          <Whiskers cx={82} cy={50} side="both" len={7.5} />
          <Eyes x1={76} y1={41} x2={87} y2={41} color="#38BDF8" startled={startled} radius={2.35} />
        </svg>
      );

    case 'bowhead_whale':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M24 62 L8 46 Q15 62 9 78 L26 67 Z" fill="#1E293B" {...inkProps(1.45)} />
          {/* Massive arched bowhead silhouette */}
          <path d="M22 65 C22 36, 70 30, 98 48 C104 56, 100 72, 84 76 C56 82, 26 76, 22 65 Z" fill="#1E293B" {...inkProps()} />
          {/* White chin patch */}
          <path d="M76 68 Q94 68 98 58 Q96 72 80 74 Z" fill="#FFFDF9" />
          <path d="M38 56 Q56 46 74 52" stroke="#64748B" strokeWidth="1.4" strokeLinecap="round" fill="none" opacity={0.6} />
          <path d="M62 66 Q49 86 66 86 Q74 78 70 65 Z" fill="#334155" {...inkProps(1.35)} />
          <Eyes x1={88} y1={52} color="#FFFFFF" startled={startled} radius={2.35} />
        </svg>
      );
  }
}
