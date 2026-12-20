import React from 'react';
import { INK, inkProps } from './handDrawnHelpers';

export const MOTORSPORT_PRESET_IDS = new Set([
  'gp_go_kart',
  'gp_hot_hatch',
  'gp_coupe_gt',
  'gp_pit_buggy',
  'gp_rally_hatch',
  'gp_roadster_sky',
  'gp_touring_sedan',
  'gp_camera_drone',
  'gp_electric_sprint',
  'gp_vintage_spider',
  'gp_muscle_v8',
  'gp_drift_coupe',
  'gp_safety_car',
  'gp_medical_wagon',
  'gp_rally_legend',
  'gp_stock_car',
  'gp_tv_chopper',
  'gp_formula_junior',
  'gp_gt3_racer',
  'gp_desert_baja',
  'gp_italian_berlinetta',
  'gp_goodyear_blimp',
  'gp_pit_crew_rig',
  'gp_le_mans_proto',
  'gp_formula_apex',
  'gp_dragster',
  'gp_gold_cup_gt',
  'gp_golden_f1',
  'gp_hypercar_v12',
  'gp_checkered_trophy_gt',
]);

const Wheel: React.FC<{
  cx: number;
  cy: number;
  r?: number;
  rimColor?: string;
  hubColor?: string;
  knobby?: boolean;
}> = ({ cx, cy, r = 10, rimColor = '#E2E8F0', hubColor = '#EF4444', knobby = false }) => (
  <g>
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="#1E293B"
      stroke={INK}
      strokeWidth={knobby ? 2.1 : 1.6}
      strokeDasharray={knobby ? '3 2' : undefined}
    />
    <circle cx={cx} cy={cy} r={r * 0.62} fill={rimColor} stroke={INK} strokeWidth={1.1} />
    <line x1={cx - r * 0.45} y1={cy} x2={cx + r * 0.45} y2={cy} stroke="#475569" strokeWidth={1.1} />
    <line x1={cx} y1={cy - r * 0.45} x2={cx} y2={cy + r * 0.45} stroke="#475569" strokeWidth={1.1} />
    <circle cx={cx} cy={cy} r={r * 0.24} fill={hubColor} />
  </g>
);

const StartledAlerts: React.FC<{ x?: number; y?: number }> = ({ x = 94, y = 42 }) => (
  <g stroke="#FBBF24" strokeWidth={2.2} strokeLinecap="round">
    <path d={`M ${x} ${y} L ${x + 6} ${y - 6}`} />
    <path d={`M ${x + 5} ${y + 5} L ${x + 12} ${y + 3}`} />
    <path d={`M ${x - 5} ${y - 3} L ${x - 4} ${y - 10}`} />
  </g>
);

const HelmetDriver: React.FC<{
  cx: number;
  cy: number;
  helmetColor?: string;
  visorColor?: string;
  r?: number;
}> = ({ cx, cy, helmetColor = '#F8FAFC', visorColor = '#0F172A', r = 6.5 }) => (
  <g>
    <circle cx={cx} cy={cy} r={r} fill={helmetColor} {...inkProps(1.35)} />
    <path
      d={`M ${cx - r * 0.1} ${cy - r * 0.35} Q ${cx + r * 0.85} ${cy - r * 0.35} ${cx + r * 0.92} ${cy + r * 0.15} L ${cx + r * 0.1} ${cy + r * 0.25} Z`}
      fill={visorColor}
    />
    <path
      d={`M ${cx - r * 0.45} ${cy - r * 0.55} Q ${cx} ${cy - r * 0.8} ${cx + r * 0.35} ${cy - r * 0.5}`}
      fill="none"
      stroke="#FFFFFF"
      strokeWidth={1.2}
      opacity={0.7}
      strokeLinecap="round"
    />
  </g>
);

