import React from 'react';
import { CheekBlush, INK, INK_SOFT, SketchHatch, Whiskers, inkProps, sketchProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

export function renderSavannaPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    case 'meerkat':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Curled upright sentry tail */}
          <path d="M40 94 Q20 88 22 68 Q24 58 29 63 Q27 80 44 86 Z" fill="#B45309" {...inkProps(1.45)} />
          {/* Back paws */}
          <path d="M43 96 Q38 104 48 105 Q55 104 53 96 Z" fill="#A16207" {...inkProps(1.4)} />
          <path d="M67 96 Q65 104 74 105 Q82 104 77 96 Z" fill="#A16207" {...inkProps(1.4)} />
          {/* Upright slender body */}
          <path d="M42 62 C36 78, 38 98, 60 98 C82 98, 84 78, 78 62 C74 52, 46 52, 42 62 Z" fill="#D99B52" {...inkProps()} />
          {/* Cream belly wash */}
          <path d="M49 64 C46 78, 48 93, 60 94 C72 93, 74 78, 71 64 C66 60, 54 60, 49 64 Z" fill="#FDE68A" opacity={0.85} />
          <SketchHatch x={54} y={76} count={3} dx={4} dy={1} len={3.5} opacity={0.35} />
          {/* Back stripes */}
          <path d="M42 74 Q48 73 50 75 M41 82 Q47 81 49 83" {...sketchProps(1.6, 0.5)} />
          {/* Folded sentry forepaws */}
          <path d="M47 64 Q49 77 56 76 Q58 72 54 64" fill="#C2813B" {...inkProps(1.35)} />
          <path d="M73 64 Q71 77 64 76 Q62 72 66 64" fill="#C2813B" {...inkProps(1.35)} />
          {/* Rounded ears */}
          <path d="M42 40 Q36 33 43 32 Q48 33 48 39 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M78 40 Q84 33 77 32 Q72 33 72 39 Z" fill="#78350F" {...inkProps(1.4)} />
          {/* Head */}
          <path d="M43 44 C41 30, 79 30, 77 44 C77 55, 68 59, 60 59 C52 59, 43 55, 43 44 Z" fill="#E6B16A" {...inkProps()} />
          {/* Dark eye patches */}
          <ellipse cx="51" cy="43" rx="6.2" ry="5" fill="#78350F" opacity={0.88} />
          <ellipse cx="69" cy="43" rx="6.2" ry="5" fill="#78350F" opacity={0.88} />
          <CheekBlush x1={46} y1={50} x2={74} y2={50} r={2.8} />
          <Whiskers cx={60} cy={51} side="both" len={7.5} />
          {/* Snout & nose */}
          <ellipse cx="60" cy="49" rx="6.5" ry="4.5" fill="#FEF3C7" {...inkProps(1.1)} />
          <path d="M57 47.5 Q60 46 63 47.5 Q60 50.5 57 47.5 Z" fill={INK} />
          <Eyes x1={51} y1={43} x2={69} y2={43} color="#1C1917" startled={startled} radius={2.35} />
        </svg>
      );

    case 'zebra':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Swishing tail */}
          <path d="M29 66 Q16 74 20 88" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M18 85 Q14 93 21 96 Q25 91 22 85 Z" fill="#1E293B" {...inkProps(1.3)} />
          {/* Far legs */}
          <path d="M40 76 Q38 89 37 100 L43 100 Q45 89 47 76 Z" fill="#E2E8F0" {...inkProps(1.45)} />
          <path d="M68 76 Q67 89 67 100 L73 100 Q74 89 74 76 Z" fill="#E2E8F0" {...inkProps(1.45)} />
          {/* Torso */}
          <path d="M30 67 C28 52, 48 48, 66 51 C80 53, 86 64, 80 76 C73 84, 34 83, 30 67 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Near legs & hooves */}
          <path d="M35 74 Q32 88 31 101 L38 101 Q41 88 43 75 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <path d="M62 75 Q61 89 61 101 L68 101 Q69 89 69 75 Z" fill="#FFFDF9" {...inkProps(1.5)} />
          <path d="M31 97 L38 97 L38 101 L31 101 Z M61 97 L68 97 L68 101 L61 101 Z" fill="#1E293B" {...inkProps(1.1)} />
          {/* Neck & upright bristled mane */}
          <path d="M64 46 C62 34, 70 26, 76 28 C78 34, 74 44, 72 52 Z" fill="#1E293B" {...inkProps(1.3)} />
          <path d="M67 52 Q68 34 77 30 L88 38 Q84 54 78 65 Z" fill="#FFFDF9" {...inkProps()} />
          {/* Hand-drawn zebra stripes */}
          <path d="M40 53 Q44 63 41 74 M49 51 Q54 63 50 76 M59 52 Q64 63 60 76 M68 54 Q73 63 70 72 M71 42 L79 44 M72 36 L81 38" fill="none" stroke="#1E293B" strokeWidth="3.2" strokeLinecap="round" />
          {/* Ears */}
          <path d="M77 29 Q74 18 81 21 Q84 25 82 31 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          <path d="M86 30 Q90 19 94 24 Q92 29 89 33 Z" fill="#FFFDF9" {...inkProps(1.4)} />
          {/* Head & soft muzzle */}
          <path d="M74 34 C76 26, 94 27, 98 37 C101 44, 98 51, 88 51 C79 51, 73 43, 74 34 Z" fill="#FFFDF9" {...inkProps()} />
          <path d="M90 36 C98 36, 102 42, 99 48 C96 52, 88 51, 87 46 C86 40, 87 36, 90 36 Z" fill="#475569" {...inkProps(1.3)} />
          <CheekBlush x1={82} y1={43} r={2.6} />
          <circle cx="96" cy="42" r="1.4" fill="#0F172A" />
          <Eyes x1={85} y1={36} startled={startled} radius={2.3} />
        </svg>
      );

    case 'giraffe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail */}
          <path d="M36 74 Q23 82 26 95" fill="none" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M23 93 Q21 101 27 101 Q30 96 27 92 Z" fill="#78350F" {...inkProps(1.2)} />
          {/* Long slender legs */}
          <path d="M40 82 L38 106 L43 106 L46 82 Z" fill="#F59E0B" {...inkProps(1.4)} />
          <path d="M49 82 L49 105 L54 105 L54 82 Z" fill="#FBBF24" {...inkProps(1.4)} />
          <path d="M62 82 L61 105 L66 105 L67 82 Z" fill="#F59E0B" {...inkProps(1.4)} />
          <path d="M70 82 L71 106 L76 106 L75 82 Z" fill="#FBBF24" {...inkProps(1.4)} />
          <path d="M38 102 L43 102 L43 106 L38 106 Z M49 101 L54 101 L54 105 L49 105 Z M61 101 L66 101 L66 105 L61 105 Z M71 102 L76 102 L76 106 L71 106 Z" fill="#78350F" />
          {/* Body */}
          <path d="M36 74 C34 61, 56 58, 74 63 C82 66, 82 81, 74 84 C58 88, 38 85, 36 74 Z" fill="#FBBF24" {...inkProps()} />
          {/* Long graceful neck + mane tufts */}
          <path d="M62 66 Q65 40 67 24 L77 24 Q77 45 77 68 Z" fill="#FBBF24" {...inkProps()} />
          <path d="M62 32 L58 34 M62 40 L57 42 M61 48 L57 50 M61 56 L57 58" {...sketchProps(2, 0.8)} />
          {/* Giraffe blotch patches */}
          <path d="M44 68 L52 66 L54 73 L46 76 Z M59 71 L67 69 L68 77 L58 78 Z M67 36 L74 35 L73 43 L66 42 Z M65 50 L73 49 L74 56 L66 57 Z" fill="#B45309" opacity={0.82} stroke="#92400E" strokeWidth="0.8" />
          {/* Ossicones & ears */}
          <path d="M69 17 L68 9 M77 17 L79 9" stroke="#78350F" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="68" cy="8.5" r="2.6" fill="#78350F" {...inkProps(1.1)} />
          <circle cx="79" cy="8.5" r="2.6" fill="#78350F" {...inkProps(1.1)} />
          <path d="M64 21 Q55 18 58 24 Q61 26 65 24 Z" fill="#F59E0B" {...inkProps(1.25)} />
          {/* Head & soft snout */}
          <path d="M64 22 C64 14, 83 14, 88 23 C91 28, 86 33, 77 32 C68 32, 64 27, 64 22 Z" fill="#FCD34D" {...inkProps()} />
          <ellipse cx="85" cy="27" rx="6" ry="4.5" fill="#FDE68A" {...inkProps(1.1)} />
          <CheekBlush x1={74} y1={28} r={2.4} />
          <Eyes x1={74} y1={22} startled={startled} radius={2.2} />
        </svg>
      );

    case 'elephant':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail */}
          <path d="M24 68 Q14 75 18 87" fill="none" stroke="#64748B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M16 86 Q14 93 19 94 Q22 90 19 86 Z" fill="#334155" />
          {/* Far legs */}
          <path d="M35 76 Q34 91 34 102 L44 102 Q46 90 46 76 Z" fill="#64748B" {...inkProps(1.45)} />
          <path d="M64 76 Q64 91 65 102 L74 102 Q75 90 74 76 Z" fill="#64748B" {...inkProps(1.45)} />
          {/* Plump body */}
          <path d="M24 64 C22 40, 48 34, 72 40 C86 44, 88 68, 76 78 C64 86, 26 84, 24 64 Z" fill="#94A3B8" {...inkProps()} />
          {/* Near legs + toenails */}
          <path d="M29 74 Q28 90 29 103 L41 103 Q42 89 42 75 Z" fill="#94A3B8" {...inkProps(1.5)} />
          <path d="M58 75 Q58 90 59 103 L70 103 Q71 89 70 76 Z" fill="#94A3B8" {...inkProps(1.5)} />
          <path d="M31 101 Q33 98 35 101 M36 101 Q38 98 40 101 M61 101 Q63 98 65 101 M66 101 Q68 98 69 101" fill="#F1F5F9" stroke={INK} strokeWidth="0.9" />
          <SketchHatch x={44} y={56} count={3} dx={5} dy={2} len={4} opacity={0.32} />
          {/* Head & curling trunk */}
          <path d="M64 48 C62 32, 86 28, 93 42 C96 50, 96 62, 102 68 C108 73, 110 64, 105 61 C113 60, 113 76, 102 77 C92 78, 86 68, 84 61 C74 63, 65 57, 64 48 Z" fill="#94A3B8" {...inkProps()} />
          {/* Big leaf-shaped ear */}
          <path d="M67 34 C50 28, 46 54, 60 64 C69 68, 75 56, 73 42 Z" fill="#CBD5E1" {...inkProps(1.5)} />
          <path d="M64 40 C56 38, 54 52, 61 58 C65 60, 68 53, 67 44 Z" fill="#FBCFE8" opacity={0.62} />
          {/* Ivory tusk */}
          <path d="M88 57 Q98 63 102 55 Q98 66 86 62 Z" fill="#FFFBEB" {...inkProps(1.2)} />
          {/* Trunk wrinkle lines */}
          <path d="M90 53 Q94 52 96 53 M93 61 Q97 60 99 61 M97 68 Q101 68 103 69" {...sketchProps(1.1, 0.55)} />
          <CheekBlush x1={77} y1={52} r={3} />
          <Eyes x1={82} y1={43} startled={startled} radius={2.45} />
        </svg>
      );

    case 'lion_cub':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail */}
          <path d="M30 74 Q14 66 19 48" fill="none" stroke="#D97706" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M16 48 Q13 38 22 41 Q25 48 18 52 Z" fill="#78350F" {...inkProps(1.3)} />
          {/* Fluffy mane wreath */}
          <path d="M48 34 C52 24, 64 22, 72 28 C82 22, 92 28, 92 38 C100 44, 98 58, 90 62 C88 71, 74 74, 64 70 C52 72, 42 64, 44 54 C38 46, 40 36, 48 34 Z" fill="#92400E" {...inkProps()} />
          {/* Paws & body */}
          <path d="M40 76 Q38 90 36 100 Q45 102 48 96 L49 78 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M64 76 Q64 90 62 100 Q71 102 74 96 L74 78 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M30 72 C29 58, 52 54, 70 60 C80 64, 80 82, 68 86 C48 90, 31 85, 30 72 Z" fill="#F59E0B" {...inkProps()} />
          <ellipse cx="55" cy="78" rx="14" ry="7" fill="#FEF3C7" opacity={0.75} />
          <path d="M33 77 Q31 92 31 101 Q41 103 43 97 L43 79 Z" fill="#F59E0B" {...inkProps(1.5)} />
          <path d="M58 78 Q58 92 57 101 Q67 103 69 97 L68 79 Z" fill="#F59E0B" {...inkProps(1.5)} />
          {/* Rounded ears */}
          <circle cx="52" cy="31" r="6.5" fill="#F59E0B" {...inkProps(1.4)} />
          <circle cx="52" cy="31" r="3" fill="#78350F" />
          <circle cx="84" cy="31" r="6.5" fill="#F59E0B" {...inkProps(1.4)} />
          <circle cx="84" cy="31" r="3" fill="#78350F" />
          {/* Head */}
          <path d="M49 46 C49 31, 87 31, 87 46 C87 60, 77 65, 68 65 C59 65, 49 60, 49 46 Z" fill="#FBBF24" {...inkProps()} />
          <ellipse cx="68" cy="54" rx="10" ry="7" fill="#FEF3C7" {...inkProps(1.1)} />
          <CheekBlush x1={55} y1={52} x2={81} y2={52} r={2.9} />
          <Whiskers cx={68} cy={55} side="both" len={9.5} />
          <path d="M64.5 51 Q68 49 71.5 51 Q68 55 64.5 51 Z" fill="#451A03" />
          <path d="M68 54 L68 57 M64 57 Q68 60 72 57" {...sketchProps(1.3, 0.8)} />
          <Eyes x1={60} y1={45} x2={76} y2={45} startled={startled} radius={2.5} />
        </svg>
      );

    case 'cheetah':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Sleek curved tail with dark tip */}
          <path d="M27 72 Q12 80 18 93" fill="none" stroke="#F59E0B" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M27 72 Q12 80 18 93" fill="none" stroke={INK} strokeWidth="1.3" strokeLinecap="round" opacity={0.5} />
          <circle cx="19" cy="94" r="3.2" fill="#1E293B" />
          {/* Lithe legs */}
          <path d="M39 76 L37 101 L43 101 L46 76 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M68 76 L67 101 L73 101 L74 76 Z" fill="#D97706" {...inkProps(1.4)} />
          {/* Lean torso */}
          <path d="M28 69 C26 56, 48 52, 68 56 C80 58, 84 71, 76 78 C62 84, 30 82, 28 69 Z" fill="#FBBF24" {...inkProps()} />
          <path d="M33 74 L31 102 L38 102 L41 75 Z" fill="#FBBF24" {...inkProps(1.45)} />
          <path d="M62 75 L61 102 L68 102 L69 75 Z" fill="#FBBF24" {...inkProps(1.45)} />
          {/* Cheetah spots */}
          <g fill="#1E293B" opacity={0.85}>
            <circle cx="42" cy="64" r="2.2" />
            <circle cx="51" cy="60" r="2.3" />
            <circle cx="57" cy="69" r="2.1" />
            <circle cx="65" cy="63" r="2.3" />
            <circle cx="46" cy="73" r="1.9" />
            <circle cx="71" cy="70" r="1.9" />
          </g>
          {/* Neck & head */}
          <path d="M68 58 Q72 44 77 38 L86 43 Q83 56 76 66 Z" fill="#FBBF24" {...inkProps(1.4)} />
          <circle cx="76" cy="30" r="4.5" fill="#F59E0B" {...inkProps(1.3)} />
          <circle cx="91" cy="30" r="4.5" fill="#F59E0B" {...inkProps(1.3)} />
          <path d="M72 40 C72 28, 96 28, 96 40 C96 50, 88 53, 84 53 C77 53, 72 48, 72 40 Z" fill="#FCD34D" {...inkProps()} />
          {/* Iconic black tear streaks */}
          <path d="M80 41 Q78 46 80 50 M89 41 Q91 46 89 50" stroke="#1E293B" strokeWidth="1.9" strokeLinecap="round" fill="none" />
          <ellipse cx="86" cy="47" rx="5.5" ry="3.8" fill="#FEF3C7" />
          <path d="M84 45.5 L88 45.5 L86 48 Z" fill="#1E293B" />
          <Whiskers cx={86} cy={47} side="both" len={7} />
          <Eyes x1={80} y1={39} x2={89} y2={39} startled={startled} radius={2.15} />
        </svg>
      );

    case 'rhino':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M22 68 Q14 75 18 85" fill="none" stroke="#64748B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Far legs */}
          <path d="M36 78 L36 99 L46 99 L47 78 Z" fill="#64748B" {...inkProps(1.4)} />
          <path d="M66 78 L66 99 L75 99 L76 78 Z" fill="#64748B" {...inkProps(1.4)} />
          {/* Armor-plated body */}
          <path d="M22 66 C20 45, 44 40, 68 44 C82 47, 86 68, 78 79 C64 87, 25 84, 22 66 Z" fill="#94A3B8" {...inkProps()} />
          {/* Armor fold creases */}
          <path d="M44 45 Q41 62 45 77 M67 47 Q64 62 68 78" {...sketchProps(1.6, 0.55)} />
          {/* Near legs */}
          <path d="M29 75 L29 100 L41 100 L42 76 Z" fill="#94A3B8" {...inkProps(1.5)} />
          <path d="M58 76 L58 100 L69 100 L70 76 Z" fill="#94A3B8" {...inkProps(1.5)} />
          <SketchHatch x={49} y={56} count={3} dx={4.5} dy={1} len={4} opacity={0.3} />
          {/* Ears */}
          <path d="M74 36 Q71 25 78 28 Q81 32 79 37 Z" fill="#64748B" {...inkProps(1.3)} />
          {/* Heavy head & twin horns */}
          <path d="M68 50 C68 35, 92 34, 100 48 C105 56, 101 67, 86 67 C73 67, 68 59, 68 50 Z" fill="#94A3B8" {...inkProps()} />
          <path d="M89 48 Q95 34 99 30 Q100 41 96 50 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M98 51 Q107 40 109 36 Q109 47 102 55 Z" fill="#FFFDF7" {...inkProps(1.45)} />
          <CheekBlush x1={82} y1={56} r={2.8} />
          <Eyes x1={85} y1={48} startled={startled} radius={2.25} />
        </svg>
      );

    case 'hippo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Stubby back legs */}
          <path d="M36 78 L36 98 Q42 100 47 98 L47 78 Z" fill="#6D5CAE" {...inkProps(1.4)} />
          <path d="M66 78 L66 98 Q72 100 77 98 L77 78 Z" fill="#6D5CAE" {...inkProps(1.4)} />
          {/* Barrel body */}
          <path d="M22 66 C20 44, 44 38, 68 42 C83 45, 86 70, 74 82 C58 90, 24 85, 22 66 Z" fill="#8B7EC8" {...inkProps()} />
          <ellipse cx="53" cy="72" rx="18" ry="9" fill="#C4B5FD" opacity={0.55} />
          <path d="M28 76 L28 99 Q34 101 40 99 L41 77 Z" fill="#8B7EC8" {...inkProps(1.5)} />
          <path d="M58 77 L58 99 Q64 101 70 99 L70 77 Z" fill="#8B7EC8" {...inkProps(1.5)} />
          {/* Tiny rounded ears */}
          <circle cx="74" cy="35" r="4.8" fill="#8B7EC8" {...inkProps(1.3)} />
          <circle cx="74" cy="35" r="2.2" fill="#F9A8D4" />
          <circle cx="88" cy="35" r="4.8" fill="#8B7EC8" {...inkProps(1.3)} />
          <circle cx="88" cy="35" r="2.2" fill="#F9A8D4" />
          {/* Head & broad muzzle */}
          <path d="M65 50 C64 35, 92 33, 98 46 C106 50, 108 64, 98 69 C84 73, 66 64, 65 50 Z" fill="#8B7EC8" {...inkProps()} />
          <path d="M77 52 C77 45, 104 45, 106 56 C107 66, 98 70, 88 69 C79 68, 77 59, 77 52 Z" fill="#C4B5FD" {...inkProps(1.4)} />
          <circle cx="88" cy="54" r="2.1" fill="#4C1D95" />
          <circle cx="99" cy="54" r="2.1" fill="#4C1D95" />
          <path d="M84 62 Q93 66 101 62" {...sketchProps(1.3, 0.7)} />
          {/* Little ivory tooth */}
          <path d="M84 63 L86 67 L88 63 Z" fill="#FFFDF7" stroke={INK} strokeWidth="0.9" />
          <CheekBlush x1={76} y1={55} r={2.8} />
          <Eyes x1={79} y1={43} x2={90} y2={43} startled={startled} radius={2.3} />
        </svg>
      );

    case 'ostrich':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long legs & two-toed feet */}
          <path d="M51 74 L48 103 M48 103 L41 106 M48 103 L54 106" fill="none" stroke="#F4A261" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M64 74 L65 103 M65 103 L59 106 M65 103 L72 106" fill="none" stroke="#F4A261" strokeWidth="3.2" strokeLinecap="round" />
          {/* Fluffy tail plumes */}
          <path d="M32 58 Q16 50 18 62 Q14 68 24 72 Q19 78 32 76 Z" fill="#F8FAFC" {...inkProps(1.4)} />
          {/* Dark feathered body */}
          <path d="M31 64 C29 46, 52 44, 72 52 C82 57, 81 76, 66 79 C46 82, 32 76, 31 64 Z" fill="#1E293B" {...inkProps()} />
          {/* Layered wing plume */}
          <path d="M38 56 C44 48, 66 50, 70 61 C66 71, 44 72, 38 56 Z" fill="#334155" {...inkProps(1.3)} />
          <path d="M44 58 Q56 56 64 60 M46 64 Q56 62 62 65" stroke="#94A3B8" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity={0.65} />
          {/* Long pink neck */}
          <path d="M65 56 Q68 35 72 21 L79 21 Q77 38 74 58 Z" fill="#FBCFE8" {...inkProps(1.45)} />
          {/* Head tuft, big eyes, flat beak */}
          <path d="M72 13 Q74 8 77 14 M76 13 Q79 9 81 15" {...sketchProps(1.4, 0.8)} />
          <circle cx="76" cy="21" r="8.5" fill="#FBCFE8" {...inkProps(1.5)} />
          <path d="M84 19 L98 22 L84 25 Z" fill="#F59E0B" {...inkProps(1.3)} />
          <CheekBlush x1={74} y1={24} r={2.4} />
          <Eyes x1={78} y1={19} startled={startled} radius={2.45} />
        </svg>
      );

    case 'gazelle':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 68 Q22 72 24 80" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Delicate legs */}
          <path d="M40 76 L38 103 L42 103 L45 76 Z" fill="#C2813B" {...inkProps(1.35)} />
          <path d="M68 76 L67 103 L71 103 L72 76 Z" fill="#C2813B" {...inkProps(1.35)} />
          <path d="M35 75 L32 104 L36 104 L40 76 Z" fill="#D99B52" {...inkProps(1.4)} />
          <path d="M63 75 L62 104 L66 104 L68 76 Z" fill="#D99B52" {...inkProps(1.4)} />
          {/* Graceful body with flank stripe */}
          <path d="M31 66 C29 53, 50 50, 70 55 C78 58, 79 72, 70 77 C54 81, 32 78, 31 66 Z" fill="#D99B52" {...inkProps()} />
          <path d="M40 68 Q56 71 69 68" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M42 74 Q56 79 67 74 L66 78 Q55 82 43 77 Z" fill="#FFFDF7" />
          {/* Neck */}
          <path d="M65 58 Q69 40 75 30 L83 34 Q80 48 74 64 Z" fill="#D99B52" {...inkProps(1.4)} />
          {/* Lyre horns */}
          <path d="M77 25 Q70 11 76 6 M84 25 Q91 11 86 6" fill="none" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M74 16 L76 15 M73 12 L75 11 M86 16 L88 15 M87 12 L89 11" stroke="#64748B" strokeWidth="1" />
          {/* Ear & Head */}
          <path d="M72 28 Q64 23 68 30 Q71 33 75 31 Z" fill="#FDE68A" {...inkProps(1.3)} />
          <path d="M74 30 C74 21, 91 21, 95 31 C97 37, 92 42, 83 41 C76 41, 74 36, 74 30 Z" fill="#E6B16A" {...inkProps()} />
          <path d="M84 31 L93 34" stroke="#78350F" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="94.5" cy="34" r="1.5" fill="#1E293B" />
          <CheekBlush x1={80} y1={37} r={2.3} />
          <Eyes x1={83} y1={30} startled={startled} radius={2.25} />
        </svg>
      );

    case 'warthog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Upright antenna tail */}
          <path d="M27 62 Q15 44 21 30" fill="none" stroke="#78350F" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="21" cy="29" r="3.5" fill="#451A03" {...inkProps(1.1)} />
          {/* Trotters */}
          <path d="M36 78 L35 98 L42 98 L44 78 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M65 78 L65 98 L72 98 L73 78 Z" fill="#78350F" {...inkProps(1.4)} />
          {/* Bristled mane & stout body */}
          <path d="M32 54 Q46 42 64 46 Q74 44 77 52" fill="#451A03" {...inkProps(1.2)} />
          <path d="M25 66 C23 49, 48 45, 70 50 C82 54, 83 74, 72 80 C55 86, 26 81, 25 66 Z" fill="#8C5A3C" {...inkProps()} />
          <SketchHatch x={40} y={62} count={3} dx={5} dy={2} len={4} opacity={0.4} />
          <path d="M31 77 L30 99 L37 99 L39 78 Z" fill="#8C5A3C" {...inkProps(1.45)} />
          <path d="M58 78 L58 99 L65 99 L66 78 Z" fill="#8C5A3C" {...inkProps(1.45)} />
          {/* Broad flat snouted head + curved tusks */}
          <path d="M67 52 C67 36, 94 36, 102 52 C105 61, 98 69, 84 68 C72 67, 67 60, 67 52 Z" fill="#9C6B4D" {...inkProps()} />
          <ellipse cx="97" cy="57" rx="7" ry="6" fill="#FDBA74" {...inkProps(1.3)} />
          <circle cx="95" cy="56" r="1.5" fill="#451A03" />
          <circle cx="100" cy="56" r="1.5" fill="#451A03" />
          <path d="M88 57 Q88 43 95 40 Q92 49 91 58 Z" fill="#FFFBEB" {...inkProps(1.25)} />
          <path d="M98 58 Q106 47 109 42 Q107 52 101 60 Z" fill="#FFFBEB" {...inkProps(1.25)} />
          <circle cx="77" cy="40" r="4.5" fill="#8C5A3C" {...inkProps(1.25)} />
          <CheekBlush x1={77} y1={56} r={2.7} />
          <Eyes x1={82} y1={46} startled={startled} radius={2.3} />
        </svg>
      );

    case 'crowned_crane':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tall wading legs */}
          <path d="M53 74 L51 105 M51 105 L45 107 M51 105 L56 107" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M65 74 L67 105 M67 105 L62 107 M67 105 L72 107" fill="none" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          {/* Body & folded white-and-gold wing */}
          <path d="M30 63 C30 48, 54 46, 70 55 C77 61, 74 75, 58 77 C40 79, 30 72, 30 63 Z" fill="#334155" {...inkProps()} />
          <path d="M36 62 C44 53, 62 55, 66 64 C60 72, 42 72, 36 62 Z" fill="#F8FAFC" {...inkProps(1.3)} />
          <path d="M40 64 Q52 62 60 66" stroke="#F59E0B" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {/* S-curved neck */}
          <path d="M62 58 Q66 39 73 28 L80 31 Q74 44 71 62 Z" fill="#334155" {...inkProps(1.4)} />
          {/* Golden sunburst crown */}
          <g stroke="#FBBF24" strokeWidth="2" strokeLinecap="round">
            <path d="M74 20 L68 7 M77 19 L74 5 M80 19 L80 5 M83 20 L86 7 M85 21 L91 10" />
          </g>
          {/* Head, white cheek patch, red wattle */}
          <circle cx="78" cy="27" r="7.5" fill="#1E293B" {...inkProps(1.4)} />
          <circle cx="77" cy="28" r="4" fill="#FFFDF7" />
          <path d="M79 34 Q81 39 84 35 Z" fill="#E11D48" />
          <path d="M85 25 L98 28 L85 30 Z" fill="#64748B" {...inkProps(1.2)} />
          <Eyes x1={79} y1={25} color="#FEF08A" startled={startled} radius={2.05} />
        </svg>
      );

    case 'secretary_bird':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long pink legs with feathered dark shorts */}
          <path d="M51 74 L50 105 M50 105 L45 107 M50 105 L55 107" fill="none" stroke="#FBCFE8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M63 74 L64 105 M64 105 L59 107 M64 105 L69 107" fill="none" stroke="#FBCFE8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M47 70 L55 70 L53 81 L49 81 Z M59 70 L67 70 L65 81 L61 81 Z" fill="#1E293B" {...inkProps(1.2)} />
          {/* Tail */}
          <path d="M32 66 L16 80 L25 83 L38 72 Z" fill="#1E293B" {...inkProps(1.3)} />
          {/* Pearl grey body */}
          <path d="M34 62 C34 45, 56 44, 70 53 C77 60, 74 75, 58 76 C42 77, 34 70, 34 62 Z" fill="#CBD5E1" {...inkProps()} />
          <path d="M38 61 C46 54, 62 55, 65 64 C59 70, 44 70, 38 61 Z" fill="#64748B" {...inkProps(1.2)} />
          {/* Upright neck & black quill crest */}
          <path d="M62 55 Q65 38 69 27 L77 29 Q74 42 70 58 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <path d="M67 24 L54 14 M68 27 L52 21 M69 30 L55 28" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
          {/* Head, coral face mask, hooked beak */}
          <circle cx="74" cy="27" r="8" fill="#E2E8F0" {...inkProps(1.4)} />
          <ellipse cx="77" cy="27" rx="4.8" ry="3.6" fill="#F97316" />
          <path d="M81 26 L92 28 Q87 33 81 30 Z" fill="#334155" {...inkProps(1.2)} />
          <Eyes x1={76} y1={26} startled={startled} radius={2.15} />
        </svg>
      );

    case 'honey_badger':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Stubby tail */}
          <path d="M27 66 Q16 58 20 50 Q27 54 31 64 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Low squat dark body */}
          <path d="M26 68 C25 50, 50 45, 72 48 C84 51, 86 72, 74 79 C56 85, 27 81, 26 68 Z" fill="#1E293B" {...inkProps()} />
          {/* Silver-white dorsal mantle */}
          <path d="M28 57 C36 45, 62 43, 82 48 C86 52, 84 58, 76 58 C58 56, 38 58, 28 57 Z" fill="#E2E8F0" {...inkProps(1.4)} />
          <SketchHatch x={46} y={50} count={3} dx={5} dy={0} len={3.5} opacity={0.35} />
          {/* Sturdy clawed paws */}
          <path d="M35 76 L34 92 Q40 94 45 92 L45 77 Z" fill="#0F172A" {...inkProps(1.4)} />
          <path d="M62 76 L61 92 Q67 94 72 92 L72 77 Z" fill="#0F172A" {...inkProps(1.4)} />
          <path d="M44 92 L48 93 M71 92 L75 93" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" />
          {/* Head */}
          <path d="M70 55 C70 42, 94 42, 98 55 C99 63, 91 68, 82 67 C74 66, 70 61, 70 55 Z" fill="#1E293B" {...inkProps()} />
          <path d="M73 49 C78 42, 90 42, 94 49 C88 51, 78 51, 73 49 Z" fill="#E2E8F0" {...inkProps(1.2)} />
          <circle cx="98" cy="57" r="2.2" fill="#0F172A" />
          <Whiskers cx={92} cy={60} len={7} color="#94A3B8" />
          <Eyes x1={86} y1={54} color="#FFFFFF" startled={startled} radius={2.2} />
        </svg>
      );

    case 'african_wild_dog':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Bushy white-tipped tail */}
          <path d="M28 68 Q14 58 20 46 Q27 51 31 64 Z" fill="#F8FAFC" {...inkProps(1.4)} />
          <path d="M22 60 Q25 64 29 66" stroke="#1E293B" strokeWidth="3" />
          {/* Far legs */}
          <path d="M40 76 L39 101 L44 101 L46 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M68 76 L68 101 L73 101 L74 76 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Patchwork painted coat body */}
          <path d="M29 67 C28 53, 50 50, 70 55 C80 58, 80 73, 70 78 C53 82, 31 79, 29 67 Z" fill="#D97706" {...inkProps()} />
          <path d="M38 60 Q48 56 50 65 Q44 72 36 67 Z" fill="#1E293B" />
          <path d="M56 58 Q64 56 66 64 Q61 68 55 64 Z" fill="#FEF3C7" />
          <path d="M34 74 L33 102 L39 102 L41 75 Z" fill="#D97706" {...inkProps(1.45)} />
          <path d="M62 75 L62 102 L68 102 L69 75 Z" fill="#D97706" {...inkProps(1.45)} />
          {/* Huge satellite dish ears */}
          <ellipse cx="73" cy="24" rx="7" ry="10.5" fill="#1E293B" {...inkProps(1.4)} transform="rotate(-14 73 24)" />
          <ellipse cx="73" cy="25" rx="3.8" ry="6" fill="#FDBA74" transform="rotate(-14 73 25)" />
          <ellipse cx="90" cy="24" rx="7" ry="10.5" fill="#1E293B" {...inkProps(1.4)} transform="rotate(14 90 24)" />
          <ellipse cx="90" cy="25" rx="3.8" ry="6" fill="#FDBA74" transform="rotate(14 90 25)" />
          {/* Head & dark muzzle */}
          <path d="M69 44 C69 31, 95 31, 97 44 C100 51, 94 56, 83 56 C74 56, 69 51, 69 44 Z" fill="#D97706" {...inkProps()} />
          <ellipse cx="92" cy="48" rx="6.5" ry="4.5" fill="#1E293B" {...inkProps(1.2)} />
          <CheekBlush x1={77} y1={48} r={2.5} />
          <Whiskers cx={93} cy={49} len={7} />
          <Eyes x1={79} y1={41} x2={88} y2={41} startled={startled} radius={2.25} />
        </svg>
      );

    case 'serval':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 68 Q16 74 22 86" fill="none" stroke="#F59E0B" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M19 83 L23 87" stroke="#1E293B" strokeWidth="3.5" strokeLinecap="round" />
          {/* Long slender cat legs */}
          <path d="M39 76 L37 104 L42 104 L44 76 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M67 76 L67 104 L72 104 L73 76 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M29 67 C28 53, 50 50, 70 55 C78 58, 78 73, 70 78 C54 81, 31 79, 29 67 Z" fill="#FBBF24" {...inkProps()} />
          <path d="M34 74 L32 104 L37 104 L39 75 Z" fill="#FBBF24" {...inkProps(1.45)} />
          <path d="M61 75 L61 104 L66 104 L67 75 Z" fill="#FBBF24" {...inkProps(1.45)} />
          {/* Bold stripes & spots */}
          <g fill="#1E293B">
            <circle cx="43" cy="64" r="2.2" />
            <circle cx="52" cy="61" r="2.4" />
            <circle cx="60" cy="67" r="2.2" />
            <circle cx="48" cy="72" r="2" />
          </g>
          {/* Tall oval serval ears */}
          <ellipse cx="75" cy="21" rx="4.5" ry="9.5" fill="#F59E0B" {...inkProps(1.35)} transform="rotate(-8 75 21)" />
          <ellipse cx="75" cy="22" rx="2.2" ry="5.5" fill="#FDE68A" transform="rotate(-8 75 22)" />
          <ellipse cx="87" cy="21" rx="4.5" ry="9.5" fill="#F59E0B" {...inkProps(1.35)} transform="rotate(8 87 21)" />
          <ellipse cx="87" cy="22" rx="2.2" ry="5.5" fill="#FDE68A" transform="rotate(8 87 22)" />
          {/* Head */}
          <path d="M70 39 C70 28, 92 28, 93 39 C93 48, 86 52, 81 52 C75 52, 70 47, 70 39 Z" fill="#FCD34D" {...inkProps()} />
          <ellipse cx="83" cy="46" rx="5" ry="3.5" fill="#FEF3C7" />
          <path d="M81 44.5 L85 44.5 L83 47 Z" fill="#E11D48" />
          <CheekBlush x1={76} y1={44} x2={89} y2={44} r={2.3} />
          <Whiskers cx={83} cy={46} side="both" len={7} />
          <Eyes x1={77} y1={37} x2={86} y2={37} startled={startled} radius={2.2} />
        </svg>
      );

    case 'pangolin':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Armored curved tail */}
          <path d="M36 74 Q14 78 12 63 Q20 65 36 62 Z" fill="#92400E" {...inkProps(1.45)} />
          {/* Claws & feet */}
          <path d="M40 78 L39 95 L48 95 L48 78 Z" fill="#78350F" {...inkProps(1.4)} />
          <path d="M62 78 L62 95 L71 95 L71 78 Z" fill="#78350F" {...inkProps(1.4)} />
          {/* Arched pinecone-scale shell */}
          <path d="M30 68 C30 40, 74 36, 84 64 C84 78, 68 82, 54 81 C40 80, 30 76, 30 68 Z" fill="#B45309" {...inkProps()} />
          {/* Overlapping hand-drawn diamond scales */}
          <path d="M40 55 L46 49 L52 55 L46 61 Z M52 52 L58 46 L64 52 L58 58 Z M64 55 L70 49 L76 55 L70 61 Z M46 65 L52 59 L58 65 L52 71 Z M58 65 L64 59 L70 65 L64 71 Z" fill="#D97706" stroke={INK} strokeWidth="1.15" />
          {/* Tapered snout head */}
          <path d="M77 62 C82 54, 96 58, 102 66 C103 71, 95 75, 84 74 C77 73, 75 68, 77 62 Z" fill="#FDE68A" {...inkProps(1.45)} />
          <circle cx="101" cy="67" r="1.8" fill={INK} />
          <CheekBlush x1={87} y1={69} r={2.3} />
          <Eyes x1={88} y1={63} startled={startled} radius={2.15} />
        </svg>
      );

    case 'hornbill':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Long tail */}
          <path d="M32 68 L14 82 L22 86 L40 74 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M52 79 L50 96 M50 96 L45 99 M50 96 L55 99 M62 79 L63 96 M63 96 L58 99 M63 96 L68 99" fill="none" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Body & folded wing */}
          <path d="M32 60 C32 42, 58 40, 71 54 C76 62, 72 78, 55 80 C39 81, 32 72, 32 60 Z" fill="#1E293B" {...inkProps()} />
          <path d="M38 59 C46 50, 62 54, 64 65 C57 73, 42 71, 38 59 Z" fill="#334155" {...inkProps(1.25)} />
          <ellipse cx="61" cy="66" rx="9" ry="11" fill="#F8FAFC" />
          {/* White neck/head */}
          <circle cx="69" cy="40" r="12" fill="#F8FAFC" {...inkProps(1.5)} />
          {/* Giant golden casqued bill */}
          <path d="M77 33 C92 26, 108 32, 109 42 C99 44, 86 44, 78 44 Z" fill="#F59E0B" {...inkProps(1.5)} />
          <path d="M77 31 C86 24, 98 25, 100 32 C93 34, 83 34, 77 34 Z" fill="#EA580C" {...inkProps(1.3)} />
          <CheekBlush x1={67} y1={43} r={2.5} />
          <Eyes x1={71} y1={37} startled={startled} radius={2.3} />
        </svg>
      );

    case 'baboon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Arched tail */}
          <path d="M28 70 Q15 50 26 38 Q30 43 26 52" fill="none" stroke="#78350F" strokeWidth="3.6" strokeLinecap="round" />
          {/* Limbs & seated body */}
          <path d="M36 78 L34 98 L41 98 L43 78 Z" fill="#57534E" {...inkProps(1.4)} />
          <path d="M62 78 L62 98 L69 98 L69 78 Z" fill="#57534E" {...inkProps(1.4)} />
          <path d="M29 68 C29 50, 52 46, 70 53 C79 58, 79 76, 68 81 C48 85, 30 80, 29 68 Z" fill="#78716C" {...inkProps()} />
          <SketchHatch x={44} y={62} count={3} dx={5} dy={1.5} len={4} opacity={0.35} />
          {/* Fluffy cape & head */}
          <path d="M59 44 C56 29, 88 26, 91 44 C92 58, 82 64, 72 64 C62 64, 59 55, 59 44 Z" fill="#A8A29E" {...inkProps()} />
          <ellipse cx="86" cy="49" rx="10" ry="7.5" fill="#F4A261" {...inkProps(1.35)} />
          <ellipse cx="93" cy="51" rx="4.5" ry="3.8" fill="#1E293B" />
          <CheekBlush x1={76} y1={50} r={2.6} />
          <Eyes x1={78} y1={41} x2={87} y2={41} startled={startled} radius={2.2} />
        </svg>
      );

    case 'wildebeest':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 68 Q16 74 20 87" fill="none" stroke="#1E293B" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M39 76 L38 100 L44 100 L46 76 Z" fill="#334155" {...inkProps(1.4)} />
          <path d="M66 76 L66 100 L72 100 L73 76 Z" fill="#334155" {...inkProps(1.4)} />
          {/* Humped muscular body */}
          <path d="M26 66 C25 46, 54 40, 75 48 C83 53, 83 73, 73 79 C55 85, 27 81, 26 66 Z" fill="#475569" {...inkProps()} />
          {/* Shaggy beard & brindle stripes */}
          <path d="M40 52 Q43 64 41 73 M50 50 Q53 64 51 74 M60 51 Q63 64 61 73" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" fill="none" opacity={0.7} />
          <path d="M33 75 L32 101 L38 101 L40 76 Z" fill="#475569" {...inkProps(1.45)} />
          <path d="M60 76 L60 101 L66 101 L67 76 Z" fill="#475569" {...inkProps(1.45)} />
          <path d="M74 58 Q72 71 78 74 Q82 68 80 58 Z" fill="#1E293B" {...inkProps(1.2)} />
          {/* Curved horns */}
          <path d="M76 34 Q68 24 72 18 Q77 23 80 32" fill="none" stroke="#CBD5E1" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M88 34 Q96 24 92 18 Q87 23 84 32" fill="none" stroke="#CBD5E1" strokeWidth="3.8" strokeLinecap="round" />
          {/* Long face */}
          <path d="M71 42 C71 31, 93 31, 95 45 C96 56, 89 61, 82 61 C75 61, 71 54, 71 42 Z" fill="#334155" {...inkProps()} />
          <ellipse cx="86" cy="54" rx="7" ry="4.8" fill="#1E293B" />
          <Eyes x1={79} y1={43} x2={88} y2={43} color="#FEF08A" startled={startled} radius={2.2} />
        </svg>
      );

    case 'flamingo':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Standing leg + tucked leg */}
          <path d="M56 75 L56 106 M56 106 L49 107 M56 106 L62 107" fill="none" stroke="#FB7185" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M63 75 L70 86 L58 88" fill="none" stroke="#FB7185" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Rosy feathered body */}
          <path d="M31 64 C31 46, 58 44, 72 55 C77 63, 73 76, 56 78 C39 79, 31 72, 31 64 Z" fill="#FB7185" {...inkProps()} />
          <path d="M36 62 C44 52, 62 54, 65 65 C58 72, 42 71, 36 62 Z" fill="#FDA4AF" {...inkProps(1.25)} />
          {/* Graceful S-neck */}
          <path d="M66 57 Q78 46 72 30 Q68 20 75 18 Q82 18 81 26 Q84 44 74 62 Z" fill="#FB7185" {...inkProps(1.4)} />
          {/* Head & curved black-tipped beak */}
          <circle cx="77" cy="21" r="7.5" fill="#FB7185" {...inkProps(1.4)} />
          <path d="M84 20 Q94 21 94 29 L88 30 Q88 25 83 25 Z" fill="#1E293B" {...inkProps(1.2)} />
          <CheekBlush x1={75} y1={24} color="#E11D48" r={2.3} />
          <Eyes x1={79} y1={19} startled={startled} radius={2.1} />
        </svg>
      );

    case 'impala':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M30 68 Q22 72 24 81" fill="none" stroke="#78350F" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M40 76 L38 103 L42 103 L45 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M68 76 L67 103 L71 103 L72 76 Z" fill="#B45309" {...inkProps(1.35)} />
          <path d="M31 66 C29 53, 50 50, 70 55 C78 58, 79 72, 70 77 C54 81, 32 78, 31 66 Z" fill="#D97706" {...inkProps()} />
          <path d="M41 74 Q56 79 67 74 L66 78 Q55 82 43 77 Z" fill="#FFFDF7" />
          <path d="M35 75 L33 103 L37 103 L40 76 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M63 75 L62 103 L66 103 L68 76 Z" fill="#D97706" {...inkProps(1.4)} />
          <path d="M65 58 Q69 40 75 30 L83 34 Q80 48 74 64 Z" fill="#D97706" {...inkProps(1.4)} />
          {/* Tall lyre horns */}
          <path d="M77 25 Q69 13 77 4 M84 25 Q92 13 84 4" fill="none" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M72 28 Q63 23 67 30 Q71 33 75 31 Z" fill="#FDE68A" {...inkProps(1.3)} />
          <path d="M74 30 C74 21, 91 21, 95 31 C97 37, 92 42, 83 41 C76 41, 74 36, 74 30 Z" fill="#F59E0B" {...inkProps()} />
          <circle cx="94" cy="34" r="1.5" fill="#1E293B" />
          <CheekBlush x1={80} y1={37} r={2.3} />
          <Eyes x1={83} y1={30} startled={startled} radius={2.2} />
        </svg>
      );

    case 'rock_hyrax':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Warm boulder perch */}
          <path d="M22 98 C24 85, 42 82, 62 84 C82 82, 98 86, 98 98 Z" fill="#94A3B8" {...inkProps(1.45)} />
          {/* Plump little paws */}
          <ellipse cx="44" cy="86" rx="6.5" ry="4" fill="#78350F" {...inkProps(1.3)} />
          <ellipse cx="74" cy="86" rx="6.5" ry="4" fill="#78350F" {...inkProps(1.3)} />
          {/* Cozy potato-shaped body */}
          <path d="M30 66 C28 42, 54 38, 76 44 C88 49, 90 74, 78 83 C60 89, 32 84, 30 66 Z" fill="#9C6B4D" {...inkProps()} />
          <ellipse cx="58" cy="72" rx="16" ry="9" fill="#D6C4B0" opacity={0.75} />
          <SketchHatch x={44} y={54} count={3} dx={5} dy={1} len={3.5} opacity={0.35} />
          {/* Tiny ears & cute round face */}
          <circle cx="67" cy="40" r="4.5" fill="#78350F" {...inkProps(1.25)} />
          <circle cx="85" cy="40" r="4.5" fill="#78350F" {...inkProps(1.25)} />
          <path d="M62 54 C62 40, 90 40, 90 54 C90 66, 82 70, 76 70 C68 70, 62 65, 62 54 Z" fill="#B07D5C" {...inkProps()} />
          <CheekBlush x1={68} y1={59} x2={85} y2={59} r={2.8} />
          <Whiskers cx={78} cy={59} side="both" len={8} />
          <path d="M75 56 Q78 54.5 81 56 Q78 59.5 75 56 Z" fill="#1E293B" />
          <Eyes x1={71} y1={51} x2={83} y2={51} startled={startled} radius={2.3} />
        </svg>
      );

    case 'weaver_bird':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Twig perch */}
          <path d="M22 86 Q60 81 96 86" fill="none" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M51 77 L50 85 M61 77 L62 85" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
          {/* Tail */}
          <path d="M34 64 L16 68 L22 76 L39 71 Z" fill="#CA8A04" {...inkProps(1.35)} />
          {/* Plump golden bird */}
          <path d="M35 61 C35 42, 62 39, 75 52 C81 61, 77 77, 58 79 C41 80, 35 72, 35 61 Z" fill="#FACC15" {...inkProps()} />
          <path d="M40 59 C47 50, 63 52, 66 63 C59 71, 44 70, 40 59 Z" fill="#CA8A04" {...inkProps(1.3)} />
          <path d="M45 60 Q55 58 61 62 M47 65 Q55 64 59 67" {...sketchProps(1.1, 0.55)} />
          {/* Head & dark mask */}
          <circle cx="70" cy="43" r="13.5" fill="#FACC15" {...inkProps(1.5)} />
          <path d="M68 38 C75 34, 83 39, 82 47 C77 50, 69 49, 68 38 Z" fill="#1E293B" />
          <path d="M82 40 L94 44 L82 48 Z" fill="#475569" {...inkProps(1.3)} />
          <Eyes x1={74} y1={42} color="#EF4444" startled={startled} radius={2.2} />
        </svg>
      );

    case 'bat_eared_fox':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Fluffy tail */}
          <path d="M29 68 Q12 60 15 44 Q24 44 33 62 Z" fill="#94A3B8" {...inkProps(1.45)} />
          <path d="M15 44 Q20 44 23 50 Q16 53 15 44 Z" fill="#1E293B" />
          {/* Slender legs */}
          <path d="M40 76 L39 98 L44 98 L45 76 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M66 76 L66 98 L71 98 L72 76 Z" fill="#1E293B" {...inkProps(1.35)} />
          <path d="M29 68 C29 53, 52 50, 70 55 C78 59, 78 74, 68 78 C52 82, 30 79, 29 68 Z" fill="#CBD5E1" {...inkProps()} />
          <path d="M35 75 L34 99 L39 99 L41 76 Z" fill="#1E293B" {...inkProps(1.4)} />
          <path d="M60 76 L60 99 L65 99 L66 76 Z" fill="#1E293B" {...inkProps(1.4)} />
          {/* Oversized bat ears */}
          <path d="M68 36 Q60 14 75 16 Q80 26 77 37 Z" fill="#1E293B" {...inkProps(1.45)} />
          <path d="M70 33 Q65 20 74 20 Q76 27 75 34 Z" fill="#FDE68A" />
          <path d="M84 36 Q88 14 97 19 Q95 30 89 39 Z" fill="#1E293B" {...inkProps(1.45)} />
          <path d="M86 34 Q89 20 94 23 Q93 29 88 35 Z" fill="#FDE68A" />
          {/* Fox head & bandit mask */}
          <path d="M67 44 C67 31, 93 31, 96 44 C97 52, 89 56, 80 56 C72 56, 67 51, 67 44 Z" fill="#E2E8F0" {...inkProps()} />
          <path d="M71 42 Q82 39 93 43 L92 48 Q82 46 72 48 Z" fill="#1E293B" opacity={0.85} />
          <circle cx="96" cy="48" r="2" fill="#0F172A" />
          <CheekBlush x1={74} y1={50} r={2.5} />
          <Whiskers cx={90} cy={49} len={7} />
          <Eyes x1={77} y1={43} x2={87} y2={43} color="#FEF08A" startled={startled} radius={2.2} />
        </svg>
      );

    case 'okapi':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 68 Q17 75 21 86" fill="none" stroke="#451A03" strokeWidth="2.5" strokeLinecap="round" />
          {/* White-stocking legs with dark bands */}
          <path d="M39 76 L37 101 L43 101 L45 76 Z" fill="#FFFDF7" {...inkProps(1.4)} />
          <path d="M67 76 L67 101 L73 101 L74 76 Z" fill="#FFFDF7" {...inkProps(1.4)} />
          {/* Chestnut velvet body */}
          <path d="M27 66 C26 51, 49 48, 69 53 C79 56, 80 73, 70 78 C54 83, 29 80, 27 66 Z" fill="#6D281D" {...inkProps()} />
          {/* White rump zebra stripes */}
          <path d="M32 61 L42 60 M31 66 L42 65 M33 71 L43 70" stroke="#FFFDF7" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M33 75 L31 102 L37 102 L40 76 Z" fill="#FFFDF7" {...inkProps(1.45)} />
          <path d="M61 76 L61 102 L67 102 L68 76 Z" fill="#FFFDF7" {...inkProps(1.45)} />
          <path d="M32 82 L38 82 M61 82 L67 82" stroke="#1E293B" strokeWidth="2.8" />
          {/* Neck & pale face */}
          <path d="M64 56 Q69 38 75 28 L83 32 Q80 46 73 63 Z" fill="#6D281D" {...inkProps(1.45)} />
          <path d="M77 25 L75 18 M83 25 L85 18" stroke="#451A03" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M72 28 Q64 23 68 30 Q71 32 75 31 Z" fill="#8C3A2B" {...inkProps(1.3)} />
          <path d="M74 31 C74 22, 91 22, 96 32 C98 38, 92 43, 83 42 C76 42, 74 37, 74 31 Z" fill="#E2E8F0" {...inkProps()} />
          <circle cx="95" cy="35" r="1.7" fill="#1E293B" />
          <CheekBlush x1={81} y1={37} r={2.3} />
          <Eyes x1={83} y1={31} startled={startled} radius={2.2} />
        </svg>
      );

    case 'jackal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M27 68 Q13 62 17 48 Q24 50 32 64 Z" fill="#475569" {...inkProps(1.4)} />
          <path d="M40 76 L39 99 L44 99 L45 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M67 76 L67 99 L72 99 L73 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M29 67 C28 53, 50 50, 70 55 C78 58, 79 73, 69 78 C53 82, 31 79, 29 67 Z" fill="#D97706" {...inkProps()} />
          {/* Silver-black saddle */}
          <path d="M35 55 C44 49, 60 50, 67 56 C62 63, 44 63, 35 55 Z" fill="#334155" {...inkProps(1.25)} />
          <path d="M34 75 L33 100 L39 100 L41 76 Z" fill="#F59E0B" {...inkProps(1.45)} />
          <path d="M61 76 L61 100 L67 100 L68 76 Z" fill="#F59E0B" {...inkProps(1.45)} />
          {/* Pointed ears & fox-like muzzle */}
          <path d="M70 35 L66 19 L78 29 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M84 35 L90 19 L93 33 Z" fill="#D97706" {...inkProps(1.35)} />
          <path d="M69 43 C69 30, 94 30, 98 44 C99 51, 91 55, 81 55 C73 55, 69 50, 69 43 Z" fill="#F59E0B" {...inkProps()} />
          <circle cx="98" cy="46" r="2" fill="#1E293B" />
          <CheekBlush x1={76} y1={48} r={2.4} />
          <Whiskers cx={92} cy={48} len={7} />
          <Eyes x1={79} y1={40} x2={88} y2={40} startled={startled} radius={2.2} />
        </svg>
      );

    case 'caracal':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M29 68 Q18 76 23 87" fill="none" stroke="#C2410C" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M40 76 L39 100 L44 100 L45 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M67 76 L67 100 L72 100 L73 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M29 67 C28 53, 50 50, 70 55 C78 58, 79 73, 69 78 C53 82, 31 79, 29 67 Z" fill="#D97706" {...inkProps()} />
          <ellipse cx="54" cy="74" rx="14" ry="6" fill="#FDE68A" opacity={0.75} />
          <path d="M34 75 L33 101 L39 101 L41 76 Z" fill="#EA580C" {...inkProps(1.45)} />
          <path d="M61 76 L61 101 L67 101 L68 76 Z" fill="#EA580C" {...inkProps(1.45)} />
          {/* Iconic black ear tufts */}
          <path d="M70 35 L68 18 L79 29 Z" fill="#EA580C" {...inkProps(1.35)} />
          <path d="M68 18 L63 8 M68 18 L67 7" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M84 35 L91 18 L93 33 Z" fill="#EA580C" {...inkProps(1.35)} />
          <path d="M91 18 L96 8 M91 18 L92 7" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
          {/* Head */}
          <path d="M69 42 C69 30, 93 30, 93 42 C93 52, 86 55, 81 55 C74 55, 69 50, 69 42 Z" fill="#FB923C" {...inkProps()} />
          <ellipse cx="83" cy="48" rx="5.5" ry="3.8" fill="#FEF3C7" />
          <path d="M81 46.5 L85 46.5 L83 49 Z" fill="#9A3412" />
          <CheekBlush x1={75} y1={46} x2={89} y2={46} r={2.3} />
          <Whiskers cx={83} cy={48} side="both" len={7.5} />
          <Eyes x1={77} y1={39} x2={86} y2={39} startled={startled} radius={2.2} />
        </svg>
      );

    case 'aardvark':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Thick tapering kangaroo-like tail */}
          <path d="M32 70 Q10 80 12 68 Q18 65 34 62 Z" fill="#A8A29E" {...inkProps(1.45)} />
          <path d="M38 78 L37 97 L45 97 L45 78 Z" fill="#78716C" {...inkProps(1.4)} />
          <path d="M63 78 L63 97 L71 97 L71 78 Z" fill="#78716C" {...inkProps(1.4)} />
          {/* Arched body */}
          <path d="M29 66 C29 45, 54 41, 74 49 C82 54, 82 74, 70 80 C53 85, 30 81, 29 66 Z" fill="#A8A29E" {...inkProps()} />
          <SketchHatch x={46} y={56} count={3} dx={5} dy={1.5} len={4} opacity={0.35} />
          {/* Tall rabbit-like ears */}
          <ellipse cx="75" cy="24" rx="4.2" ry="12" fill="#D6D3D1" {...inkProps(1.35)} transform="rotate(-14 75 24)" />
          <ellipse cx="83" cy="24" rx="4.2" ry="12" fill="#D6D3D1" {...inkProps(1.35)} transform="rotate(6 83 24)" />
          {/* Long tubular pig-snout head */}
          <path d="M69 50 C69 37, 87 38, 102 52 C106 56, 104 63, 96 63 C83 62, 69 58, 69 50 Z" fill="#D6D3D1" {...inkProps()} />
          <ellipse cx="101" cy="56" rx="4" ry="5" fill="#FBCFE8" {...inkProps(1.2)} />
          <CheekBlush x1={81} y1={54} r={2.5} />
          <Eyes x1={82} y1={46} startled={startled} radius={2.2} />
        </svg>
      );

    case 'leopard':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Curled cat tail */}
          <path d="M29 72 Q12 68 15 51 Q19 42 25 48 Q21 60 32 66 Z" fill="#D97706" {...inkProps(1.45)} />
          {/* Far legs */}
          <path d="M40 76 L39 101 L45 101 L46 76 Z" fill="#B45309" {...inkProps(1.4)} />
          <path d="M66 76 L66 101 L72 101 L73 76 Z" fill="#B45309" {...inkProps(1.4)} />
          {/* Sturdy cat torso */}
          <path d="M28 67 C27 52, 50 48, 70 53 C80 57, 81 74, 71 79 C55 84, 30 81, 28 67 Z" fill="#F59E0B" {...inkProps()} />
          <ellipse cx="54" cy="75" rx="15" ry="6" fill="#FEF3C7" opacity={0.75} />
          <path d="M34 75 L33 102 L39 102 L41 76 Z" fill="#F59E0B" {...inkProps(1.5)} />
          <path d="M60 76 L60 102 L66 102 L67 76 Z" fill="#F59E0B" {...inkProps(1.5)} />
          {/* Hand-inked rosette spots */}
          <g fill="none" stroke="#451A03" strokeWidth="1.9">
            <circle cx="43" cy="61" r="3" />
            <circle cx="53" cy="58" r="3.2" />
            <circle cx="62" cy="64" r="3" />
            <circle cx="48" cy="70" r="2.6" />
          </g>
          {/* Rounded ears & head */}
          <circle cx="72" cy="30" r="5" fill="#F59E0B" {...inkProps(1.35)} />
          <circle cx="90" cy="30" r="5" fill="#F59E0B" {...inkProps(1.35)} />
          <path d="M67 42 C67 28, 95 28, 95 42 C95 54, 87 57, 81 57 C74 57, 67 52, 67 42 Z" fill="#FBBF24" {...inkProps()} />
          <ellipse cx="83" cy="49" rx="6.5" ry="4.5" fill="#FEF3C7" {...inkProps(1.1)} />
          <path d="M80 47 L86 47 L83 50 Z" fill="#78350F" />
          <CheekBlush x1={74} y1={48} x2={90} y2={48} r={2.5} />
          <Whiskers cx={83} cy={49} side="both" len={8} />
          <Eyes x1={76} y1={40} x2={87} y2={40} startled={startled} radius={2.35} />
        </svg>
      );
  }
}
