import React from 'react';
import { CheekBlush, INK, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export function renderChristmasPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    case 'reindeer_rudolph':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 67 Q20 62 24 55 Q29 56 33 62 Z" fill="#FFFBEB" {...inkProps(1.3)} />
          <path d="M39 76 L37 104 L42 104 L45 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M68 76 L68 104 L73 104 L74 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M29 66 C28 51, 50 48, 71 53 C80 57, 81 74, 71 79 C54 83, 30 80, 29 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M33 75 L31 104 L36 104 L39 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <path d="M62 76 L62 104 L67 104 L68 76 Z" fill="#B45309" {...inkProps(1.45)} />
          {/* Red jingle-bell collar */}
          <path d="M64 56 Q78 52 80 65 L65 67 Z" fill="#DC2626" {...inkProps(1.3)} />
          <circle cx="77" cy="67" r="4" fill="#FACC15" {...inkProps(1.1)} />
          <path d="M64 56 Q68 38 74 28 L84 32 Q80 48 74 64 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Antlers */}
          <g fill="none" stroke="#D6C4B0" strokeWidth="2.8" strokeLinecap="round">
            <path d="M76 26 Q66 13 62 5 M69 17 L60 15" />
            <path d="M84 26 Q94 13 98 5 M91 17 L100 15" />
          </g>
          <path d="M73 33 C73 23, 92 23, 97 34 C99 41, 91 45, 83 44 C76 44, 73 39, 73 33 Z" fill="#B45309" {...inkProps()} />
          {/* Glowing red nose */}
          <circle cx="98" cy="36" r="4" fill="#EF4444" {...inkProps(1.2)} />
          <circle cx="97" cy="34.5" r="1.2" fill="#FECACA" />
          <CheekBlush x1={81} y1={39} r={2.5} />
          <Eyes x1={84} y1={32} startled={startled} radius={2.3} />
        </svg>
      );

    case 'santa_robin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M50 80 L48 97 M62 80 L63 97" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 64 L14 68 L20 77 L38 71 Z" fill="#78350F" {...inkProps(1.35)} />
          <path d="M33 60 C33 38, 66 36, 79 52 C85 62, 80 81, 58 82 C40 83, 33 73, 33 60 Z" fill="#92400E" {...inkProps()} />
          <path d="M52 46 C66 44, 81 52, 79 67 C75 78, 56 80, 52 67 Z" fill="#DC2626" />
          <path d="M38 59 C46 50, 62 52, 64 64 C56 71, 42 69, 38 59 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Cozy Santa cap */}
          <path d="M54 40 Q62 20 79 34 L77 41 Z" fill="#DC2626" {...inkProps(1.35)} />
          <rect x="52" y="38" width="26" height="5.5" rx="2.5" fill="#FFFDF9" {...inkProps(1.1)} />
          <circle cx="81" cy="32" r="3.8" fill="#FFFDF9" {...inkProps(1.1)} />
          <path d="M78 48 L91 52 L78 55 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={71} y1={47} startled={startled} radius={2.3} />
        </svg>
      );

    case 'snowman_scarf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Twig arms */}
          <path d="M36 66 L16 55 M23 59 L18 50 M84 66 L104 55 M97 59 L102 50" fill="none" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
          {/* Snowballs */}
          <circle cx="60" cy="82" r="24" fill="#FFFDF9" {...inkProps()} />
          <circle cx="60" cy="50" r="18" fill="#FFFDF9" {...inkProps()} />
          {/* Coal buttons */}
          <circle cx="60" cy="76" r="2.6" fill="#1E293B" />
          <circle cx="60" cy="88" r="2.6" fill="#1E293B" />
          {/* Cozy red tartan scarf */}
          <path d="M44 63 Q60 69 76 63 L75 70 Q60 75 45 70 Z" fill="#DC2626" {...inkProps(1.3)} />
          <path d="M64 66 L69 84 L76 82 L71 66 Z" fill="#DC2626" {...inkProps(1.25)} />
          {/* Top hat with holly */}
          <rect x="40" y="31" width="40" height="5" rx="2" fill="#1E293B" {...inkProps(1.25)} />
          <path d="M46 31 L48 13 L72 13 L74 31 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M47 27 L73 27" stroke="#DC2626" strokeWidth="3.2" />
          {/* Carrot nose */}
          <path d="M59 49 L76 52 L59 55 Z" fill="#F97316" {...inkProps(1.2)} />
          <CheekBlush x1={48} y1={54} x2={72} y2={54} r={2.8} />
          <Eyes x1={53} y1={45} x2={67} y2={45} startled={startled} radius={2.35} />
        </svg>
      );

    case 'gingerbread_pal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Baked cookie silhouette */}
          <path d="M60 22 C48 22, 42 32, 46 44 C34 45, 22 48, 22 56 C22 64, 34 64, 44 64 L42 82 L34 100 C32 106, 42 108, 46 102 L58 84 L62 84 L74 102 C78 108, 88 106, 86 100 L78 82 L76 64 C86 64, 98 64, 98 56 C98 48, 86 45, 74 44 C78 32, 72 22, 60 22 Z" fill="#B45309" {...inkProps()} />
          {/* White frosting squiggles */}
          <path d="M30 53 Q33 57 30 61 M90 53 Q87 57 90 61 M42 89 Q46 92 49 89 M71 89 Q74 92 78 89" fill="none" stroke="#FFFDF9" strokeWidth="2.8" strokeLinecap="round" />
          {/* Gumdrop buttons */}
          <circle cx="60" cy="60" r="3.8" fill="#EF4444" {...inkProps(1.1)} />
          <circle cx="60" cy="72" r="3.8" fill="#22C55E" {...inkProps(1.1)} />
          <CheekBlush x1={49} y1={41} x2={71} y2={41} color="#FB7185" r={2.5} />
          <path d="M54 43 Q60 48 66 43" fill="none" stroke="#FFFDF9" strokeWidth="2.2" strokeLinecap="round" />
          <Eyes x1={53} y1={35} x2={67} y2={35} color="#FFFDF9" startled={startled} radius={2.3} />
        </svg>
      );

    case 'christmas_elf':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Curled elf boots */}
          <path d="M44 86 L42 99 Q34 102 32 97 Q38 93 46 86 Z M76 86 L78 99 Q86 102 88 97 Q82 93 74 86 Z" fill="#B45309" {...inkProps(1.3)} />
          {/* Festive green tunic */}
          <path d="M40 58 C38 76, 42 89, 60 89 C78 89, 82 76, 80 58 Z" fill="#16A34A" {...inkProps()} />
          <path d="M41 72 L79 72" stroke="#1E293B" strokeWidth="4" />
          <rect x="56" y="69" width="8" height="6" rx="1" fill="#FACC15" stroke={INK} strokeWidth="1" />
          {/* Pointy elf ears & warm face */}
          <path d="M41 44 L31 38 L42 50 Z M79 44 L89 38 L78 50 Z" fill="#FDBA74" {...inkProps(1.25)} />
          <circle cx="60" cy="45" r="17" fill="#FED7AA" {...inkProps()} />
          {/* Pointed elf hat with bell */}
          <path d="M41 37 Q54 12 79 20 L86 30 L78 37 Z" fill="#16A34A" {...inkProps(1.4)} />
          <path d="M41 34 L79 34 L79 40 L41 40 Z" fill="#DC2626" {...inkProps(1.2)} />
          <circle cx="87" cy="29" r="3.8" fill="#FACC15" {...inkProps(1.1)} />
          <CheekBlush x1={48} y1={50} x2={72} y2={50} r={2.8} />
          <path d="M55 52 Q60 56 65 52" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={53} y1={45} x2={67} y2={45} startled={startled} radius={2.35} />
        </svg>
      );

    case 'snow_angel_owl':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Golden halo */}
          <ellipse cx="60" cy="14" rx="14" ry="4" fill="none" stroke="#FACC15" strokeWidth="2.8" />
          <path d="M48 90 L46 100 M72 90 L74 100" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M34 62 C32 34, 88 34, 86 62 C86 84, 74 92, 60 92 C46 92, 34 84, 34 62 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M35 56 C22 64, 24 82, 40 84 C44 74, 44 62, 35 56 Z" fill="#E0F2FE" {...inkProps(1.35)} />
          <path d="M85 56 C98 64, 96 82, 80 84 C76 74, 76 62, 85 56 Z" fill="#E0F2FE" {...inkProps(1.35)} />
          <circle cx="60" cy="39" r="17" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M57 43 L63 43 L60 49 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <CheekBlush x1={46} y1={45} x2={74} y2={45} r={2.6} />
          <Eyes x1={51} y1={37} x2={69} y2={37} startled={startled} radius={2.45} />
        </svg>
      );

    case 'nutcracker_mouse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M32 76 Q14 78 13 68" fill="none" stroke="#F472B6" strokeWidth="2.8" strokeLinecap="round" />
          {/* Red soldier jacket body */}
          <path d="M38 66 C38 50, 82 50, 82 66 L80 90 L40 90 Z" fill="#DC2626" {...inkProps()} />
          <path d="M50 66 L70 66 M50 76 L70 76" stroke="#FACC15" strokeWidth="2.4" strokeLinecap="round" />
          {/* Big round mouse ears */}
          <circle cx="44" cy="32" r="8" fill="#94A3B8" {...inkProps(1.4)} />
          <circle cx="44" cy="32" r="4" fill="#FBCFE8" />
          <circle cx="76" cy="32" r="8" fill="#94A3B8" {...inkProps(1.4)} />
          <circle cx="76" cy="32" r="4" fill="#FBCFE8" />
          {/* Gold soldier crown & mouse face */}
          <path d="M40 44 C40 30, 80 30, 80 44 C80 56, 70 60, 60 60 C50 60, 40 56, 40 44 Z" fill="#CBD5E1" {...inkProps()} />
          <path d="M49 27 L54 15 L60 22 L66 15 L71 27 Z" fill="#FACC15" {...inkProps(1.25)} />
          <CheekBlush x1={47} y1={50} x2={73} y2={50} r={2.6} />
          <Whiskers cx={60} cy={52} side="both" len={8} />
          <circle cx="60" cy="49" r="2.2" fill="#FB7185" />
          <Eyes x1={52} y1={43} x2={68} y2={43} startled={startled} radius={2.35} />
        </svg>
      );

    case 'candy_fox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Peppermint striped tail */}
          <path d="M32 72 Q10 66 13 42 Q24 38 35 60 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M16 47 L27 54 M20 57 L30 63" stroke="#EF4444" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M42 78 L41 99 L47 99 L48 78 Z" fill="#B91C1C" {...inkProps(1.35)} />
          <path d="M68 78 L68 99 L74 99 L75 78 Z" fill="#B91C1C" {...inkProps(1.35)} />
          <path d="M30 68 C29 52, 52 48, 72 54 C80 58, 80 74, 70 79 C53 84, 31 80, 30 68 Z" fill="#EF4444" {...inkProps()} />
          <path d="M66 56 Q78 60 77 74 Q67 77 62 67 Z" fill="#FFFDF9" />
          <path d="M35 76 L34 100 L40 100 L42 77 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M61 77 L61 100 L67 100 L68 77 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M67 36 L64 17 L78 29 Z M82 36 L90 17 L93 33 Z" fill="#EF4444" {...inkProps(1.4)} />
          <path d="M65 44 C65 30, 95 30, 99 44 C99 52, 89 57, 79 57 C70 57, 65 51, 65 44 Z" fill="#F87171" {...inkProps()} />
          <circle cx="99" cy="46" r="2.2" fill="#1E293B" />
          <CheekBlush x1={74} y1={50} r={2.6} />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.3} />
        </svg>
      );

    case 'sleigh_bear':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M36 76 L35 100 L44 100 L45 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M64 76 L64 100 L73 100 L74 76 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M23 66 C22 44, 48 39, 72 44 C84 48, 86 70, 74 79 C55 86, 25 81, 23 66 Z" fill="#92400E" {...inkProps()} />
          <path d="M29 75 L28 101 L38 101 L39 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <path d="M58 76 L58 101 L68 101 L69 76 Z" fill="#B45309" {...inkProps(1.45)} />
          <circle cx="71" cy="34" r="5.5" fill="#92400E" {...inkProps(1.35)} />
          <circle cx="89" cy="34" r="5.5" fill="#92400E" {...inkProps(1.35)} />
          <path d="M67 46 C67 32, 95 32, 99 46 C99 56, 90 61, 80 60 C71 59, 67 54, 67 46 Z" fill="#B45309" {...inkProps()} />
          {/* Festive green scarf */}
          <path d="M64 56 Q78 62 88 55 L86 62 Q76 67 64 62 Z" fill="#16A34A" {...inkProps(1.25)} />
          <ellipse cx="94" cy="52" rx="6" ry="4.5" fill="#FDE68A" />
          <circle cx="98" cy="50" r="2.4" fill="#1E293B" />
          <Eyes x1={79} y1={44} x2={89} y2={44} startled={startled} radius={2.35} />
        </svg>
      );

    case 'ornament_cat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 70 Q13 64 16 46 Q24 44 33 62 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L73 100 L74 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M29 67 C28 52, 50 48, 70 53 C79 57, 80 74, 70 79 C54 83, 30 80, 29 67 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Red bow collar + ornament bauble */}
          <path d="M68 56 Q79 58 82 65" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <circle cx="80" cy="67" r="4.5" fill="#EF4444" {...inkProps(1.1)} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M69 36 L67 18 L79 29 Z M84 36 L91 18 L94 34 Z" fill="#FFFDF9" {...inkProps(1.35)} />
          <path d="M67 43 C67 30, 95 30, 95 43 C95 54, 87 57, 81 57 C74 57, 67 52, 67 43 Z" fill="#FFFDF9" {...inkProps()} />
          <CheekBlush x1={74} y1={49} x2={89} y2={49} r={2.5} />
          <Whiskers cx={82} cy={50} side="both" len={7.5} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.35} />
        </svg>
      );

    case 'pine_squirrel':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M40 82 C14 78, 12 36, 34 26 C46 21, 52 33, 42 46 C36 55, 36 68, 46 75 Z" fill="#92400E" {...inkProps()} />
          <ellipse cx="55" cy="93" rx="9" ry="4.5" fill="#B45309" {...inkProps(1.35)} />
          <path d="M44 64 C40 79, 44 92, 61 92 C76 92, 80 76, 74 62 C70 53, 48 53, 44 64 Z" fill="#B45309" {...inkProps()} />
          <ellipse cx="66" cy="75" rx="9" ry="12" fill="#FFFBEB" />
          {/* Little pinecone */}
          <ellipse cx="77" cy="71" rx="4.5" ry="6" fill="#78350F" {...inkProps(1.1)} />
          <path d="M51 35 L49 18 L59 30 Z M67 34 L71 17 L76 31 Z" fill="#92400E" {...inkProps(1.3)} />
          <path d="M47 44 C47 30, 81 30, 82 44 C82 55, 73 59, 64 59 C54 59, 47 54, 47 44 Z" fill="#D97706" {...inkProps()} />
          {/* Holly sprig on ear */}
          <circle cx="72" cy="28" r="2.2" fill="#EF4444" />
          <CheekBlush x1={55} y1={50} x2={76} y2={50} r={2.6} />
          <Whiskers cx={76} cy={50} len={7} />
          <Eyes x1={69} y1={42} startled={startled} radius={2.4} />
        </svg>
      );

    case 'starlight_stag':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 67 Q20 62 24 55 Q29 56 33 62 Z" fill="#FEF08A" {...inkProps(1.3)} />
          <path d="M39 76 L37 104 L42 104 L45 76 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M68 76 L68 104 L73 104 L74 76 Z" fill="#CBD5E1" {...inkProps(1.35)} />
          <path d="M29 66 C28 51, 50 48, 71 53 C80 57, 81 74, 71 79 C54 83, 30 80, 29 66 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M33 75 L31 104 L36 104 L39 76 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M62 76 L62 104 L67 104 L68 76 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M64 58 Q68 38 74 28 L84 32 Q80 48 74 66 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          {/* Glowing golden antlers */}
          <g fill="none" stroke="#FACC15" strokeWidth="2.8" strokeLinecap="round">
            <path d="M76 26 Q66 13 62 5 M69 17 L60 15" />
            <path d="M84 26 Q94 13 98 5 M91 17 L100 15" />
          </g>
          <path d="M73 33 C73 23, 92 23, 97 34 C99 41, 91 45, 83 44 C76 44, 73 39, 73 33 Z" fill="#FFFDF9" {...inkProps()} />
          <Eyes x1={84} y1={32} color="#F59E0B" style="sparkle" startled={startled} radius={2.3} />
        </svg>
      );

    case 'bell_penguin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M46 90 L38 99 L51 99 Z M74 90 L69 99 L82 99 Z" fill="#F59E0B" {...inkProps(1.35)} />
          <path d="M36 56 Q22 68 32 79 Q39 74 40 62 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M84 56 Q98 68 88 79 Q81 74 80 62 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M36 64 C35 34, 85 34, 84 64 C84 85, 73 93, 60 93 C47 93, 36 85, 36 64 Z" fill="#1E293B" {...inkProps()} />
          <path d="M45 61 C45 45, 75 45, 75 61 C75 81, 68 89, 60 89 C52 89, 45 81, 45 61 Z" fill="#FFFDF9" />
          {/* Red scarf + brass sleigh bell */}
          <path d="M43 52 Q60 58 77 52 L75 58 Q60 63 45 58 Z" fill="#DC2626" {...inkProps(1.2)} />
          <circle cx="60" cy="60" r="4.5" fill="#FACC15" {...inkProps(1.1)} />
          <path d="M56 42 L64 42 L60 49 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <Eyes x1={52} y1={37} x2={68} y2={37} startled={startled} radius={2.35} />
        </svg>
      );

    case 'yule_hedgehog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M22 72 L15 62 L24 58 L19 46 L31 46 L30 34 L42 38 L46 26 L56 35 L65 26 L70 38 L82 35 L80 48 L88 55 L78 78 Z" fill="#78350F" {...inkProps()} />
          {/* Festive holly berries tucked into quills */}
          <circle cx="46" cy="40" r="3" fill="#DC2626" />
          <circle cx="51" cy="43" r="3" fill="#DC2626" />
          <path d="M40 72 C40 50, 74 44, 89 56 C96 62, 98 71, 88 77 C72 84, 42 82, 40 72 Z" fill="#FDE68A" {...inkProps()} />
          <CheekBlush x1={74} y1={68} r={2.8} />
          <Whiskers cx={90} cy={67} len={7} />
          <circle cx="96" cy="64" r="2.5" fill="#1C1917" />
          <Eyes x1={80} y1={59} startled={startled} radius={2.4} />
        </svg>
      );

    case 'frost_bunny':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="32" cy="76" r="7.5" fill="#FFFDF9" {...inkProps(1.4)} />
          <ellipse cx="64" cy="90" rx="14" ry="5" fill="#BAE6FD" {...inkProps(1.4)} />
          <path d="M36 70 C36 52, 74 52, 76 74 C76 86, 65 90, 56 90 C44 90, 36 82, 36 70 Z" fill="#E0F2FE" {...inkProps()} />
          <ellipse cx="59" cy="24" rx="5.5" ry="15" fill="#E0F2FE" {...inkProps(1.4)} transform="rotate(-12 59 24)" />
          <ellipse cx="72" cy="24" rx="5.5" ry="15" fill="#E0F2FE" {...inkProps(1.4)} transform="rotate(8 72 24)" />
          <path d="M51 48 C51 35, 83 35, 85 48 C85 59, 77 63, 68 63 C59 63, 51 58, 51 48 Z" fill="#FFFDF9" {...inkProps()} />
          <CheekBlush x1={62} y1={54} x2={80} y2={54} r={2.8} />
          <Whiskers cx={82} cy={54} len={7} />
          <Eyes x1={74} y1={46} startled={startled} radius={2.45} />
        </svg>
      );

    case 'chimney_badger':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M26 68 Q16 64 19 56 Q26 58 29 66 Z" fill="#64748B" {...inkProps(1.35)} />
          <path d="M36 77 L35 94 L43 94 L44 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M63 77 L63 94 L71 94 L71 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M25 68 C25 48, 52 44, 74 50 C84 54, 85 73, 73 79 C55 85, 26 81, 25 68 Z" fill="#64748B" {...inkProps()} />
          <path d="M69 54 C69 40, 95 40, 99 54 C99 63, 90 68, 81 67 C73 66, 69 61, 69 54 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M74 44 Q83 41 93 47 L92 56 Q82 54 73 55 Z" fill="#1E293B" />
          {/* Little knitted green bobble hat */}
          <path d="M71 42 Q82 24 94 42 Z" fill="#16A34A" {...inkProps(1.25)} />
          <circle cx="82" cy="28" r="3.5" fill="#FFFDF9" {...inkProps(1)} />
          <Eyes x1={81} y1={49} x2={90} y2={49} color="#FFFFFF" startled={startled} radius={2.15} />
        </svg>
      );

    case 'north_pole_narwhal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M24 62 L9 50 Q16 62 9 74 L26 67 Z" fill="#38BDF8" {...inkProps(1.4)} />
          <path d="M22 64 C22 38, 68 35, 90 48 C96 55, 94 71, 80 76 C56 82, 26 76, 22 64 Z" fill="#7DD3FC" {...inkProps()} />
          <path d="M36 68 C54 76, 78 74, 90 64 C74 68, 52 70, 36 68 Z" fill="#FFFDF9" />
          {/* Peppermint candy-cane tusk */}
          <path d="M90 52 L114 40 L92 56 Z" fill="#FFFDF9" {...inkProps(1.3)} />
          <path d="M96 50 L98 53 M102 47 L104 49 M108 44 L109 46" stroke="#EF4444" strokeWidth="2.2" />
          <CheekBlush x1={80} y1={59} r={2.6} />
          <Eyes x1={82} y1={52} startled={startled} radius={2.35} />
        </svg>
      );

    case 'aurora_swan':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M28 66 C26 48, 56 46, 74 58 C82 66, 78 82, 54 84 C34 85, 28 76, 28 66 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M34 62 C44 50, 66 52, 70 64 C60 72, 40 72, 34 62 Z" fill="#E0F2FE" {...inkProps(1.25)} />
          {/* Curved swan neck */}
          <path d="M68 62 Q78 44 70 28 Q66 19 74 17 Q82 18 81 27 Q87 46 76 66 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <circle cx="76" cy="21" r="7.5" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M83 19 L94 22 L83 24 Z" fill="#F97316" {...inkProps(1.2)} />
          <Eyes x1={78} y1={20} startled={startled} radius={2.15} />
        </svg>
      );

    case 'lantern_gnome':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Glowing hand-held lantern */}
          <path d="M84 64 L92 64 L94 78 L82 78 Z" fill="#FEF08A" {...inkProps(1.25)} />
          <path d="M38 60 C38 78, 44 92, 60 92 C76 92, 82 78, 82 60 Z" fill="#DC2626" {...inkProps()} />
          {/* Fluffy white Santa beard */}
          <path d="M44 52 C42 70, 52 80, 60 80 C68 80, 78 70, 76 52 Z" fill="#FFFDF9" {...inkProps(1.35)} />
          <circle cx="60" cy="48" r="10" fill="#FED7AA" {...inkProps(1.3)} />
          {/* Tall pointed gnome cap covering eyes */}
          <path d="M38 46 Q56 12 74 26 L82 46 Z" fill="#16A34A" {...inkProps()} />
          <circle cx="60" cy="51" r="4" fill="#FB923C" {...inkProps(1.1)} />
        </svg>
      );

    case 'santa_sleigh':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Brass curled runners */}
          <path d="M22 88 L92 88 Q106 88 104 76 M38 78 L38 88 M76 78 L76 88" fill="none" stroke="#FACC15" strokeWidth="3.6" strokeLinecap="round" />
          {/* Gift boxes */}
          <rect x="32" y="40" width="18" height="18" rx="2" fill="#22C55E" {...inkProps(1.25)} />
          <path d="M41 40 L41 58 M32 49 L50 49" stroke="#FACC15" strokeWidth="2.4" />
          <rect x="52" y="34" width="20" height="22" rx="2" fill="#3B82F6" {...inkProps(1.25)} />
          <path d="M62 34 L62 56 M52 45 L72 45" stroke="#EF4444" strokeWidth="2.4" />
          {/* Red carved wooden sleigh */}
          <path d="M22 52 Q26 78 50 78 L88 78 C98 78, 102 64, 92 56 Q80 66 56 64 Q36 62 28 48 Z" fill="#DC2626" {...inkProps()} />
          <path d="M28 52 Q56 64 90 58" stroke="#FACC15" strokeWidth="2.6" fill="none" />
        </svg>
      );

    case 'winter_cardinal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M50 80 L48 97 M62 80 L63 97" stroke="#475569" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 65 L14 71 L20 79 L37 72 Z" fill="#DC2626" {...inkProps(1.35)} />
          {/* Tall cardinal crest */}
          <path d="M56 38 L52 19 L68 31 L73 39 Z" fill="#DC2626" {...inkProps(1.35)} />
          <path d="M34 61 C34 42, 64 38, 76 52 C82 62, 77 80, 56 81 C40 82, 34 72, 34 61 Z" fill="#EF4444" {...inkProps()} />
          <path d="M39 59 C47 50, 62 53, 64 65 C57 71, 43 69, 39 59 Z" fill="#B91C1C" {...inkProps(1.25)} />
          {/* Black face mask & orange cone beak */}
          <ellipse cx="73" cy="48" rx="6" ry="5" fill="#1E293B" />
          <path d="M77 45 L91 49 L77 53 Z" fill="#F97316" {...inkProps(1.25)} />
          <Eyes x1={69} y1={44} startled={startled} radius={2.3} />
        </svg>
      );

    case 'cookie_bear':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="44" cy="89" rx="8.5" ry="6.5" fill="#B45309" {...inkProps(1.35)} />
          <ellipse cx="76" cy="89" rx="8.5" ry="6.5" fill="#B45309" {...inkProps(1.35)} />
          <path d="M35 66 C35 44, 85 44, 85 66 C85 84, 74 90, 60 90 C46 90, 35 84, 35 66 Z" fill="#D97706" {...inkProps()} />
          {/* Holding big chocolate chip cookie */}
          <circle cx="60" cy="70" r="11" fill="#FDE68A" {...inkProps(1.25)} />
          <circle cx="56" cy="67" r="1.8" fill="#451A03" />
          <circle cx="64" cy="72" r="1.8" fill="#451A03" />
          <circle cx="61" cy="65" r="1.5" fill="#451A03" />
          <circle cx="44" cy="30" r="6.5" fill="#D97706" {...inkProps(1.35)} />
          <circle cx="76" cy="30" r="6.5" fill="#D97706" {...inkProps(1.35)} />
          <path d="M40 42 C40 26, 80 26, 80 42 C80 56, 70 60, 60 60 C50 60, 40 56, 40 42 Z" fill="#F59E0B" {...inkProps()} />
          <CheekBlush x1={46} y1={50} x2={74} y2={50} r={2.6} />
          <Eyes x1={52} y1={42} x2={68} y2={42} startled={startled} radius={2.35} />
        </svg>
      );

    case 'candle_mouse':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M32 76 Q14 78 13 68" fill="none" stroke="#F472B6" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M36 68 C35 49, 66 46, 80 58 C86 65, 83 82, 62 84 C44 85, 36 78, 36 68 Z" fill="#CBD5E1" {...inkProps()} />
          <circle cx="64" cy="41" r="7.5" fill="#CBD5E1" {...inkProps(1.4)} />
          <circle cx="64" cy="41" r="3.8" fill="#FBCFE8" />
          <circle cx="82" cy="41" r="7.5" fill="#CBD5E1" {...inkProps(1.4)} />
          <circle cx="82" cy="41" r="3.8" fill="#FBCFE8" />
          <path d="M56 54 C56 41, 88 41, 90 54 C90 64, 81 68, 73 68 C64 68, 56 63, 56 54 Z" fill="#E2E8F0" {...inkProps()} />
          {/* Little wax candle & flame */}
          <rect x="88" y="58" width="7" height="18" rx="1.5" fill="#FFFBEB" {...inkProps(1.1)} />
          <path d="M91.5 48 Q95 53 91.5 57 Q88 53 91.5 48 Z" fill="#FACC15" {...inkProps(0.9)} />
          <CheekBlush x1={65} y1={59} x2={83} y2={59} r={2.6} />
          <Eyes x1={77} y1={51} startled={startled} radius={2.4} />
        </svg>
      );

    case 'snow_puppy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 68 Q16 62 19 48" fill="none" stroke="#FFFDF9" strokeWidth="5" strokeLinecap="round" />
          <path d="M40 76 L39 99 L45 99 L46 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M67 76 L67 99 L73 99 L74 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M29 67 C28 52, 50 48, 70 53 C80 57, 81 74, 71 79 C54 83, 30 80, 29 67 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M34 75 L33 100 L39 100 L41 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M61 76 L61 100 L67 100 L68 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          {/* Floppy golden puppy ears */}
          <ellipse cx="67" cy="41" rx="4.5" ry="9" fill="#D97706" {...inkProps(1.3)} transform="rotate(14 67 41)" />
          <path d="M67 43 C67 30, 95 30, 97 43 C97 53, 88 57, 80 57 C72 57, 67 51, 67 43 Z" fill="#FFFDF9" {...inkProps()} />
          <ellipse cx="95" cy="41" rx="4.5" ry="9" fill="#D97706" {...inkProps(1.3)} transform="rotate(-14 95 41)" />
          <circle cx="97" cy="47" r="2.2" fill="#1E293B" />
          <CheekBlush x1={74} y1={50} r={2.6} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.35} />
        </svg>
      );

    case 'turtledove':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M51 80 L49 95 M63 80 L64 95" stroke="#F43F5E" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M31 64 L13 69 L19 78 L37 72 Z" fill="#E2E8F0" {...inkProps(1.35)} />
          <path d="M33 60 C33 40, 65 38, 78 52 C84 62, 79 80, 57 81 C40 82, 33 72, 33 60 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M38 59 C46 50, 62 52, 64 64 C56 71, 42 69, 38 59 Z" fill="#F1F5F9" {...inkProps(1.25)} />
          {/* Olive sprig in beak */}
          <path d="M78 48 L90 52 L78 55 Z" fill="#F59E0B" {...inkProps(1.2)} />
          <path d="M88 52 Q97 46 104 51" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
          <CheekBlush x1={70} y1={54} r={2.4} />
          <Eyes x1={71} y1={46} startled={startled} radius={2.3} />
        </svg>
      );

    case 'holiday_train':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Smoke puffs */}
          <circle cx="88" cy="24" r="6" fill="#E2E8F0" {...inkProps(1.1)} />
          <circle cx="77" cy="18" r="7.5" fill="#F8FAFC" {...inkProps(1.1)} />
          {/* Brass smokestack & boiler */}
          <path d="M83 46 L81 30 L94 30 L92 46 Z" fill="#FACC15" {...inkProps(1.3)} />
          <rect x="26" y="40" width="28" height="38" rx="3" fill="#16A34A" {...inkProps()} />
          <rect x="46" y="48" width="48" height="30" rx="5" fill="#DC2626" {...inkProps()} />
          <rect x="31" y="46" width="16" height="13" rx="2" fill="#FEF08A" {...inkProps(1.1)} />
          <path d="M94 64 L106 78 L94 78 Z" fill="#FACC15" {...inkProps(1.25)} />
          {/* Wheels */}
          <circle cx="38" cy="84" r="10" fill="#1E293B" {...inkProps(1.4)} />
          <circle cx="38" cy="84" r="4" fill="#FACC15" />
          <circle cx="64" cy="86" r="8" fill="#1E293B" {...inkProps(1.4)} />
          <circle cx="84" cy="86" r="8" fill="#1E293B" {...inkProps(1.4)} />
          <Eyes x1={58} y1={60} x2={72} y2={60} color="#FFFFFF" startled={startled} radius={2.2} />
        </svg>
      );

    case 'sled_husky':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 68 Q12 62 15 45 Q24 44 33 62 Z" fill="#475569" {...inkProps(1.45)} />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L73 100 L74 76 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M28 67 C27 52, 50 48, 70 53 C80 57, 81 74, 71 79 C54 83, 30 80, 28 67 Z" fill="#64748B" {...inkProps()} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M69 35 L66 17 L78 29 Z M84 35 L91 17 L94 33 Z" fill="#475569" {...inkProps(1.35)} />
          <path d="M67 43 C67 30, 95 30, 99 44 C99 52, 90 56, 80 56 C71 56, 67 51, 67 43 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M69 35 Q81 28 93 36 L86 43 L74 43 Z" fill="#475569" />
          <circle cx="99" cy="46" r="2.2" fill="#0F172A" />
          <CheekBlush x1={76} y1={49} r={2.5} />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={78} y1={40} x2={88} y2={40} color="#38BDF8" startled={startled} radius={2.3} />
        </svg>
      );

    case 'ribbon_fox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M32 72 Q10 66 13 42 Q24 38 35 60 Z" fill="#EA580C" {...inkProps(1.45)} />
          <path d="M13 42 Q20 39 24 47 Q16 52 13 42 Z" fill="#FFFDF9" />
          <path d="M42 78 L41 99 L47 99 L48 78 Z" fill="#7C2D12" {...inkProps(1.35)} />
          <path d="M68 78 L68 99 L74 99 L75 78 Z" fill="#7C2D12" {...inkProps(1.35)} />
          <path d="M30 68 C29 52, 52 48, 72 54 C80 58, 80 74, 70 79 C53 84, 31 80, 30 68 Z" fill="#EA580C" {...inkProps()} />
          {/* Crimson gift ribbon bow */}
          <path d="M64 56 L77 65" stroke="#DC2626" strokeWidth="3.5" />
          <path d="M74 63 L69 59 L69 67 Z M74 63 L79 59 L79 67 Z" fill="#EF4444" stroke={INK} strokeWidth="0.8" />
          <path d="M35 76 L34 100 L40 100 L42 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M61 77 L61 100 L67 100 L68 77 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M67 36 L64 17 L78 29 Z M82 36 L90 17 L93 33 Z" fill="#EA580C" {...inkProps(1.4)} />
          <path d="M65 44 C65 30, 95 30, 99 44 C99 52, 89 57, 79 57 C70 57, 65 51, 65 44 Z" fill="#EA580C" {...inkProps()} />
          <circle cx="99" cy="46" r="2.2" fill="#1E293B" />
          <Whiskers cx={92} cy={49} len={7} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.3} />
        </svg>
      );

    case 'angel_cat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <ellipse cx="81" cy="18" rx="12" ry="3.5" fill="none" stroke="#FACC15" strokeWidth="2.6" />
          <path d="M46 58 C26 36, 16 48, 28 66 L46 66 Z" fill="#E0F2FE" {...inkProps(1.35)} />
          <path d="M30 70 Q13 64 16 46 Q24 44 33 62 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L73 100 L74 76 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M29 67 C28 52, 50 48, 70 53 C79 57, 80 74, 70 79 C54 83, 30 80, 29 67 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#FFFDF9" {...inkProps(1.45)} />
          <path d="M69 36 L67 18 L79 29 Z M84 36 L91 18 L94 34 Z" fill="#FFFDF9" {...inkProps(1.35)} />
          <path d="M67 43 C67 30, 95 30, 95 43 C95 54, 87 57, 81 57 C74 57, 67 52, 67 43 Z" fill="#FFFDF9" {...inkProps()} />
          <CheekBlush x1={74} y1={49} x2={89} y2={49} r={2.5} />
          <Whiskers cx={82} cy={50} side="both" len={7.5} />
          <Eyes x1={76} y1={41} x2={87} y2={41} startled={startled} radius={2.35} />
        </svg>
      );

    case 'golden_owl':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M48 90 L46 100 M72 90 L74 100" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M46 84 L50 97 L60 94 L70 97 L74 84 Z" fill="#CA8A04" {...inkProps(1.35)} />
          <path d="M34 62 C32 34, 88 34, 86 62 C86 84, 74 92, 60 92 C46 92, 34 84, 34 62 Z" fill="#FACC15" {...inkProps()} />
          <path d="M43 60 C43 48, 77 48, 77 60 C77 80, 69 89, 60 89 C51 89, 43 80, 43 60 Z" fill="#FEF9C3" />
          <path d="M35 56 C28 66, 31 82, 42 84 C45 74, 44 62, 35 56 Z" fill="#EAB308" {...inkProps(1.4)} />
          <path d="M85 56 C92 66, 89 82, 78 84 C75 74, 76 62, 85 56 Z" fill="#EAB308" {...inkProps(1.4)} />
          <path d="M40 38 C40 24, 80 24, 80 38 C80 51, 66 57, 60 59 C54 57, 40 51, 40 38 Z" fill="#FEF08A" {...inkProps(1.45)} />
          <path d="M57 44 L63 44 L60 51 Z" fill="#EA580C" {...inkProps(1.2)} />
          <Eyes x1={50} y1={39} x2={70} y2={39} startled={startled} radius={2.5} />
        </svg>
      );
  }
}