export function renderMotorsportPreset(presetId: string, startled: boolean): React.ReactNode {
  switch (presetId) {
    // 1. Cadet Go-Kart
    case 'gp_go_kart':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M22 72 L30 56 L40 56 L42 74 Z" fill="#1E293B" {...inkProps(1.3)} />
          <HelmetDriver cx={52} cy={53} helmetColor="#EF4444" visorColor="#1E293B" r={7.5} />
          <path d="M56 66 L64 56" stroke="#334155" strokeWidth={2.5} strokeLinecap="round" />
          <path
            d="M20 75 L34 68 L62 68 L84 64 L98 70 L98 80 L20 80 Z"
            fill="#DC2626"
            {...inkProps()}
          />
          <path d="M68 66 L85 64 L88 73 L66 73 Z" fill="#F8FAFC" {...inkProps(1.2)} />
          <text x="72" y="72" fontSize="8" fontWeight="bold" fill="#0F172A">07</text>
          <Wheel cx={32} cy={82} r={9.5} rimColor="#F8FAFC" hubColor="#DC2626" />
          <Wheel cx={86} cy={83} r={8.5} rimColor="#F8FAFC" hubColor="#DC2626" />
          {startled && <StartledAlerts x={98} y={58} />}
        </svg>
      );

    // 2. Turbo Hot Hatch
    case 'gp_hot_hatch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M20 50 L14 45 L26 45 Z" fill="#0F172A" {...inkProps(1.2)} />
          <path
            d="M18 76 L18 62 L24 47 Q44 43 66 47 L84 60 L102 64 L104 77 Z"
            fill="#2563EB"
            {...inkProps()}
          />
          <path d="M28 59 L34 50 L62 50 L76 59 Z" fill="#BAE6FD" {...inkProps(1.2)} />
          <path d="M18 70 L103 70" stroke="#A3E635" strokeWidth={3} />
          <ellipse cx="101" cy="68" rx={3.5} ry={2.5} fill={startled ? '#FEF08A' : '#FDE047'} />
          <rect x="17" y="64" width="3" height="5" rx={1} fill="#EF4444" />
          <Wheel cx={34} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#84CC16" />
          <Wheel cx={85} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#84CC16" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 3. Ruby Sport Coupé
    case 'gp_coupe_gt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M14 63 L20 55 L26 63 Z" fill="#991B1B" {...inkProps(1.2)} />
          <path
            d="M14 76 L16 64 Q36 52 54 50 Q72 50 88 61 L106 66 L105 78 Z"
            fill="#E11D48"
            {...inkProps()}
          />
          <path d="M40 60 Q54 52 70 53 L80 61 Z" fill="#E0F2FE" {...inkProps(1.2)} />
          <path d="M20 71 L103 71" stroke="#FFFFFF" strokeWidth={2.8} />
          <ellipse cx="102" cy="68" rx={4} ry={2.4} fill={startled ? '#FFFFFF' : '#FEF08A'} />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#F1F5F9" hubColor="#E11D48" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#F1F5F9" hubColor="#E11D48" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 4. Pit-Lane Utility Cart
    case 'gp_pit_buggy':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Spare tire & tool chest on rear */}
          <rect x="20" y="54" width="22" height="14" rx={2} fill="#DC2626" {...inkProps(1.3)} />
          <circle cx="24" cy="52" r={6} fill="#1E293B" {...inkProps(1.2)} />
          <path d="M46 62 L46 44 L76 44 L80 62" fill="none" stroke="#334155" strokeWidth={2.5} />
          <path d="M44 44 L78 44" stroke="#FACC15" strokeWidth={4} strokeLinecap="round" />
          <path
            d="M18 78 L18 64 L88 62 L100 68 L100 79 Z"
            fill="#F8FAFC"
            {...inkProps()}
          />
          {/* Checkered stripe */}
          <rect x="30" y="69" width="8" height="4" fill="#0F172A" />
          <rect x="46" y="69" width="8" height="4" fill="#0F172A" />
          <rect x="62" y="69" width="8" height="4" fill="#0F172A" />
          <rect x="78" y="69" width="8" height="4" fill="#0F172A" />
          <Wheel cx={32} cy={80} r={9.5} rimColor="#CBD5E1" hubColor="#F59E0B" />
          <Wheel cx={86} cy={80} r={9.5} rimColor="#CBD5E1" hubColor="#F59E0B" />
          {startled && <StartledAlerts x={98} y={52} />}
        </svg>
      );

    // 5. Gravel Rally Hatchback
    case 'gp_rally_hatch':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Rear wing + quad rally pods */}
          <path d="M16 48 L24 44 L28 52 L16 52 Z" fill="#EA580C" {...inkProps(1.25)} />
          <path
            d="M16 76 L18 59 L26 47 Q46 44 66 47 L82 60 L102 64 L103 77 Z"
            fill="#F8FAFC"
            {...inkProps()}
          />
          <path d="M18 64 L54 64 L78 76 L18 76 Z" fill="#EA580C" opacity={0.9} />
          <path d="M29 59 L35 50 L62 50 L74 59 Z" fill="#93C5FD" {...inkProps(1.2)} />
          {/* Mudflaps */}
          <rect x="18" y="76" width="5" height="6" fill="#DC2626" {...inkProps(1)} />
          {/* Rally light pod */}
          <circle cx="98" cy="61" r={3} fill="#FEF08A" stroke={INK} strokeWidth={1.1} />
          <circle cx="102" cy="65" r={3} fill="#FEF08A" stroke={INK} strokeWidth={1.1} />
          <Wheel cx={34} cy={79} r={10.5} rimColor="#FACC15" hubColor="#0F172A" knobby />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#FACC15" hubColor="#0F172A" knobby />
          {startled && <StartledAlerts x={102} y={48} />}
        </svg>
      );

    // 6. Skyline Roadster
    case 'gp_roadster_sky':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <HelmetDriver cx={53} cy={56} helmetColor="#FFFFFF" visorColor="#0284C7" r={6} />
          <path d="M62 62 L72 52" stroke="#E0F2FE" strokeWidth={3} strokeLinecap="round" />
          <path
            d="M14 75 L16 64 L40 62 L62 62 L84 61 L106 66 L104 77 Z"
            fill="#0EA5E9"
            {...inkProps()}
          />
          <path d="M40 62 Q52 66 64 62" fill="#334155" />
          <path d="M20 71 L100 71" stroke="#BAE6FD" strokeWidth={2.2} />
          <ellipse cx="102" cy="69" rx={3.5} ry={2.2} fill="#FEF08A" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#0284C7" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#0284C7" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 7. Touring Car #12
    case 'gp_touring_sedan':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M12 52 L24 52 L22 62 L16 62 Z" fill="#0F172A" {...inkProps(1.2)} />
          <path
            d="M14 77 L15 62 L32 60 L44 48 L72 48 L88 61 L106 66 L105 78 Z"
            fill="#10B981"
            {...inkProps()}
          />
          <path d="M38 60 L46 51 L69 51 L80 60 Z" fill="#DBEAFE" {...inkProps(1.2)} />
          <rect x="49" y="63" width="18" height="11" rx={2} fill="#FFFFFF" {...inkProps(1.1)} />
          <text x="51.5" y="71.5" fontSize="8.5" fontWeight="bold" fill="#0F172A">12</text>
          <ellipse cx="102" cy="69" rx={3.8} ry={2.3} fill="#FEF08A" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#10B981" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#10B981" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 8. Trackside Telemetry Drone (Flyer)
    case 'gp_camera_drone':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Rotor arms */}
          <path d="M26 52 L94 52" stroke="#475569" strokeWidth={4} strokeLinecap="round" />
          <path d="M24 44 L44 44 M76 44 L96 44" stroke="#38BDF8" strokeWidth={3} strokeLinecap="round" />
          <rect x="31" y="45" width="6" height="7" fill="#1E293B" {...inkProps(1.1)} />
          <rect x="83" y="45" width="6" height="7" fill="#1E293B" {...inkProps(1.1)} />
          {/* Landing skids */}
          <path d="M44 64 L40 76 M76 64 L80 76 M36 76 L84 76" stroke="#334155" strokeWidth={2.4} strokeLinecap="round" />
          {/* Body & gimbal camera */}
          <ellipse cx="60" cy="54" rx="20" ry="9" fill="#F8FAFC" {...inkProps()} />
          <circle cx="60" cy="66" r={6.5} fill="#1E293B" {...inkProps(1.2)} />
          <circle cx="62" cy="66" r={3} fill={startled ? '#EF4444' : '#38BDF8'} />
          {startled && <StartledAlerts x={88} y={36} />}
        </svg>
      );

    // 9. Volt City Racer
    case 'gp_electric_sprint':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path
            d="M14 76 L17 61 L38 51 L68 50 L90 61 L107 68 L105 78 Z"
            fill="#F8FAFC"
            {...inkProps()}
          />
          <path d="M36 60 L44 53 L67 53 L82 61 Z" fill="#0F172A" {...inkProps(1.2)} />
          <path d="M22 69 L88 69 L98 73 L20 73 Z" fill="#14B8A6" />
          {/* Lightning accent */}
          <path d="M58 63 L53 69 L58 69 L54 75 L63 67 L58 67 Z" fill="#FACC15" />
          <path d="M98 66 L106 69" stroke="#2DD4BF" strokeWidth={3} strokeLinecap="round" />
          <Wheel cx={33} cy={79} r={10.5} rimColor="#2DD4BF" hubColor="#0F172A" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#2DD4BF" hubColor="#0F172A" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 10. Classic British Roadster
    case 'gp_vintage_spider':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <HelmetDriver cx={49} cy={55} helmetColor="#FEF3C7" visorColor="#78350F" r={6} />
          <path d="M58 60 L66 52" stroke="#CBD5E1" strokeWidth={2.5} strokeLinecap="round" />
          <path
            d="M15 73 Q16 61 36 61 L64 61 Q86 58 103 65 L103 75 Z"
            fill="#15803D"
            {...inkProps()}
          />
          <circle cx="76" cy="68" r={7} fill="#FFFFFF" {...inkProps(1.1)} />
          <text x="73.5" y="71" fontSize="8.5" fontWeight="bold" fill="#0F172A">5</text>
          <path d="M98 65 L104 68 L98 72 Z" fill="#FACC15" />
          <Wheel cx={32} cy={78} r={10} rimColor="#E2E8F0" hubColor="#B45309" />
          <Wheel cx={86} cy={78} r={10} rimColor="#E2E8F0" hubColor="#B45309" />
          {startled && <StartledAlerts x={100} y={52} />}
        </svg>
      );

    // 11. Cobalt V8 Muscle
    case 'gp_muscle_v8':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Chrome supercharger scoop */}
          <rect x="74" y="54" width="12" height="6" rx={1.5} fill="#CBD5E1" {...inkProps(1.2)} />
          <path
            d="M12 76 L13 61 L32 59 L44 49 L68 49 L80 60 L107 62 L106 77 Z"
            fill="#1D4ED8"
            {...inkProps()}
          />
          <path d="M38 59 L46 51 L66 51 L75 59 Z" fill="#BAE6FD" {...inkProps(1.2)} />
          <path d="M16 69 L104 69" stroke="#FFFFFF" strokeWidth={3.2} />
          <ellipse cx="104" cy="67" rx={3} ry={2.8} fill="#FEF08A" />
          <Wheel cx={31} cy={79} r={11} rimColor="#E2E8F0" hubColor="#1D4ED8" />
          <Wheel cx={87} cy={79} r={10} rimColor="#E2E8F0" hubColor="#1D4ED8" />
          {startled && <StartledAlerts x={104} y={52} />}
        </svg>
      );

    // 12. Sunset Drift Coupé
    case 'gp_drift_coupe':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Drift ducktail spoiler */}
          <path d="M12 52 L22 57 L20 63 L12 60 Z" fill="#0F172A" {...inkProps(1.2)} />
          <path
            d="M14 76 L16 62 L34 59 L46 49 L70 49 L86 60 L107 66 L105 78 Z"
            fill="#F97316"
            {...inkProps()}
          />
          <path d="M40 59 L48 51 L67 51 L79 59 Z" fill="#1E293B" {...inkProps(1.2)} />
          <path d="M22 72 L52 64 L78 73 Z" fill="#0F172A" opacity={0.85} />
          <ellipse cx="102" cy="69" rx={4} ry={2.2} fill="#FEF08A" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#FACC15" hubColor="#F97316" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#FACC15" hubColor="#F97316" />
          {startled && <StartledAlerts x={102} y={54} />}
        </svg>
      );

    // 13. Track Safety Car
    case 'gp_safety_car':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Roof amber/green LED lightbar */}
          <rect x="49" y="44" width="16" height="5" rx={2} fill="#F59E0B" {...inkProps(1.2)} />
          <rect x="54" y="44" width="6" height="5" fill="#10B981" />
          <path
            d="M14 76 L16 62 L34 59 L46 49 L71 49 L86 60 L106 66 L105 78 Z"
            fill="#E2E8F0"
            {...inkProps()}
          />
          <path d="M40 59 L48 51 L68 51 L80 59 Z" fill="#334155" {...inkProps(1.2)} />
          <path d="M20 69 L98 69" stroke="#F59E0B" strokeWidth={3} />
          <ellipse cx="102" cy="69" rx={3.8} ry={2.2} fill="#FEF08A" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#F59E0B" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#F59E0B" />
          {startled && <StartledAlerts x={102} y={52} />}
        </svg>
      );

    // 14. Fast Medical Wagon
    case 'gp_medical_wagon':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <rect x="48" y="42" width="16" height="5" rx={2} fill="#38BDF8" {...inkProps(1.2)} />
          <path
            d="M14 76 L16 56 L22 47 L68 47 L85 60 L105 65 L104 77 Z"
            fill="#FFFFFF"
            {...inkProps()}
          />
          <path d="M24 58 L28 50 L65 50 L77 58 Z" fill="#BAE6FD" {...inkProps(1.2)} />
          <path d="M16 68 L103 68" stroke="#EF4444" strokeWidth={3.5} />
          {/* Medical cross */}
          <rect x="46" y="61" width="12" height="4" fill="#EF4444" />
          <rect x="50" y="57" width="4" height="12" fill="#EF4444" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#EF4444" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#EF4444" />
          {startled && <StartledAlerts x={102} y={52} />}
        </svg>
      );

    // 15. Blue-Gold Rally Legend #55
    case 'gp_rally_legend':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path d="M13 46 L23 46 L25 58 L15 58 Z" fill="#1E40AF" {...inkProps(1.2)} />
          <path
            d="M14 76 L16 61 L34 59 L45 48 L70 48 L86 60 L105 65 L104 77 Z"
            fill="#1D4ED8"
            {...inkProps()}
          />
          <path d="M39 59 L47 50 L67 50 L79 59 Z" fill="#93C5FD" {...inkProps(1.2)} />
          {/* Gold rally swooshes */}
          <path d="M30 71 Q52 63 72 71" fill="none" stroke="#FACC15" strokeWidth={3.2} strokeLinecap="round" />
          <text x="50" y="72" fontSize="8" fontWeight="bold" fill="#FACC15">55</text>
          <Wheel cx={32} cy={79} r={10.5} rimColor="#FACC15" hubColor="#1D4ED8" knobby />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#FACC15" hubColor="#1D4ED8" knobby />
          {startled && <StartledAlerts x={102} y={52} />}
        </svg>
      );

    // 16. Oval Stock Racer #24
    case 'gp_stock_car':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path
            d="M13 77 L14 61 L33 59 L46 49 L71 49 L88 60 L107 65 L106 78 Z"
            fill="#FACC15"
            {...inkProps()}
          />
          <path d="M14 70 L106 70 L105 78 L13 77 Z" fill="#1E3A8A" />
          <path d="M39 59 L47 51 L68 51 L80 59 Z" fill="#334155" {...inkProps(1.2)} />
          {/* Window net */}
          <path d="M48 52 L48 59 M53 52 L53 59 M58 52 L58 59" stroke="#94A3B8" strokeWidth={1} />
          <text x="50" y="72" fontSize="10.5" fontWeight="bold" fill="#FACC15">24</text>
          <Wheel cx={31} cy={79} r={10.5} rimColor="#FACC15" hubColor="#1E3A8A" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#FACC15" hubColor="#1E3A8A" />
          {startled && <StartledAlerts x={103} y={54} />}
        </svg>
      );

    // 17. Broadcast Heli-Cam (Flyer)
    case 'gp_tv_chopper':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Main rotor */}
          <path d="M18 36 L102 36" stroke="#1E293B" strokeWidth={3.2} strokeLinecap="round" />
          <rect x="57" y="36" width="6" height="8" fill="#475569" />
          {/* Tail boom & tail rotor */}
          <path d="M40 55 L14 50 L12 42 L20 42 L22 52" fill="#EF4444" {...inkProps(1.3)} />
          <circle cx="15" cy="46" r={6} fill="none" stroke="#1E293B" strokeWidth={1.6} />
          {/* Landing skids */}
          <path d="M48 68 L44 77 M74 68 L78 77 M38 77 L88 77" stroke="#334155" strokeWidth={2.5} strokeLinecap="round" />
          {/* Cabin */}
          <ellipse cx="62" cy="56" rx="24" ry="13" fill="#EF4444" {...inkProps()} />
          <path d="M58 45 Q84 45 84 58 L58 58 Z" fill="#BAE6FD" {...inkProps(1.2)} />
          <path d="M44 60 L78 60" stroke="#FFFFFF" strokeWidth={2.5} />
          {/* Nose gyro-cam */}
          <circle cx="86" cy="64" r={4.5} fill="#0F172A" {...inkProps(1.1)} />
          <circle cx="87.5" cy="64" r={1.8} fill="#38BDF8" />
          {startled && <StartledAlerts x={92} y={40} />}
        </svg>
      );

    // 18. Formula 3 Junior #18
    case 'gp_formula_junior':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Rear wing */}
          <rect x="14" y="48" width="12" height="12" rx={1.5} fill="#0D9488" {...inkProps(1.2)} />
          <path d="M22 60 L22 72" stroke="#1E293B" strokeWidth={3} />
          <HelmetDriver cx={53} cy={58} helmetColor="#FACC15" visorColor="#0F172A" r={6} />
          {/* Open-wheel slim fuselage */}
          <path
            d="M22 74 L30 62 L58 62 L106 72 L106 77 L22 77 Z"
            fill="#14B8A6"
            {...inkProps()}
          />
          <path d="M98 71 L110 75 L100 77 Z" fill="#F8FAFC" {...inkProps(1.1)} />
          <text x="64" y="73" fontSize="8" fontWeight="bold" fill="#FFFFFF">18</text>
          <Wheel cx={28} cy={78} r={10.5} rimColor="#F8FAFC" hubColor="#0D9488" />
          <Wheel cx={86} cy={79} r={9.5} rimColor="#F8FAFC" hubColor="#0D9488" />
          {startled && <StartledAlerts x={104} y={56} />}
        </svg>
      );

    // 19. GT3 Carbon Racer
    case 'gp_gt3_racer':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Swan-neck GT wing */}
          <path d="M12 46 L26 48 L24 52 L12 50 Z" fill="#FACC15" {...inkProps(1.2)} />
          <path d="M20 50 L23 61" stroke="#0F172A" strokeWidth={2.4} />
          <path
            d="M14 76 L17 62 L38 51 Q56 48 74 52 L92 61 L108 68 L106 78 Z"
            fill="#334155"
            {...inkProps()}
          />
          <path d="M40 59 L48 52 L69 52 L82 60 Z" fill="#0F172A" {...inkProps(1.2)} />
          <path d="M20 71 L105 73" stroke="#EAB308" strokeWidth={2.8} />
          <path d="M100 74 L109 76 L100 78 Z" fill="#EAB308" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#94A3B8" hubColor="#EAB308" />
          <Wheel cx={87} cy={79} r={10.5} rimColor="#94A3B8" hubColor="#EAB308" />
          {startled && <StartledAlerts x={104} y={54} />}
        </svg>
      );

    // 20. Baja Trophy Truck
    case 'gp_desert_baja':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Roof lightbar & spare wheel in bed */}
          <circle cx="24" cy="57" r={7.5} fill="#1E293B" {...inkProps(1.2)} />
          <rect x="58" y="42" width="12" height="4" rx={1.5} fill="#FEF08A" {...inkProps(1.1)} />
          <path
            d="M16 70 L18 58 L46 58 L52 46 L76 46 L86 58 L105 61 L104 73 Z"
            fill="#D97706"
            {...inkProps()}
          />
          <path d="M53 57 L57 49 L74 49 L81 57 Z" fill="#BAE6FD" {...inkProps(1.2)} />
          <path d="M20 65 L100 65" stroke="#FEF3C7" strokeWidth={2.5} />
          <Wheel cx={31} cy={78} r={12.5} rimColor="#FDE68A" hubColor="#B45309" knobby />
          <Wheel cx={87} cy={78} r={12.5} rimColor="#FDE68A" hubColor="#B45309" knobby />
          {startled && <StartledAlerts x={102} y={48} />}
        </svg>
      );

    // 21. Rosso Berlinetta (Italian Exotic)
    case 'gp_italian_berlinetta':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path
            d="M12 76 L16 62 L38 52 Q56 48 74 52 L92 61 L109 68 L107 78 Z"
            fill="#DC2626"
            {...inkProps()}
          />
          <path d="M40 60 L48 52 L70 52 L83 60 Z" fill="#1E293B" {...inkProps(1.2)} />
          {/* Side air intake scoop */}
          <path d="M44 65 L58 63 L55 72 L44 72 Z" fill="#7F1D1D" />
          {/* Tricolore accent */}
          <rect x="22" y="65" width="4" height="3" fill="#16A34A" />
          <rect x="26" y="65" width="4" height="3" fill="#FFFFFF" />
          <rect x="30" y="65" width="4" height="3" fill="#DC2626" />
          <ellipse cx="103" cy="69" rx={4.2} ry={2} fill="#FEF08A" />
          <Wheel cx={31} cy={79} r={10.5} rimColor="#FACC15" hubColor="#DC2626" />
          <Wheel cx={87} cy={79} r={10.5} rimColor="#FACC15" hubColor="#DC2626" />
          {startled && <StartledAlerts x={104} y={54} />}
        </svg>
      );

    // 22. Grand Prix Sky Blimp (Flyer)
    case 'gp_goodyear_blimp':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tail fins */}
          <path d="M16 56 L10 42 L28 48 Z" fill="#1D4ED8" {...inkProps(1.3)} />
          <path d="M16 56 L10 70 L28 64 Z" fill="#1D4ED8" {...inkProps(1.3)} />
          {/* Gondola */}
          <rect x="46" y="72" width="28" height="8" rx={3} fill="#F8FAFC" {...inkProps(1.25)} />
          <rect x="52" y="74" width="16" height="3.5" rx={1} fill="#38BDF8" />
          {/* Airship hull */}
          <ellipse cx="60" cy="56" rx="44" ry="20" fill="#E2E8F0" {...inkProps()} />
          <path d="M22 56 Q60 62 98 56" fill="none" stroke="#1D4ED8" strokeWidth={5} />
          <text x="45" y="59" fontSize="8" fontWeight="bold" fill="#FACC15">GRAND PRIX</text>
          {startled && <StartledAlerts x={104} y={40} />}
        </svg>
      );

    // 23. Pit-Stop Transporter
    case 'gp_pit_crew_rig':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <path
            d="M12 77 L12 46 L84 46 L94 54 L106 62 L106 77 Z"
            fill="#1E293B"
            {...inkProps()}
          />
          <path d="M82 50 L92 55 L100 62 L82 62 Z" fill="#93C5FD" {...inkProps(1.2)} />
          <path d="M12 60 L82 60" stroke="#EF4444" strokeWidth={4} />
          <path d="M12 65 L82 65" stroke="#F8FAFC" strokeWidth={2.5} />
          <text x="24" y="56" fontSize="8" fontWeight="bold" fill="#F8FAFC">PIT CREW</text>
          <Wheel cx={28} cy={79} r={10} rimColor="#E2E8F0" hubColor="#EF4444" />
          <Wheel cx={50} cy={79} r={10} rimColor="#E2E8F0" hubColor="#EF4444" />
          <Wheel cx={90} cy={79} r={10} rimColor="#E2E8F0" hubColor="#EF4444" />
          {startled && <StartledAlerts x={104} y={50} />}
        </svg>
      );

    // 24. 24H Endurance Prototype
    case 'gp_le_mans_proto':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Dorsal shark-fin & rear wing */}
          <path d="M12 48 L24 48 L26 60 L14 60 Z" fill="#1E3A8A" {...inkProps(1.2)} />
          <path d="M24 58 L46 50 L50 60 Z" fill="#DC2626" {...inkProps(1.2)} />
          <path
            d="M14 76 L18 62 L44 57 Q60 50 74 58 L106 67 L107 78 Z"
            fill="#F8FAFC"
            {...inkProps()}
          />
          <path d="M50 59 Q60 52 72 59 Z" fill="#0F172A" />
          <path d="M24 70 L98 70" stroke="#1E3A8A" strokeWidth={3.5} />
          <path d="M98 67 L105 69 L98 72 Z" fill="#38BDF8" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#DC2626" />
          <Wheel cx={88} cy={79} r={10.5} rimColor="#E2E8F0" hubColor="#DC2626" />
          {startled && <StartledAlerts x={104} y={54} />}
        </svg>
      );

    // 25. Formula Apex Single-Seater #1
    case 'gp_formula_apex':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Tall rear aero wing */}
          <rect x="11" y="45" width="14" height="14" rx={2} fill="#991B1B" {...inkProps(1.2)} />
          <HelmetDriver cx={54} cy={59} helmetColor="#FFFFFF" visorColor="#F59E0B" r={5.5} />
          {/* Cockpit halo */}
          <path d="M46 63 Q56 51 67 64" fill="none" stroke="#1E293B" strokeWidth={2.6} />
          {/* Sleek Formula chassis */}
          <path
            d="M22 75 L28 63 L66 63 L110 73 L108 78 L22 78 Z"
            fill="#DC2626"
            {...inkProps()}
          />
          <path d="M36 69 L72 69" stroke="#F8FAFC" strokeWidth={2.2} />
          <path d="M100 72 L113 76 L100 78 Z" fill="#1E293B" {...inkProps(1.1)} />
          <Wheel cx={27} cy={78} r={11.5} rimColor="#F8FAFC" hubColor="#DC2626" />
          <Wheel cx={89} cy={79} r={10} rimColor="#F8FAFC" hubColor="#DC2626" />
          {startled && <StartledAlerts x={106} y={54} />}
        </svg>
      );

    // 26. Top-Fuel Dragster
    case 'gp_dragster':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Wheelie bar & parachute pack */}
          <path d="M8 82 L22 76" stroke="#94A3B8" strokeWidth={2.2} strokeLinecap="round" />
          <circle cx="7" cy="83" r={3} fill="#1E293B" />
          <rect x="12" y="46" width="12" height="10" rx={1.5} fill="#F97316" {...inkProps(1.2)} />
          <HelmetDriver cx={42} cy={62} helmetColor="#E2E8F0" visorColor="#0F172A" r={5.5} />
          {/* Long streamlined dragster needle body */}
          <path
            d="M24 76 L34 65 L52 65 L112 75 L112 79 L24 79 Z"
            fill="#7C3AED"
            {...inkProps()}
          />
          {/* Flame accent */}
          <path d="M52 70 L70 71 L58 75 Z" fill="#FACC15" />
          <Wheel cx={29} cy={75} r={14} rimColor="#E2E8F0" hubColor="#F97316" />
          <Wheel cx={100} cy={82} r={6.5} rimColor="#E2E8F0" hubColor="#7C3AED" />
          {startled && <StartledAlerts x={108} y={56} />}
        </svg>
      );

    // 27. Heritage Gullwing GT
    case 'gp_gold_cup_gt':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Raised gullwing accent */}
          <path d="M44 48 L56 34 L72 42 L68 50 Z" fill="#E2E8F0" {...inkProps(1.3)} />
          <path
            d="M14 75 Q17 61 38 56 Q56 49 74 54 Q92 59 106 67 L104 77 Z"
            fill="#CBD5E1"
            {...inkProps()}
          />
          <path d="M40 59 Q56 51 74 57 Z" fill="#334155" />
          <path d="M26 69 L94 69" stroke="#DC2626" strokeWidth={2.2} />
          <ellipse cx="101" cy="68" rx={3.5} ry={2.8} fill="#FEF08A" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#94A3B8" />
          <Wheel cx={86} cy={79} r={10.5} rimColor="#F8FAFC" hubColor="#94A3B8" />
          {startled && <StartledAlerts x={102} y={52} />}
        </svg>
      );

    // 28. Championship Gold F1 (Legendary)
    case 'gp_golden_f1':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="gp-gold-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect x="11" y="44" width="14" height="14" rx={2} fill="#1E293B" {...inkProps(1.2)} />
          <HelmetDriver cx={54} cy={59} helmetColor="#FACC15" visorColor="#0F172A" r={5.5} />
          <path d="M46 63 Q56 51 67 64" fill="none" stroke="#F59E0B" strokeWidth={2.8} />
          <path
            d="M22 75 L28 63 L66 63 L111 73 L109 78 L22 78 Z"
            fill="url(#gp-gold-grad)"
            {...inkProps()}
          />
          <path d="M36 69 L72 69" stroke="#0F172A" strokeWidth={2.4} />
          <path d="M100 72 L114 76 L100 78 Z" fill="#0F172A" {...inkProps(1.1)} />
          <text x="72" y="75" fontSize="7.5" fontWeight="bold" fill="#0F172A">01</text>
          <Wheel cx={27} cy={78} r={11.5} rimColor="#FACC15" hubColor="#0F172A" />
          <Wheel cx={89} cy={79} r={10} rimColor="#FACC15" hubColor="#0F172A" />
          {startled && <StartledAlerts x={106} y={54} />}
        </svg>
      );

    // 29. Obsidian V12 Hypercar (Legendary)
    case 'gp_hypercar_v12':
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Active split rear aero */}
          <path d="M10 47 L26 51 L24 55 L10 52 Z" fill="#06B6D4" {...inkProps(1.2)} />
          <path
            d="M14 76 L18 61 L40 50 Q58 47 76 52 L94 61 L110 69 L108 78 Z"
            fill="#0F172A"
            {...inkProps()}
          />
          <path d="M42 59 L50 51 L72 51 L86 60 Z" fill="#38BDF8" opacity={0.85} {...inkProps(1.2)} />
          <path d="M22 71 L96 71" stroke="#22D3EE" strokeWidth={2.8} />
          <path d="M98 67 L107 70 L98 72 Z" fill="#22D3EE" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#22D3EE" hubColor="#0F172A" />
          <Wheel cx={88} cy={79} r={10.5} rimColor="#22D3EE" hubColor="#0F172A" />
          {startled && <StartledAlerts x={106} y={54} />}
        </svg>
      );

    // 30. Grand Slam Victory Prototype (Legendary)
    case 'gp_checkered_trophy_gt':
    default:
      return (
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          {/* Checkered victory flag behind rear wing */}
          <path d="M18 46 L18 30 L34 32 L32 42 L18 40" fill="#F8FAFC" {...inkProps(1.2)} />
          <rect x="20" y="32" width="4" height="4" fill="#0F172A" />
          <rect x="28" y="32" width="4" height="4" fill="#0F172A" />
          <rect x="24" y="36" width="4" height="4" fill="#0F172A" />
          <path d="M12 50 L24 50 L24 60 L14 60 Z" fill="#10B981" {...inkProps(1.2)} />
          <path
            d="M14 76 L17 61 L40 51 Q58 47 76 52 L94 61 L109 68 L107 78 Z"
            fill="#F8FAFC"
            {...inkProps()}
          />
          <path d="M42 59 L50 51 L72 51 L86 60 Z" fill="#065F46" {...inkProps(1.2)} />
          <path d="M22 69 L98 69" stroke="#FACC15" strokeWidth={3.2} />
          <path d="M22 73 L92 73" stroke="#10B981" strokeWidth={2.2} />
          <ellipse cx="104" cy="69" rx={4} ry={2.2} fill="#FDE047" />
          <Wheel cx={32} cy={79} r={10.5} rimColor="#FACC15" hubColor="#10B981" />
          <Wheel cx={87} cy={79} r={10.5} rimColor="#FACC15" hubColor="#10B981" />
          {startled && <StartledAlerts x={106} y={54} />}
        </svg>
      );
  }
}
