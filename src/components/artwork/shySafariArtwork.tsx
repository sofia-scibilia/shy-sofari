import React from 'react';
import { CheekBlush, INK, inkProps } from './handDrawnHelpers';
import { Eyes } from './sharedEyes';

function getPaletteForSlug(slug: string): { primary: string; secondary: string; accent: string } {
  if (/ghost|boo/.test(slug)) return { primary: '#F8FAFC', secondary: '#E2E8F0', accent: '#94A3B8' };
  if (/pumpkin|jack-o-lantern|gourd/.test(slug)) return { primary: '#EA580C', secondary: '#FDBA74', accent: '#15803D' };
  if (/vampire|black-cat|crow|bat|spider/.test(slug)) return { primary: '#312E81', secondary: '#475569', accent: '#DC2626' };
  if (/mummy|scarecrow|gargoyle/.test(slug)) return { primary: '#D6D3D1', secondary: '#A8A29E', accent: '#B45309' };
  if (/unicorn|pegasus|fairy/.test(slug)) return { primary: '#FBCFE8', secondary: '#FDE68A', accent: '#C084FC' };
  if (/mermaid|ogopogo|bakunawa/.test(slug)) return { primary: '#14B8A6', secondary: '#99F6E4', accent: '#F472B6' };
  if (/dragon|phoenix|carbunclo|kitsune|griffin|qilin/.test(slug)) return { primary: '#EA580C', secondary: '#FDE047', accent: '#DC2626' };
  if (/dino|saur|raptor|triceratops|ankylosaurus|struthiomimus|basilemys|anzu|avisaurus|palaeosaniwa/.test(slug)) {
    return { primary: '#4D7C0F', secondary: '#BEF264', accent: '#B45309' };
  }
  if (/shuttle|astronaut|capsule|probe|satellite|telescope|iss/.test(slug)) {
    return { primary: '#F1F5F9', secondary: '#94A3B8', accent: '#2563EB' };
  }
  if (/nebula|galaxy|black-hole|gas-giant|ringed-planet|comet|meteor|moon|asteroid/.test(slug)) {
    return { primary: '#6366F1', secondary: '#C4B5FD', accent: '#FACC15' };
  }
  if (/snow-/.test(slug)) {
    return { primary: '#F8FAFC', secondary: '#BAE6FD', accent: '#EF4444' };
  }
  if (/jaguar|tiger|macaw|toucan|hummingbird|frog|butterfly|chameleon|iguana/.test(slug)) {
    return { primary: '#10B981', secondary: '#FDE047', accent: '#F97316' };
  }
  return { primary: '#84A98C', secondary: '#CAD2C5', accent: '#E07A5F' };
}

