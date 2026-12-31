import type { ClassRoster } from '../types/safari';

export const HELP_QUEUE_STORAGE_KEY = 'safari_help_queue_v1';

export const DEFAULT_HELP_REASONS: readonly string[] = [
  'I need help',
  "I don't understand",
  'Can you check my work?',
  'I need the toilet',
  'I feel unwell',
  'Something else',
];

export interface HelpQueueTicket {
  id: string;
  number: number;
  studentName: string;
  classId: string;
  reason: string;
  createdAt: number;
}

export interface HelpQueuePanelLayout {
  x: number;
  y: number;
  width: number;
  height: number;
  isMinimized: boolean;
}

interface LegacyHelpQueueClass {
  id: string;
  name: string;
  students: string[];
  updatedAt?: number;
}

export interface HelpQueueState {
  /** Student first names keyed directly by the game's ClassRoster.id */
  studentsByClassId: Record<string, string[]>;
  /** Teacher-editable list of queue reasons shown in the Children panel */
  reasons: string[];
  /** Ordered waiting queue across classes (views filter by active game classId) */
  queue: HelpQueueTicket[];
  /** Currently called ticket per game classId */
  calledByClassId: Record<string, HelpQueueTicket | null>;
  /** Next monotonic ticket number per game classId */
  nextNumberByClassId: Record<string, number>;
  /** Separate floating panel layout for Teacher controls */
  teacherLayout: HelpQueuePanelLayout;
  /** Separate floating panel layout for Children kiosk */
  childrenLayout: HelpQueuePanelLayout;
  /** Legacy unmigrated rosters preserved safely until matched against game classes */
  legacyClasses?: LegacyHelpQueueClass[];
}

export const DEFAULT_TEACHER_LAYOUT: HelpQueuePanelLayout = {
  x: 24,
  y: 96,
  width: 400,
  height: 510,
  isMinimized: false,
};

export const DEFAULT_CHILDREN_LAYOUT: HelpQueuePanelLayout = {
  x: 444,
  y: 96,
  width: 400,
  height: 510,
  isMinimized: false,
};

export function createDefaultHelpQueueState(): HelpQueueState {
  return {
    studentsByClassId: {},
    reasons: [...DEFAULT_HELP_REASONS],
    queue: [],
    calledByClassId: {},
    nextNumberByClassId: {},
    teacherLayout: { ...DEFAULT_TEACHER_LAYOUT },
    childrenLayout: { ...DEFAULT_CHILDREN_LAYOUT },
  };
}

export function parseStudentNames(rawText: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const line of rawText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(trimmed);
  }
  return result;
}

export function clampPanelLayout(
  layout: HelpQueuePanelLayout,
  viewportW: number,
  viewportH: number
): HelpQueuePanelLayout {
  const margin = 12;
  const maxAllowedW = Math.max(280, viewportW - margin * 2);
  const maxAllowedH = Math.max(240, viewportH - margin * 2);
  const minW = Math.min(300, maxAllowedW);
  const minH = Math.min(280, maxAllowedH);

  const width = Math.max(minW, Math.min(Math.min(780, maxAllowedW), Math.round(layout.width)));
  const height = Math.max(minH, Math.min(Math.min(740, maxAllowedH), Math.round(layout.height)));
  const effectiveW = layout.isMinimized ? 210 : width;
  const effectiveH = layout.isMinimized ? 54 : height;

  const maxX = Math.max(margin, viewportW - effectiveW - margin);
  const maxY = Math.max(margin, viewportH - effectiveH - margin);
  const x = Math.max(margin, Math.min(maxX, Math.round(layout.x)));
  const y = Math.max(margin, Math.min(maxY, Math.round(layout.y)));

  return {
    ...layout,
    x,
    y,
    width,
    height,
  };
}

function isValidTicket(value: unknown): value is HelpQueueTicket {
  if (!value || typeof value !== 'object') return false;
  const t = value as Partial<HelpQueueTicket>;
  return (
    typeof t.id === 'string' &&
    typeof t.number === 'number' &&
    typeof t.studentName === 'string' &&
    typeof t.classId === 'string' &&
    typeof t.reason === 'string' &&
    t.reason.trim().length > 0 &&
    typeof t.createdAt === 'number'
  );
}

