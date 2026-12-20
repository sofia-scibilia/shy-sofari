import React from 'react';
import { CheekBlush, INK, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export function renderWoodlandPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    case 'hedgehog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Spiky hand-drawn quill crown */}
          <path d="M22 72 L15 62 L24 58 L19 46 L31 46 L30 34 L42 38 L46 26 L56 35 L65 26 L70 38 L82 35 L80 48 L88 55 L78 78 Z" fill="#78350F" {...inkProps()} />
          <path d="M35 46 L39 54 M48 40 L51 49 M62 40 L63 49 M72 48 L70 56" {...sketchProps(1.25, 0.55)} />
          {/* Little tucked feet */}
          <ellipse cx="44" cy="81" rx="5.5" ry="3.5" fill="#D97706" {...inkProps(1.25)} />
          <ellipse cx="72" cy="81" rx="5.5" ry="3.5" fill="#D97706" {...inkProps(1.25)} />
          {/* Cream face & belly */}
          <path d="M40 72 C40 50, 74 44, 89 56 C96 62, 98 71, 88 77 C72 84, 42 82, 40 72 Z" fill="#FDE68A" {...inkProps()} />
          {/* Rounded ear */}
          <circle cx="67" cy="48" r="5" fill="#FDE68A" {...inkProps(1.3)} />
          <circle cx="67" cy="48" r="2.2" fill="#FDBA74" />
          <CheekBlush x1={74} y1={68} r={2.8} />
          <Whiskers cx={90} cy={67} len={7} />
          <circle cx="96" cy="64" r="2.5" fill="#1C1917" />
          <Eyes x1={80} y1={59} startled={startled} radius={2.4} />
        </svg>
      );

    case 'barn_owl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Talons */}
          <path d="M48 90 L46 100 M48 100 L43 102 M48 100 L52 102 M72 90 L74 100 M74 100 L69 102 M74 100 L78 102" fill="none" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Tail feathers */}
          <path d="M46 84 L50 97 L60 94 L70 97 L74 84 Z" fill="#B45309" {...inkProps(1.35)} />
          {/* Plump feathered body */}
          <path d="M34 62 C32 36, 88 36, 86 62 C86 84, 74 92, 60 92 C46 92, 34 84, 34 62 Z" fill="#D97706" {...inkProps()} />
          {/* Creamy breast with delicate speckles */}
          <path d="M43 60 C43 48, 77 48, 77 60 C77 80, 69 89, 60 89 C51 89, 43 80, 43 60 Z" fill="#FFFBEB" {...inkProps(1.2)} />
          <SketchHatch x={52} y={66} count={3} dx={5.5} dy={1} len={3} opacity={0.35} />
          {/* Folded wings */}
          <path d="M35 56 C28 66, 31 82, 42 84 C45 74, 44 62, 35 56 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M85 56 C92 66, 89 82, 78 84 C75 74, 76 62, 85 56 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Heart-shaped barn owl facial disc */}
          <path d="M40 38 C40 24, 80 24, 80 38 C80 51, 66 57, 60 59 C54 57, 40 51, 40 38 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <CheekBlush x1={46} y1={46} x2={74} y2={46} r={2.5} />
          {/* Hooked gold beak */}
          <path d="M57 44 L63 44 L60 51 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={50} y1={39} x2={70} y2={39} startled={startled} radius={2.5} />
        </svg>
      );

    case 'red_fox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bushy white-tipped tail */}
          <path d="M32 72 Q10 66 13 42 Q24 38 35 60 Z" fill="#EA580C" {...inkProps(1.45)} />
          <path d="M13 42 Q20 39 24 47 Q16 52 13 42 Z" fill="#FFFDF9" />
          {/* Far paws */}
          <path d="M42 78 L41 99 L47 99 L48 78 Z" fill="#7C2D12" {...inkProps(1.35)} />
          <path d="M68 78 L68 99 L74 99 L75 78 Z" fill="#7C2D12" {...inkProps(1.35)} />
          {/* Ginger body */}
          <path d="M30 68 C29 52, 52 48, 72 54 C80 58, 80 74, 70 79 C53 84, 31 80, 30 68 Z" fill="#EA580C" {...inkProps()} />
          {/* Cream chest ruff */}
          <path d="M66 56 Q78 60 77 74 Q67 77 62 67 Z" fill="#FFFBEB" />
          <path d="M35 76 L34 100 L40 100 L42 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M61 77 L61 100 L67 100 L68 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Pointed ears */}
          <path d="M67 36 L64 17 L78 29 Z" fill="#EA580C" {...inkProps(1.4)} />
          <path d="M67 28 L66 20 L73 27 Z" fill="#1E293B" />
          <path d="M82 36 L90 17 L93 33 Z" fill="#EA580C" {...inkProps(1.4)} />
          <path d="M86 28 L89 20 L91 29 Z" fill="#1E293B" />
          {/* Fox head & white cheeks */}
          <path d="M65 44 C65 30, 95 30, 99 44 C99 52, 89 57, 79 57 C70 57, 65 51, 65 44 Z" fill="#EA580C" {...inkProps()} />
          <path d="M67 47 C74 44, 86 46, 97 47 C94 54, 85 57, 77 56 C70 55, 67 51, 67 47 Z" fill="#FFFDF9" />
          <circle cx="99" cy="46" r="2.2" fill="#1E293B" />
          <CheekBlush x1={74} y1={50} r={2.6} />
          <Whiskers cx={92} cy={49} len={7.5} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.3} />
        </svg>
      );

    case 'badger':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 68 Q16 64 19 56 Q26 58 29 66 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M36 77 L35 94 L43 94 L44 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M63 77 L63 94 L71 94 L71 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Grizzled grey-silver body */}
          <path d="M25 68 C25 48, 52 44, 74 50 C84 54, 85 73, 73 79 C55 85, 26 81, 25 68 Z" fill="#64748B" {...inkProps()} />
          <SketchHatch x={42} y={56} count={4} dx={5} dy={1.5} len={4} opacity={0.38} />
          {/* Badger head with classic black-and-white stripes */}
          <path d="M69 54 C69 40, 95 40, 99 54 C99 63, 90 68, 81 67 C73 66, 69 61, 69 54 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M74 44 Q83 41 93 47 L92 56 Q82 54 73 55 Z" fill="#1E293B" />
          <circle cx="99" cy="56" r="2.2" fill="#0F172A" />
          <Whiskers cx={92} cy={59} len={7} />
          <Eyes x1={81} y1={49} x2={90} y2={49} color="#FFFFFF" startled={startled} radius={2.15} />
        </svg>
      );

    case 'fawn':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy little white-underside tail */}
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

    case 'red_squirrel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Big plume tail curled over back */}
          <path d="M40 82 C14 78, 12 36, 34 26 C46 21, 52 33, 42 46 C36 55, 36 68, 46 75 Z" fill="#C2410C" {...inkProps()} />
          <path d="M26 58 Q24 41 36 33" {...sketchProps(1.25, 0.55)} />
          {/* Feet & upright squirrel body */}
          <ellipse cx="55" cy="93" rx="9" ry="4.5" fill="#EA580C" {...inkProps(1.35)} />
          <path d="M44 64 C40 79, 44 92, 61 92 C76 92, 80 76, 74 62 C70 53, 48 53, 44 64 Z" fill="#EA580C" {...inkProps()} />
          <ellipse cx="66" cy="75" rx="9" ry="12" fill="#FFFBEB" />
          {/* Tiny front paws holding an acorn */}
          <ellipse cx="75" cy="69" rx="4.5" ry="3.2" fill="#F97316" {...inkProps(1.2)} />
          {/* Tufted ears */}
          <path d="M51 35 L49 18 L59 30 Z" fill="#C2410C" {...inkProps(1.3)} />
          <path d="M67 34 L71 17 L76 31 Z" fill="#C2410C" {...inkProps(1.3)} />
          {/* Head */}
          <path d="M47 44 C47 30, 81 30, 82 44 C82 55, 73 59, 64 59 C54 59, 47 54, 47 44 Z" fill="#F97316" {...inkProps()} />
          <CheekBlush x1={55} y1={50} x2={76} y2={50} r={2.6} />
          <Whiskers cx={76} cy={50} len={7} />
          <circle cx="82" cy="46" r="2" fill="#1C1917" />
          <Eyes x1={69} y1={42} startled={startled} radius={2.4} />
        </svg>
      );

    case 'raccoon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Striped bushy tail */}
          <path d="M30 72 Q10 66 13 47 Q22 42 34 62 Z" fill="#94A3B8" {...inkProps(1.45)} />
          <path d="M18 52 L24 58 M23 58 L29 63" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M38 78 L37 96 L44 96 L45 78 Z" fill="#475569" {...inkProps(1.35)} />
          <path d="M64 78 L64 96 L71 96 L71 78 Z" fill="#475569" {...inkProps(1.35)} />
          {/* Plump body */}
          <path d="M29 68 C29 50, 52 47, 71 53 C80 57, 81 75, 70 80 C53 84, 30 80, 29 68 Z" fill="#94A3B8" {...inkProps()} />
          <SketchHatch x={44} y={62} count={3} dx={5} dy={1} len={4} opacity={0.35} />
          {/* Rounded ears */}
          <path d="M64 36 L63 22 L74 31 Z" fill="#94A3B8" {...inkProps(1.35)} />
          <path d="M84 36 L90 22 L93 34 Z" fill="#94A3B8" {...inkProps(1.35)} />
          {/* Head + iconic bandit mask */}
          <path d="M61 46 C61 31, 95 31, 97 46 C97 56, 87 60, 78 60 C68 60, 61 55, 61 46 Z" fill="#E2E8F0" {...inkProps()} />
          <path d="M66 43 Q79 39 93 43 L92 50 Q80 48 67 50 Z" fill="#1E293B" />
          <circle cx="96" cy="51" r="2.2" fill="#0F172A" />
          <CheekBlush x1={70} y1={53} r={2.5} />
          <Whiskers cx={90} cy={53} len={7} />
          <Eyes x1={74} y1={45} x2={86} y2={45} color="#FFFFFF" startled={startled} radius={2.25} />
        </svg>
      );

    case 'cottontail':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Cotton puff tail */}
          <circle cx="32" cy="76" r="7.5" fill="#FFFDF9" {...inkProps(1.4)} />
          {/* Big thumper foot */}
          <ellipse cx="64" cy="90" rx="14" ry="5" fill="#D6C4B0" {...inkProps(1.4)} />
          {/* Cozy pear-shaped bunny body */}
          <path d="M36 70 C36 52, 74 52, 76 74 C76 86, 65 90, 56 90 C44 90, 36 82, 36 70 Z" fill="#B08968" {...inkProps()} />
          <ellipse cx="64" cy="77" rx="10" ry="9" fill="#FFFBEB" opacity={0.8} />
          {/* Tall expressive rabbit ears */}
          <ellipse cx="59" cy="24" rx="5.5" ry="15" fill="#B08968" {...inkProps(1.4)} transform="rotate(-12 59 24)" />
          <ellipse cx="59" cy="25" rx="2.6" ry="9.5" fill="#FBCFE8" transform="rotate(-12 59 25)" />
          <ellipse cx="72" cy="24" rx="5.5" ry="15" fill="#B08968" {...inkProps(1.4)} transform="rotate(8 72 24)" />
          <ellipse cx="72" cy="25" rx="2.6" ry="9.5" fill="#FBCFE8" transform="rotate(8 72 25)" />
          {/* Round cheeked head */}
          <path d="M51 48 C51 35, 83 35, 85 48 C85 59, 77 63, 68 63 C59 63, 51 58, 51 48 Z" fill="#C69C72" {...inkProps()} />
          <CheekBlush x1={62} y1={54} x2={80} y2={54} r={2.8} />
          <Whiskers cx={82} cy={54} len={7} />
          <path d="M82 50 L86 50 L84 53 Z" fill="#FB7185" />
          <Eyes x1={74} y1={46} startled={startled} radius={2.45} />
        </svg>
      );

    case 'woodpecker':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bark trunk cling */}
          <path d="M77 20 L85 20 L83 105 L75 105 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M79 34 L79 52 M81 66 L81 84" {...sketchProps(1.1, 0.5)} />
          {/* Tail brace & clinging claws */}
          <path d="M48 76 L62 99 L69 96 L59 75 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M68 64 L76 62 M68 74 L76 72" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Black-and-white woodpecker body */}
          <path d="M40 58 C40 42, 65 40, 72 56 C74 68, 66 80, 52 80 C43 80, 40 70, 40 58 Z" fill="#1E293B" {...inkProps()} />
          <path d="M46 56 C52 50, 62 52, 62 64 C56 71, 46 69, 46 56 Z" fill="#F8FAFC" />
          {/* Red crest & chisel beak */}
          <path d="M52 28 Q62 18 71 29 L66 36 L52 34 Z" fill="#DC2626" {...inkProps(1.3)} />
          <circle cx="62" cy="37" r="10.5" fill="#F8FAFC" {...inkProps(1.45)} />
          <path d="M56 38 L70 38" stroke="#1E293B" strokeWidth="2.4" />
          <path d="M72 34 L86 36 L72 39 Z" fill="#475569" {...inkProps(1.25)} />
          <Eyes x1={64} y1={34} startled={startled} radius={2.2} />
        </svg>
      );

    case 'river_otter':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Thick tapering rudder tail */}
          <path d="M31 74 Q10 82 11 71 Q18 65 34 65 Z" fill="#78350F" {...inkProps(1.45)} />
          <ellipse cx="42" cy="84" rx="6.5" ry="4" fill="#57311A" {...inkProps(1.3)} />
          <ellipse cx="68" cy="84" rx="6.5" ry="4" fill="#57311A" {...inkProps(1.3)} />
          {/* Sleek long body */}
          <path d="M26 68 C26 52, 54 48, 76 54 C84 58, 84 76, 72 80 C52 86, 28 81, 26 68 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="60" cy="73" rx="16" ry="7" fill="#D6C4B0" opacity={0.78} />
          {/* Rounded whisker-rich otter head */}
          <circle cx="71" cy="41" r="4" fill="#78350F" {...inkProps(1.25)} />
          <circle cx="91" cy="41" r="4" fill="#78350F" {...inkProps(1.25)} />
          <path d="M66 50 C66 35, 96 35, 96 50 C96 61, 88 65, 81 65 C73 65, 66 60, 66 50 Z" fill="#B45309" {...inkProps()} />
          <ellipse cx="83" cy="57" rx="7" ry="5" fill="#FDE68A" />
          <CheekBlush x1={73} y1={56} x2={91} y2={56} r={2.6} />
          <Whiskers cx={83} cy={57} side="both" len={8.5} />
          <path d="M80 54 Q83 52 86 54 Q83 57 80 54 Z" fill="#1C1917" />
          <Eyes x1={76} y1={48} x2={88} y2={48} startled={startled} radius={2.35} />
        </svg>
      );

    case 'beaver':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Flat cross-hatched paddle tail */}
          <path d="M32 76 C12 80, 9 67, 22 62 C30 60, 35 66, 36 74 Z" fill="#334155" {...inkProps(1.45)} />
          <path d="M16 70 L28 66 M18 75 L30 71 M21 63 L26 76" {...sketchProps(1, 0.55)} />
          {/* Plump chestnut body */}
          <path d="M29 67 C29 45, 58 41, 78 50 C86 56, 86 77, 74 82 C54 88, 30 82, 29 67 Z" fill="#78350F" {...inkProps()} />
          <ellipse cx="59" cy="73" rx="14" ry="8" fill="#B45309" opacity={0.65} />
          <ellipse cx="44" cy="84" rx="6.5" ry="4" fill="#451A03" {...inkProps(1.3)} />
          <ellipse cx="72" cy="84" rx="6.5" ry="4" fill="#451A03" {...inkProps(1.3)} />
          {/* Chubby cheeked head & buck teeth */}
          <circle cx="71" cy="39" r="4.2" fill="#78350F" {...inkProps(1.25)} />
          <circle cx="89" cy="39" r="4.2" fill="#78350F" {...inkProps(1.25)} />
          <path d="M65 50 C65 36, 95 36, 95 50 C95 62, 87 66, 80 66 C72 66, 65 60, 65 50 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="83" cy="57" rx="6.5" ry="4.5" fill="#FDE68A" />
          <path d="M80 59 L83 59 L83 64 L80 64 Z M83 59 L86 59 L86 64 L83 64 Z" fill="#FFFDF9" stroke={INK} strokeWidth="0.9" />
          <circle cx="83" cy="54" r="2.2" fill="#1C1917" />
          <CheekBlush x1={73} y1={56} x2={91} y2={56} r={2.6} />
          <Whiskers cx={83} cy={57} side="both" len={8} />
          <Eyes x1={76} y1={48} x2={87} y2={48} startled={startled} radius={2.3} />
        </svg>
      );

    case 'lynx':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bobtail */}
          <path d="M30 66 Q20 61 23 53 Q29 53 33 61 Z" fill="#D6C4B0" {...inkProps(1.35)} />
          <path d="M21 55 L24 52" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Snowshoe paws */}
          <path d="M39 76 L37 99 L46 99 L46 76 Z" fill="#A8A29E" {...inkProps(1.4)} />
          <path d="M66 76 L65 99 L74 99 L73 76 Z" fill="#A8A29E" {...inkProps(1.4)} />
          <path d="M29 67 C28 52, 50 48, 70 54 C79 58, 79 74, 69 79 C53 83, 30 80, 29 67 Z" fill="#C6AC8F" {...inkProps()} />
          <path d="M33 75 L31 100 L40 100 L40 76 Z" fill="#D6C4B0" {...inkProps(1.45)} />
          <path d="M60 76 L59 100 L68 100 L67 76 Z" fill="#D6C4B0" {...inkProps(1.45)} />
          {/* Tufted lynx ears & cheek ruffs */}
          <path d="M69 35 L68 17 L79 29 Z" fill="#C6AC8F" {...inkProps(1.35)} />
          <path d="M68 17 L64 8 M68 17 L68 7" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M85 35 L91 17 L94 33 Z" fill="#C6AC8F" {...inkProps(1.35)} />
          <path d="M91 17 L95 8 M91 17 L91 7" stroke="#1E293B" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M65 44 C65 30, 96 30, 96 44 C99 52, 91 58, 82 57 C72 58, 63 52, 65 44 Z" fill="#D6C4B0" {...inkProps()} />
          <path d="M66 49 L62 55 L69 55 M95 49 L99 55 L92 55" fill="#F8FAFC" {...inkProps(1.1)} />
          <CheekBlush x1={74} y1={49} x2={89} y2={49} r={2.5} />
          <Whiskers cx={82} cy={50} side="both" len={7.5} />
          <path d="M79 48 L85 48 L82 51 Z" fill="#FB7185" />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.35} />
        </svg>
      );

    case 'wild_boar':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 65 Q16 61 19 52" fill="none" stroke="#451A03" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M36 78 L35 97 L42 97 L44 78 Z" fill="#451A03" {...inkProps(1.4)} />
          <path d="M66 78 L66 97 L73 97 L74 78 Z" fill="#451A03" {...inkProps(1.4)} />
          {/* Coarse crest & stout body */}
          <path d="M32 52 Q52 38 75 46 L72 55 L34 58 Z" fill="#291E17" {...inkProps(1.2)} />
          <path d="M25 66 C24 47, 52 44, 76 50 C88 54, 92 73, 76 80 C55 86, 26 81, 25 66 Z" fill="#57311A" {...inkProps()} />
          <SketchHatch x={44} y={60} count={3} dx={5} dy={1.5} len={4} opacity={0.4} />
          {/* Snout & tusks */}
          <path d="M78 52 C84 44, 99 48, 102 60 C102 67, 94 71, 83 70 Z" fill="#78350F" {...inkProps(1.45)} />
          <ellipse cx="101" cy="61" rx="4.2" ry="5.2" fill="#FDBA74" {...inkProps(1.25)} />
          <path d="M90 65 Q95 54 99 51 Q98 60 93 67 Z" fill="#FFFBEB" {...inkProps(1.2)} />
          <Eyes x1={84} y1={52} startled={startled} radius={2.25} />
        </svg>
      );

    case 'dormouse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy bottle-brush tail */}
          <path d="M35 76 C14 78, 12 52, 26 42 C34 38, 38 47, 30 56 C26 62, 28 70, 38 71 Z" fill="#D97706" {...inkProps(1.4)} />
          {/* Cozy hazelnut body */}
          <path d="M35 68 C34 49, 64 46, 78 58 C84 65, 81 82, 62 84 C44 85, 35 78, 35 68 Z" fill="#F59E0B" {...inkProps()} />
          <ellipse cx="64" cy="75" rx="12" ry="7" fill="#FFFBEB" opacity={0.85} />
          {/* Big rounded mouse ears */}
          <circle cx="62" cy="40" r="8" fill="#F59E0B" {...inkProps(1.4)} />
          <circle cx="62" cy="40" r="4.2" fill="#FBCFE8" />
          <circle cx="80" cy="40" r="8" fill="#F59E0B" {...inkProps(1.4)} />
          <circle cx="80" cy="40" r="4.2" fill="#FBCFE8" />
          {/* Round sweet face */}
          <path d="M55 55 C55 41, 88 41, 90 55 C90 65, 81 69, 72 69 C62 69, 55 64, 55 55 Z" fill="#FBBF24" {...inkProps()} />
          <circle cx="90" cy="58" r="2.2" fill="#FB7185" />
          <CheekBlush x1={65} y1={60} x2={83} y2={60} r={2.8} />
          <Whiskers cx={86} cy={59} len={7.5} />
          <Eyes x1={77} y1={52} startled={startled} radius={2.5} />
        </svg>
      );

    case 'pine_marten':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 70 Q10 68 14 50 Q22 48 31 64 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M39 77 L38 96 L44 96 L45 77 Z" fill="#57311A" {...inkProps(1.35)} />
          <path d="M66 77 L66 96 L72 96 L73 77 Z" fill="#57311A" {...inkProps(1.35)} />
          <path d="M28 68 C27 53, 52 50, 72 55 C80 59, 80 74, 70 79 C54 83, 29 79, 28 68 Z" fill="#92400E" {...inkProps()} />
          {/* Apricot throat bib */}
          <path d="M71 58 Q81 63 77 75 Q68 76 66 66 Z" fill="#FDE68A" />
          <circle cx="71" cy="34" r="4.5" fill="#92400E" {...inkProps(1.3)} />
          <circle cx="88" cy="34" r="4.5" fill="#92400E" {...inkProps(1.3)} />
          <path d="M67 44 C67 32, 93 32, 95 44 C95 53, 87 57, 80 57 C72 57, 67 52, 67 44 Z" fill="#B45309" {...inkProps()} />
          <circle cx="95" cy="47" r="1.9" fill="#1C1917" />
          <CheekBlush x1={74} y1={50} r={2.4} />
          <Whiskers cx={90} cy={49} len={7} />
          <Eyes x1={77} y1={42} x2={87} y2={42} startled={startled} radius={2.2} />
        </svg>
      );

    case 'kingfisher':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 79 L49 94 M49 94 L44 96 M49 94 L54 96 M61 79 L62 94 M62 94 L57 96 M62 94 L67 96" fill="none" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 67 L17 75 L25 80 L38 72 Z" fill="#0284C7" {...inkProps(1.35)} />
          {/* Turquoise back & copper breast */}
          <path d="M32 61 C32 42, 60 39, 73 53 C79 62, 74 78, 56 80 C39 81, 32 72, 32 61 Z" fill="#0EA5E9" {...inkProps()} />
          <path d="M52 57 C62 56, 74 61, 71 74 C64 79, 51 77, 52 57 Z" fill="#EA580C" />
          <path d="M37 59 C45 51, 60 54, 62 65 C55 71, 41 69, 37 59 Z" fill="#0284C7" {...inkProps(1.25)} />
          {/* Big head & dagger bill */}
          <circle cx="67" cy="41" r="13.5" fill="#0EA5E9" {...inkProps(1.5)} />
          <ellipse cx="62" cy="45" rx="4" ry="2.5" fill="#FFFDF9" />
          <path d="M79 38 L103 42 L79 46 Z" fill="#1E293B" {...inkProps(1.3)} />
          <Eyes x1={72} y1={38} startled={startled} radius={2.35} />
        </svg>
      );

    case 'salamander':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Curled spotted tail */}
          <path d="M30 70 Q10 74 11 58 Q18 55 32 62 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Splayed legs */}
          <path d="M40 74 L35 90 M48 76 L47 91 M66 76 L67 91 M74 74 L81 89" stroke="#1E293B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M26 67 C26 52, 54 48, 76 54 C84 58, 84 72, 72 76 C52 80, 28 76, 26 67 Z" fill="#1E293B" {...inkProps()} />
          {/* Fire-yellow spots */}
          <g fill="#FACC15">
            <circle cx="42" cy="61" r="3.4" />
            <circle cx="56" cy="59" r="3.8" />
            <circle cx="68" cy="63" r="3.2" />
            <circle cx="20" cy="62" r="2.2" />
          </g>
          {/* Smiling head */}
          <path d="M72 58 C72 44, 98 44, 100 58 C100 68, 90 71, 82 70 C75 69, 72 64, 72 58 Z" fill="#1E293B" {...inkProps()} />
          <circle cx="88" cy="52" r="3" fill="#FACC15" />
          <Eyes x1={82} y1={52} x2={93} y2={52} color="#FFFFFF" startled={startled} radius={2.3} />
        </svg>
      );

    case 'chipmunk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M33 78 Q12 68 18 42 Q27 40 37 64 Z" fill="#92400E" {...inkProps(1.4)} />
          <ellipse cx="52" cy="89" rx="7" ry="4" fill="#B45309" {...inkProps(1.3)} />
          <path d="M36 68 C34 50, 62 47, 75 60 C80 68, 76 85, 58 87 C42 88, 36 80, 36 68 Z" fill="#D97706" {...inkProps()} />
          {/* Racing stripes on back */}
          <path d="M40 60 Q52 57 62 63 M39 67 Q51 64 60 70" stroke="#1C1917" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M40 64 Q51 61 61 67" stroke="#FFFBEB" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* Chubby chipmunk cheeks & ears */}
          <circle cx="62" cy="39" r="4.8" fill="#D97706" {...inkProps(1.3)} />
          <circle cx="77" cy="39" r="4.8" fill="#D97706" {...inkProps(1.3)} />
          <path d="M57 50 C57 37, 87 37, 88 50 C88 60, 80 64, 72 64 C63 64, 57 59, 57 50 Z" fill="#F59E0B" {...inkProps()} />
          <circle cx="88" cy="52" r="2" fill="#1C1917" />
          <CheekBlush x1={68} y1={56} x2={83} y2={56} r={3} />
          <Whiskers cx={83} cy={55} len={6.5} />
          <Eyes x1={76} y1={47} startled={startled} radius={2.4} />
        </svg>
      );

    case 'stag':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 67 Q20 62 24 55 Q29 56 33 62 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <path d="M39 76 L37 104 L42 104 L45 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M68 76 L68 104 L73 104 L74 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M29 66 C28 51, 50 48, 71 53 C80 57, 81 74, 71 79 C54 83, 30 80, 29 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M33 75 L31 104 L36 104 L39 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <path d="M62 76 L62 104 L67 104 L68 76 Z" fill="#B45309" {...inkProps(1.45)} />
          {/* Proud neck ruff */}
          <path d="M64 58 Q68 38 74 28 L84 32 Q80 48 74 66 Z" fill="#78350F" {...inkProps(1.45)} />
          {/* Grand branching antlers */}
          <g fill="none" stroke="#451A03" strokeWidth="2.8" strokeLinecap="round">
            <path d="M76 26 Q66 13 62 5 M69 17 L60 15 M72 13 L73 4" />
            <path d="M84 26 Q94 13 98 5 M91 17 L100 15 M88 13 L87 4" />
          </g>
          <path d="M71 29 Q62 24 66 31 Q70 33 75 31 Z" fill="#B45309" {...inkProps(1.3)} />
          <path d="M73 33 C73 23, 92 23, 97 34 C99 41, 91 45, 83 44 C76 44, 73 39, 73 33 Z" fill="#B45309" {...inkProps()} />
          <circle cx="97" cy="36" r="2" fill="#1C1917" />
          <CheekBlush x1={81} y1={39} r={2.3} />
          <Eyes x1={84} y1={32} startled={startled} radius={2.3} />
        </svg>
      );

    case 'luna_moth':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long swallowtail hindwings */}
          <path d="M46 66 C26 70, 22 92, 30 105 C38 106, 44 92, 53 78 Z" fill="#86EFAC" {...inkProps(1.4)} />
          <path d="M74 66 C94 70, 98 92, 90 105 C82 106, 76 92, 67 78 Z" fill="#86EFAC" {...inkProps(1.4)} />
          {/* Sweeping forewings */}
          <path d="M54 50 C34 22, 10 34, 16 56 C22 72, 42 72, 54 62 Z" fill="#A7F3D0" {...inkProps()} />
          <path d="M66 50 C86 22, 110 34, 104 56 C98 72, 78 72, 66 62 Z" fill="#A7F3D0" {...inkProps()} />
          {/* Wing veins & eyespots */}
          <circle cx="34" cy="50" r="4.5" fill="#FDE047" stroke="#A855F7" strokeWidth="1.5" />
          <circle cx="86" cy="50" r="4.5" fill="#FDE047" stroke="#A855F7" strokeWidth="1.5" />
          {/* Feathered antennae */}
          <path d="M56 36 Q46 22 40 24 M64 36 Q74 22 80 24" fill="none" stroke="#CA8A04" strokeWidth="2.2" strokeLinecap="round" />
          {/* Velvet moth body */}
          <ellipse cx="60" cy="58" rx="8.5" ry="20" fill="#FFFDF9" {...inkProps(1.45)} />
          <CheekBlush x1={55} y1={48} x2={65} y2={48} r={2} />
          <Eyes x1={56} y1={42} x2={64} y2={42} startled={startled} radius={2.1} />
        </svg>
      );

    case 'woodland_robin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M50 80 L48 97 M48 97 L43 99 M48 97 L53 99 M62 80 L63 97 M63 97 L58 99 M63 97 L68 99" fill="none" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 64 L14 68 L20 77 L38 71 Z" fill="#78350F" {...inkProps(1.35)} />
          {/* Round plumpy songbird */}
          <path d="M33 60 C33 38, 66 36, 79 52 C85 62, 80 81, 58 82 C40 83, 33 73, 33 60 Z" fill="#92400E" {...inkProps()} />
          {/* Warm orange-red breast */}
          <path d="M52 46 C66 44, 81 52, 79 67 C75 78, 56 80, 52 67 Z" fill="#EA580C" />
          <path d="M38 59 C46 50, 62 52, 64 64 C56 71, 42 69, 38 59 Z" fill="#78350F" {...inkProps(1.3)} />
          <path d="M78 48 L91 52 L78 55 Z" fill="#1E293B" {...inkProps(1.2)} />
          <CheekBlush x1={70} y1={54} r={2.3} />
          <Eyes x1={71} y1={47} startled={startled} radius={2.35} />
        </svg>
      );

    case 'blue_jay':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M50 80 L48 97 M48 97 L43 99 M48 97 L53 99 M62 80 L63 97 M63 97 L58 99 M63 97 L68 99" fill="none" stroke="#334155" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 65 L14 71 L20 79 L37 72 Z" fill="#2563EB" {...inkProps(1.35)} />
          {/* Pointed crest & body */}
          <path d="M56 38 L52 21 L67 31 L73 39 Z" fill="#2563EB" {...inkProps(1.35)} />
          <path d="M34 61 C34 42, 64 38, 76 52 C82 62, 77 80, 56 81 C40 82, 34 72, 34 61 Z" fill="#3B82F6" {...inkProps()} />
          <ellipse cx="64" cy="68" rx="11" ry="11" fill="#F8FAFC" />
          {/* Barred blue wing */}
          <path d="M39 59 C47 50, 62 53, 64 65 C57 71, 43 69, 39 59 Z" fill="#1D4ED8" {...inkProps(1.3)} />
          <path d="M44 60 L58 60 M46 65 L58 65" stroke="#F8FAFC" strokeWidth="1.6" strokeLinecap="round" />
          {/* Black collar */}
          <path d="M58 46 Q68 54 78 52" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M77 45 L91 49 L77 53 Z" fill="#1E293B" {...inkProps(1.25)} />
          <Eyes x1={69} y1={44} startled={startled} radius={2.3} />
        </svg>
      );

    case 'tree_frog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Folded springy hind legs */}
          <path d="M34 78 Q20 68 29 58 Q39 58 40 72 Z" fill="#16A34A" {...inkProps(1.4)} />
          <path d="M86 78 Q100 68 91 58 Q81 58 80 72 Z" fill="#16A34A" {...inkProps(1.4)} />
          <path d="M32 82 L22 88 M88 82 L98 88" stroke="#F97316" strokeWidth="3.2" strokeLinecap="round" />
          {/* Emerald body */}
          <path d="M34 66 C32 42, 88 42, 86 66 C86 80, 74 86, 60 86 C46 86, 34 80, 34 66 Z" fill="#22C55E" {...inkProps()} />
          <ellipse cx="60" cy="73" rx="18" ry="9" fill="#DCFCE7" />
          {/* Front feet */}
          <path d="M46 76 L45 89 M74 76 L75 89" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <circle cx="44" cy="90" r="2.2" fill="#F97316" />
          <circle cx="76" cy="90" r="2.2" fill="#F97316" />
          {/* Bulging eye domes */}
          <circle cx="45" cy="43" r="8" fill="#22C55E" {...inkProps(1.4)} />
          <circle cx="75" cy="43" r="8" fill="#22C55E" {...inkProps(1.4)} />
          <CheekBlush x1={41} y1={60} x2={79} y2={60} r={3} />
          <path d="M51 60 Q60 66 69 60" {...sketchProps(1.4, 0.8)} />
          <Eyes x1={45} y1={43} x2={75} y2={43} color="#EF4444" startled={startled} radius={2.6} />
        </svg>
      );

    case 'bank_vole':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 76 Q14 78 13 69" fill="none" stroke="#F472B6" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M31 68 C30 46, 62 42, 79 54 C87 62, 84 80, 62 83 C42 84, 31 78, 31 68 Z" fill="#B45309" {...inkProps()} />
          <ellipse cx="60" cy="76" rx="16" ry="6" fill="#FDE68A" opacity={0.8} />
          <circle cx="64" cy="43" r="5.5" fill="#B45309" {...inkProps(1.3)} />
          <circle cx="64" cy="43" r="2.6" fill="#FBCFE8" />
          <path d="M58 55 C58 43, 88 43, 91 56 C91 65, 82 69, 73 69 C64 69, 58 64, 58 55 Z" fill="#D97706" {...inkProps()} />
          <circle cx="91" cy="59" r="2" fill="#FB7185" />
          <CheekBlush x1={68} y1={60} x2={83} y2={60} r={2.6} />
          <Whiskers cx={86} cy={59} len={7} />
          <Eyes x1={79} y1={52} startled={startled} radius={2.4} />
        </svg>
      );

    case 'porcupine':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fan of striped quills */}
          <path d="M22 72 L12 60 L24 55 L14 41 L29 41 L25 27 L41 33 L44 20 L56 30 L66 20 L71 34 L82 32 L78 48 L75 78 Z" fill="#57311A" {...inkProps()} />
          <path d="M28 45 L40 53 M44 33 L51 44 M62 32 L63 44" stroke="#FFFBEB" strokeWidth="1.6" strokeLinecap="round" opacity={0.75} />
          <path d="M40 78 L39 92 L47 92 L47 78 Z" fill="#451A03" {...inkProps(1.35)} />
          <path d="M64 78 L64 92 L72 92 L72 78 Z" fill="#451A03" {...inkProps(1.35)} />
          {/* Gentle body & soft snout */}
          <path d="M36 68 C36 46, 70 42, 86 55 C94 63, 93 77, 76 80 C55 83, 36 78, 36 68 Z" fill="#78350F" {...inkProps()} />
          <circle cx="72" cy="46" r="4.5" fill="#78350F" {...inkProps(1.25)} />
          <ellipse cx="90" cy="63" rx="6.5" ry="5" fill="#D6C4B0" />
          <circle cx="94" cy="61" r="2.2" fill="#1C1917" />
          <CheekBlush x1={77} y1={64} r={2.6} />
          <Whiskers cx={90} cy={64} len={7} />
          <Eyes x1={82} y1={54} startled={startled} radius={2.3} />
        </svg>
      );

    case 'skunk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Towering plumed white-striped tail */}
          <path d="M34 72 C10 66, 8 28, 28 20 C42 15, 48 30, 38 48 C34 56, 35 64, 42 70 Z" fill="#1E293B" {...inkProps()} />
          <path d="M26 24 C34 24, 36 38, 30 52 C26 60, 27 65, 31 68 C22 62, 18 42, 26 24 Z" fill="#FFFDF9" />
          <path d="M39 77 L38 95 L45 95 L45 77 Z" fill="#0F172A" {...inkProps(1.35)} />
          <path d="M64 77 L64 95 L71 95 L71 77 Z" fill="#0F172A" {...inkProps(1.35)} />
          {/* Glossy black body + white racing stripe */}
          <path d="M31 68 C31 50, 54 47, 74 53 C82 57, 83 74, 72 79 C55 84, 32 80, 31 68 Z" fill="#1E293B" {...inkProps()} />
          <path d="M35 58 Q54 48 75 54" stroke="#FFFDF9" strokeWidth="4.2" strokeLinecap="round" fill="none" />
          {/* Head */}
          <circle cx="71" cy="36" r="4" fill="#1E293B" {...inkProps(1.25)} />
          <path d="M67 46 C67 34, 93 34, 96 46 C96 55, 87 59, 79 59 C71 59, 67 54, 67 46 Z" fill="#1E293B" {...inkProps()} />
          <path d="M77 37 L84 48" stroke="#FFFDF9" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="96" cy="49" r="2" fill="#0F172A" />
          <CheekBlush x1={74} y1={52} r={2.5} />
          <Eyes x1={78} y1={45} x2={87} y2={45} color="#FFFFFF" startled={startled} radius={2.2} />
        </svg>
      );

    case 'grey_heron':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M53 74 L51 105 M51 105 L45 107 M51 105 L56 107" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M64 74 L66 105 M66 105 L61 107 M66 105 L71 107" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M30 63 C30 47, 56 45, 71 55 C77 62, 74 76, 56 78 C39 79, 30 72, 30 63 Z" fill="#94A3B8" {...inkProps()} />
          <path d="M36 62 C44 53, 62 55, 65 65 C58 72, 42 71, 36 62 Z" fill="#64748B" {...inkProps(1.25)} />
          {/* S-curved neck */}
          <path d="M64 57 Q74 44 68 30 Q64 20 72 19 Q79 20 77 29 Q82 44 72 62 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          {/* Head crest plume & dagger bill */}
          <path d="M70 18 L54 14 M71 21 L57 19" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="75" cy="22" r="7.5" fill="#F8FAFC" {...inkProps(1.4)} />
          <path d="M82 20 L104 23 L82 26 Z" fill="#F59E0B" {...inkProps(1.25)} />
          <Eyes x1={77} y1={21} color="#FACC15" startled={startled} radius={2.1} />
        </svg>
      );

    case 'red_hawk':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 80 L49 95 M49 95 L44 98 M49 95 L54 98 M63 80 L64 95 M64 95 L59 98 M64 95 L69 98" fill="none" stroke="#F59E0B" strokeWidth="2.6" strokeLinecap="round" />
          {/* Rufous red tail fan */}
          <path d="M31 68 L13 78 L21 86 L39 74 Z" fill="#DC2626" {...inkProps(1.4)} />
          <path d="M34 61 C34 41, 63 39, 75 53 C80 62, 76 79, 57 81 C40 82, 34 72, 34 61 Z" fill="#78350F" {...inkProps()} />
          <ellipse cx="64" cy="68" rx="11" ry="12" fill="#FFFBEB" />
          <SketchHatch x={59} y={66} count={3} dx={4} dy={2} len={3} opacity={0.45} />
          <path d="M38 60 C46 50, 62 53, 64 65 C57 72, 42 70, 38 60 Z" fill="#92400E" {...inkProps(1.3)} />
          <circle cx="67" cy="40" r="12" fill="#78350F" {...inkProps(1.45)} />
          {/* Hooked raptor beak */}
          <path d="M77 38 L89 41 Q85 47 77 44 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <Eyes x1={71} y1={37} color="#FACC15" startled={startled} radius={2.3} />
        </svg>
      );

    case 'moose':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M38 76 L36 105 L42 105 L45 76 Z" fill="#451A03" {...inkProps(1.4)} />
          <path d="M67 76 L67 105 L73 105 L74 76 Z" fill="#451A03" {...inkProps(1.4)} />
          {/* Humped massive torso */}
          <path d="M25 65 C24 44, 54 38, 76 46 C84 51, 84 73, 73 79 C55 85, 26 80, 25 65 Z" fill="#57311A" {...inkProps()} />
          <path d="M32 75 L30 105 L36 105 L39 76 Z" fill="#78350F" {...inkProps(1.45)} />
          <path d="M61 76 L61 105 L67 105 L68 76 Z" fill="#78350F" {...inkProps(1.45)} />
          {/* Bell dewlap under chin */}
          <path d="M76 54 Q76 66 82 67 Q85 60 82 54 Z" fill="#451A03" {...inkProps(1.2)} />
          {/* Broad palmate antlers */}
          <path d="M75 28 C64 20, 58 10, 68 8 L72 16 L77 10 L79 26 Z" fill="#D6C4B0" {...inkProps(1.35)} />
          <path d="M84 28 C95 20, 102 10, 92 8 L88 16 L83 10 L81 26 Z" fill="#D6C4B0" {...inkProps(1.35)} />
          {/* Bulbous overhanging muzzle */}
          <path d="M69 38 C69 27, 94 27, 101 40 C104 48, 97 54, 84 53 C73 53, 69 47, 69 38 Z" fill="#78350F" {...inkProps()} />
          <CheekBlush x1={82} y1={46} r={2.5} />
          <Eyes x1={82} y1={37} startled={startled} radius={2.25} />
        </svg>
      );

    case 'timber_wolf':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bushy tail */}
          <path d="M29 68 Q12 62 15 45 Q24 44 33 62 Z" fill="#64748B" {...inkProps(1.45)} />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L73 100 L74 76 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M28 67 C27 52, 50 48, 70 53 C80 57, 81 74, 71 79 C54 83, 30 80, 28 67 Z" fill="#94A3B8" {...inkProps()} />
          <ellipse cx="55" cy="74" rx="14" ry="6" fill="#F1F5F9" opacity={0.8} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#CBD5E1" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#CBD5E1" {...inkProps(1.45)} />
          {/* Thick neck ruff */}
          <path d="M64 56 Q78 52 80 68 Q68 72 62 64 Z" fill="#CBD5E1" />
          {/* Ears & wolf head */}
          <path d="M69 35 L66 17 L78 29 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M84 35 L91 17 L94 33 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M67 43 C67 30, 95 30, 99 44 C99 52, 90 56, 80 56 C71 56, 67 51, 67 43 Z" fill="#94A3B8" {...inkProps()} />
          <path d="M74 47 L96 47 C94 53, 86 55, 78 55 Z" fill="#F1F5F9" />
          <circle cx="99" cy="46" r="2.2" fill="#0F172A" />
          <CheekBlush x1={76} y1={49} r={2.5} />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={78} y1={40} x2={88} y2={40} color="#FDE047" startled={startled} radius={2.3} />
        </svg>
      );
  }
}