export function renderShySafariPreset(presetId: string, startled: boolean): React.ReactNode {
  const clean = presetId.replace(/^ss_/, '').toLowerCase();
  const parts = clean.split('_');
  const biome = parts[0] || '';
  const slug = parts.slice(1).join('_') || clean;
  const pal = getPaletteForSlug(slug);

  // Ghost / Boo / Will-o-the-wisp
  if (/ghost|boo|will-o-the-wisp/.test(slug)) {
    const glow = /will-o-the-wisp/.test(slug) ? '#7DD3FC' : '#F8FAFC';
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path
          d="M32 62 C32 24, 88 24, 88 62 L92 94 Q80 86 70 95 Q60 85 50 95 Q40 86 28 94 Z"
          fill={glow}
          {...inkProps()}
        />
        <CheekBlush x1={44} y1={60} x2={76} y2={60} r={3} />
        <Eyes x1={48} y1={50} x2={72} y2={50} style="round" startled={startled} />
        <ellipse cx="60" cy="63" rx="3.5" ry="4.5" fill={INK} opacity={0.8} />
      </svg>
    );
  }

  // Pumpkin / Jack-o-lantern / Gourdling
  if (/jack-o-lantern|gourd/.test(slug)) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path d="M56 26 Q62 14 70 18 L64 30 Z" fill="#15803D" {...inkProps(1.4)} />
        <ellipse cx="60" cy="64" rx="36" ry="30" fill="#EA580C" {...inkProps()} />
        <ellipse cx="60" cy="64" rx="22" ry="30" fill="#F97316" {...inkProps(1.2)} />
        <ellipse cx="60" cy="64" rx="10" ry="30" fill="#FB923C" opacity={0.65} />
        <path d="M42 54 L49 46 L54 54 Z" fill="#FEF08A" stroke={INK} strokeWidth="1.2" />
        <path d="M66 54 L71 46 L78 54 Z" fill="#FEF08A" stroke={INK} strokeWidth="1.2" />
        <path d="M40 70 Q60 86 80 70 Q68 78 60 74 Q52 78 40 70 Z" fill="#FEF08A" stroke={INK} strokeWidth="1.2" />
      </svg>
    );
  }

  // Space vehicles (shuttle / capsule / probe / satellite / telescope / iss)
  if (/shuttle|capsule|probe|satellite|telescope|iss/.test(slug)) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path d="M18 68 L6 60 L12 72 L4 78 L20 76 Z" fill="#F97316" {...inkProps(1.2)} />
        <path d="M36 44 L24 24 L54 44 Z" fill="#CBD5E1" {...inkProps(1.3)} />
        <path d="M36 76 L24 96 L54 76 Z" fill="#CBD5E1" {...inkProps(1.3)} />
        <path d="M26 48 C46 42, 86 44, 102 60 C86 76, 46 78, 26 72 Z" fill="#F8FAFC" {...inkProps()} />
        <path d="M84 52 C92 55, 97 58, 101 60 C97 62, 92 65, 84 68 Z" fill="#1E293B" />
        <circle cx="58" cy="60" r="8" fill="#38BDF8" {...inkProps(1.3)} />
        <circle cx="60" cy="58" r="3" fill="#E0F2FE" />
      </svg>
    );
  }

  // Space planets / nebula / galaxy / moon / meteor / comet / black-hole
  if (/nebula|galaxy|black-hole|gas-giant|ringed-planet|comet|meteor|moon|asteroid|pulsar/.test(slug)) {
    const bodyColor = /black-hole/.test(slug) ? '#0F172A' : /moon/.test(slug) ? '#E2E8F0' : '#6366F1';
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="60" r="28" fill={bodyColor} {...inkProps()} />
        <ellipse
          cx="60"
          cy="60"
          rx="48"
          ry="13"
          fill="none"
          stroke="#FACC15"
          strokeWidth="5"
          transform="rotate(-18 60 60)"
        />
        <ellipse
          cx="60"
          cy="60"
          rx="48"
          ry="13"
          fill="none"
          stroke={INK}
          strokeWidth="1.2"
          transform="rotate(-18 60 60)"
        />
        <circle cx="48" cy="50" r="4" fill="#FDE047" opacity={0.85} />
        <Eyes x1={52} y1={56} x2={68} y2={56} style="sparkle" startled={startled} />
      </svg>
    );
  }

  // Dinosaurs / Prehistoric reptiles
  if (biome === 'prehistoric' || /saur|raptor|triceratops|anzu|pachycephal|basilemys/.test(slug)) {
    const isFlyer = /quetzalcoatlus|avisaurus/.test(slug);
    if (isFlyer) {
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M52 54 L12 24 L36 62 Z" fill="#D97706" {...inkProps()} />
          <path d="M68 54 L108 24 L84 62 Z" fill="#D97706" {...inkProps()} />
          <ellipse cx="60" cy="64" rx="18" ry="12" fill="#F59E0B" {...inkProps()} />
          <path d="M68 56 L102 52 L74 66 Z" fill="#FBBF24" {...inkProps(1.4)} />
          <path d="M56 54 L44 38 L64 52 Z" fill="#B45309" {...inkProps(1.3)} />
          <Eyes x1={74} y1={56} style="round" startled={startled} />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path d="M32 68 Q12 66 8 54 Q18 62 34 62 Z" fill={pal.primary} {...inkProps(1.4)} />
        <path d="M38 74 L38 96 L48 96 L48 74 Z" fill={pal.primary} {...inkProps(1.4)} />
        <path d="M66 74 L66 96 L76 96 L76 74 Z" fill={pal.primary} {...inkProps(1.4)} />
        <ellipse cx="56" cy="68" rx="28" ry="19" fill={pal.primary} {...inkProps()} />
        <ellipse cx="56" cy="74" rx="18" ry="9" fill={pal.secondary} opacity={0.85} />
        <circle cx="84" cy="44" r="15" fill={pal.primary} {...inkProps()} />
        {/triceratops/.test(slug) && (
          <path d="M72 30 C64 26, 62 46, 74 50 Z" fill={pal.accent} {...inkProps(1.3)} />
        )}
        <Eyes x1={82} y1={42} x2={91} y2={42} style="round" startled={startled} />
      </svg>
    );
  }

  // Snow friends (Winter biome)
  if (/snow-/.test(slug) || biome === 'winter') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <circle cx="60" cy="78" r="24" fill="#F8FAFC" {...inkProps()} />
        <circle cx="60" cy="46" r="17" fill="#FFFFFF" {...inkProps()} />
        <path d="M44 58 Q60 66 76 58 L74 65 Q60 72 46 65 Z" fill="#EF4444" {...inkProps(1.3)} />
        <path d="M46 31 L74 31 L70 16 L50 16 Z" fill="#1E293B" {...inkProps(1.3)} />
        <path d="M60 46 L72 49 L60 52 Z" fill="#F97316" {...inkProps(1.2)} />
        <CheekBlush x1={50} y1={50} x2={70} y2={50} r={2.5} />
        <Eyes x1={54} y1={42} x2={66} y2={42} style="round" startled={startled} />
      </svg>
    );
  }

  // Birds / Bats / Butterflies / Flyers
  if (/bat|crow|owl|robin|macaw|toucan|hummingbird|vulture|guinea-fowl|butterfly|fairy/.test(slug)) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path d="M46 58 C18 32, 12 62, 38 72 Z" fill={pal.accent} {...inkProps(1.3)} />
        <path d="M74 58 C102 32, 108 62, 82 72 Z" fill={pal.accent} {...inkProps(1.3)} />
        <ellipse cx="60" cy="64" rx="22" ry="24" fill={pal.primary} {...inkProps()} />
        <ellipse cx="60" cy="70" rx="13" ry="14" fill={pal.secondary} opacity={0.85} />
        <path d="M56 54 L66 57 L56 61 Z" fill="#F59E0B" {...inkProps(1.2)} />
        <CheekBlush x1={49} y1={54} x2={71} y2={54} r={2.6} />
        <Eyes x1={53} y1={48} x2={67} y2={48} style="round" startled={startled} />
      </svg>
    );
  }

  // Swimmers (Mermaid, Ogopogo, Bakunawa)
  if (/mermaid|ogopogo|bakunawa/.test(slug)) {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
        <path d="M24 66 L8 50 L14 66 L8 82 Z" fill={pal.accent} {...inkProps(1.35)} />
        <ellipse cx="58" cy="64" rx="30" ry="18" fill={pal.primary} {...inkProps()} />
        <circle cx="82" cy="48" r="14" fill={pal.secondary} {...inkProps()} />
        <CheekBlush x1={76} y1={52} r={2.6} />
        <Eyes x1={78} y1={46} x2={87} y2={46} style="sparkle" startled={startled} />
      </svg>
    );
  }

  // Fallback expressive Storybook Critter / Mammal tailored by biome & slug palette
  const hasHorn = /unicorn/.test(slug);
  const hasWings = /griffin|dragon|pegasus/.test(slug);
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
      {hasWings && (
        <g fill={pal.accent} {...inkProps(1.3)}>
          <path d="M44 54 C20 30, 14 58, 38 68 Z" />
          <path d="M76 54 C100 30, 106 58, 82 68 Z" />
        </g>
      )}
      <path d="M28 68 Q12 58 18 44" fill="none" stroke={pal.primary} strokeWidth="6" strokeLinecap="round" />
      <path d="M36 78 L36 98 L45 98 L45 78 Z" fill={pal.secondary} {...inkProps(1.3)} />
      <path d="M72 78 L72 98 L81 98 L81 78 Z" fill={pal.secondary} {...inkProps(1.3)} />
      <ellipse cx="58" cy="68" rx="28" ry="20" fill={pal.primary} {...inkProps()} />
      <ellipse cx="62" cy="74" rx="16" ry="10" fill={pal.secondary} opacity={0.8} />
      <circle cx="80" cy="46" r="16" fill={pal.primary} {...inkProps()} />
      {hasHorn && <path d="M84 32 L92 14 L92 34 Z" fill="#FDE047" {...inkProps(1.2)} />}
      <CheekBlush x1={75} y1={52} r={2.6} />
      <Eyes x1={77} y1={44} x2={87} y2={44} style="round" startled={startled} />
    </svg>
  );
}