function sanitizeLayout(
  raw: unknown,
  fallback: HelpQueuePanelLayout
): HelpQueuePanelLayout {
  if (!raw || typeof raw !== 'object') {
    return typeof window !== 'undefined'
      ? clampPanelLayout(fallback, window.innerWidth, window.innerHeight)
      : { ...fallback };
  }
  const r = raw as Partial<HelpQueuePanelLayout>;
  const merged: HelpQueuePanelLayout = {
    x: typeof r.x === 'number' ? r.x : fallback.x,
    y: typeof r.y === 'number' ? r.y : fallback.y,
    width: typeof r.width === 'number' ? r.width : fallback.width,
    height: typeof r.height === 'number' ? r.height : fallback.height,
    isMinimized: Boolean(r.isMinimized),
  };
  return typeof window !== 'undefined'
    ? clampPanelLayout(merged, window.innerWidth, window.innerHeight)
    : merged;
}

function sanitizeReasons(raw: unknown): string[] {
  if (!Array.isArray(raw)) {
    return [...DEFAULT_HELP_REASONS];
  }
  const cleaned: string[] = [];
  const seen = new Set<string>();
  for (const item of raw) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    cleaned.push(trimmed);
  }
  // Seed defaults only if nothing exists yet
  return cleaned.length > 0 ? cleaned : [...DEFAULT_HELP_REASONS];
}

export function loadHelpQueueState(): HelpQueueState {
  const fallback = createDefaultHelpQueueState();
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(HELP_QUEUE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return fallback;

    // 1. Load studentsByClassId (new unified format)
    const studentsByClassId: Record<string, string[]> = {};
    if (parsed.studentsByClassId && typeof parsed.studentsByClassId === 'object') {
      for (const [classId, list] of Object.entries(
        parsed.studentsByClassId as Record<string, unknown>
      )) {
        if (!Array.isArray(list)) continue;
        studentsByClassId[classId] = parseStudentNames(
          list.filter((s): s is string => typeof s === 'string').join('\n')
        );
      }
    }

    // 2. Preserve legacy separate classes for non-destructive migration once game classes load
    const legacyClasses: LegacyHelpQueueClass[] = [];
    if (Array.isArray(parsed.legacyClasses)) {
      for (const c of parsed.legacyClasses) {
        if (
          c &&
          typeof c === 'object' &&
          typeof (c as LegacyHelpQueueClass).id === 'string' &&
          typeof (c as LegacyHelpQueueClass).name === 'string' &&
          Array.isArray((c as LegacyHelpQueueClass).students)
        ) {
          const lc = c as LegacyHelpQueueClass;
          const names = parseStudentNames(
            lc.students.filter((s): s is string => typeof s === 'string').join('\n')
          );
          if (names.length > 0) {
            legacyClasses.push({ id: lc.id, name: lc.name.trim(), students: names });
          }
        }
      }
    }
    if (Array.isArray(parsed.classes)) {
      for (const c of parsed.classes) {
        if (
          c &&
          typeof c === 'object' &&
          typeof (c as LegacyHelpQueueClass).id === 'string' &&
          typeof (c as LegacyHelpQueueClass).name === 'string' &&
          Array.isArray((c as LegacyHelpQueueClass).students)
        ) {
          const lc = c as LegacyHelpQueueClass;
          const names = parseStudentNames(
            lc.students.filter((s): s is string => typeof s === 'string').join('\n')
          );
          if (names.length > 0) {
            legacyClasses.push({ id: lc.id, name: lc.name.trim(), students: names });
          }
        }
      }
    }

    // 3. Teacher-defined reasons (defaults seeded ONLY when none exist)
    const reasons = sanitizeReasons(parsed.reasons);

    // 4. Waiting queue
    const queue = Array.isArray(parsed.queue) ? parsed.queue.filter(isValidTicket) : [];

    // 5. Called ticket per class (with migration from legacy single calledTicket)
    const calledByClassId: Record<string, HelpQueueTicket | null> = {};
    if (parsed.calledByClassId && typeof parsed.calledByClassId === 'object') {
      for (const [classId, t] of Object.entries(
        parsed.calledByClassId as Record<string, unknown>
      )) {
        calledByClassId[classId] = isValidTicket(t) ? t : null;
      }
    } else if (isValidTicket(parsed.calledTicket)) {
      calledByClassId[parsed.calledTicket.classId] = parsed.calledTicket;
    }

    // 6. Next ticket number per class
    const nextNumberByClassId: Record<string, number> = {};
    if (parsed.nextNumberByClassId && typeof parsed.nextNumberByClassId === 'object') {
      for (const [classId, num] of Object.entries(
        parsed.nextNumberByClassId as Record<string, unknown>
      )) {
        if (typeof num === 'number' && Number.isFinite(num) && num >= 1) {
          nextNumberByClassId[classId] = Math.floor(num);
        }
      }
    }

    // Ensure nextNumber per class is always strictly above any existing ticket number
    const allClassIds = new Set<string>([
      ...queue.map((t) => t.classId),
      ...Object.keys(calledByClassId),
    ]);
    for (const cid of allClassIds) {
      const highest = Math.max(
        0,
        calledByClassId[cid]?.number ?? 0,
        ...queue.filter((t) => t.classId === cid).map((t) => t.number)
      );
      const saved = nextNumberByClassId[cid] ?? (typeof parsed.nextNumber === 'number' ? Math.floor(parsed.nextNumber) : 1);
      nextNumberByClassId[cid] = Math.max(highest + 1, saved);
    }

    // 7. Separate layouts (inherit previous single layout into Teacher if migrating)
    const teacherLayout = sanitizeLayout(
      parsed.teacherLayout ?? parsed.layout,
      DEFAULT_TEACHER_LAYOUT
    );
    const childrenFallback =
      window.innerWidth >= 900
        ? DEFAULT_CHILDREN_LAYOUT
        : { ...DEFAULT_CHILDREN_LAYOUT, x: 24, y: 120 };
    const childrenLayout = sanitizeLayout(parsed.childrenLayout, childrenFallback);

    return {
      studentsByClassId,
      reasons,
      queue,
      calledByClassId,
      nextNumberByClassId,
      teacherLayout,
      childrenLayout,
      legacyClasses: legacyClasses.length > 0 ? legacyClasses : undefined,
    };
  } catch {
    return fallback;
  }
}

/**
 * Migrate any student rosters saved under the previous disconnected HelpQueueClass format
 * directly into the game's ClassRoster IDs without losing names.
 */
export function migrateLegacyHelpQueueRosters(
  state: HelpQueueState,
  gameClasses: ClassRoster[],
  activeGameClassId: string
): HelpQueueState {
  if (!state.legacyClasses || state.legacyClasses.length === 0 || gameClasses.length === 0) {
    return state;
  }

  const nextStudents = { ...state.studentsByClassId };
  const idRemap = new Map<string, string>();
  let changed = false;

  for (const legacy of state.legacyClasses) {
    if (!legacy.students || legacy.students.length === 0) continue;
    const byName = gameClasses.find(
      (gc) => gc.name.trim().toLowerCase() === legacy.name.trim().toLowerCase()
    );
    const targetClass =
      byName ??
      gameClasses.find((gc) => gc.id === activeGameClassId) ??
      gameClasses[0];
    if (!targetClass) continue;

    idRemap.set(legacy.id, targetClass.id);
    const existing = nextStudents[targetClass.id] ?? [];
    const merged = parseStudentNames([...existing, ...legacy.students].join('\n'));
    if (merged.length !== existing.length) {
      nextStudents[targetClass.id] = merged;
      changed = true;
    }
  }

  const nextQueue = state.queue.map((t) => {
    const mapped = idRemap.get(t.classId);
    return mapped && mapped !== t.classId ? { ...t, classId: mapped } : t;
  });

  const nextCalled: Record<string, HelpQueueTicket | null> = { ...state.calledByClassId };
  for (const [oldId, newId] of idRemap.entries()) {
    if (oldId !== newId && nextCalled[oldId]) {
      if (!nextCalled[newId]) {
        nextCalled[newId] = { ...nextCalled[oldId]!, classId: newId };
      }
      delete nextCalled[oldId];
    }
  }

  return {
    ...state,
    studentsByClassId: changed ? nextStudents : state.studentsByClassId,
    queue: nextQueue,
    calledByClassId: nextCalled,
    legacyClasses: undefined,
  };
}

export function saveHelpQueueState(state: HelpQueueState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HELP_QUEUE_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
