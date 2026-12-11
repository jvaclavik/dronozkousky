import { useSyncExternalStore } from 'react';
import type { TopicId } from '../data/types';

const KEY = 'dronozkousky:v1';

export interface QStat {
  seen: number;
  correct: number;
  wrong: number;
  /** Počet správných odpovědí v řadě (0 po chybě). */
  streak: number;
  lastCorrect: boolean;
  at: number;
}

export interface CardStat {
  /** Leitnerova přihrádka 0–4. */
  box: number;
  due: number;
  at: number;
}

export interface ExamRecord {
  id: string;
  at: number;
  correct: number;
  total: number;
  passed: boolean;
  durationSec: number;
  byTopic: Partial<Record<TopicId, [correct: number, total: number]>>;
}

export interface State {
  learned: Record<string, number>;
  q: Record<string, QStat>;
  flagged: Record<string, number>;
  cards: Record<string, CardStat>;
  exams: ExamRecord[];
  /** Počet zodpovězených otázek a kartiček za den (YYYY-MM-DD). */
  days: Record<string, number>;
}

const empty = (): State => ({
  learned: {},
  q: {},
  flagged: {},
  cards: {},
  exams: [],
  days: {},
});

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

let state: State = load();
const listeners = new Set<() => void>();

function set(updater: (s: State) => State) {
  state = updater(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // úložiště může být plné nebo zakázané – aplikace funguje dál v paměti
  }
  listeners.forEach((l) => l());
}

window.addEventListener('storage', (e) => {
  if (e.key === KEY) {
    state = load();
    listeners.forEach((l) => l());
  }
});

export function useStore(): State {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}

export const getState = () => state;

export const today = (d = new Date()) => {
  const z = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
};

const bumpDay = (days: State['days']) => {
  const t = today();
  return { ...days, [t]: (days[t] ?? 0) + 1 };
};

export function toggleLearned(sectionId: string, value?: boolean) {
  set((s) => {
    const learned = { ...s.learned };
    const next = value ?? !learned[sectionId];
    if (next) learned[sectionId] = Date.now();
    else delete learned[sectionId];
    return { ...s, learned, days: next ? bumpDay(s.days) : s.days };
  });
}

export function setTopicLearned(sectionIds: string[], value: boolean) {
  set((s) => {
    const learned = { ...s.learned };
    for (const id of sectionIds) {
      if (value) learned[id] ??= Date.now();
      else delete learned[id];
    }
    return { ...s, learned };
  });
}

export function recordAnswer(qid: string, correct: boolean) {
  set((s) => {
    const prev = s.q[qid] ?? {
      seen: 0,
      correct: 0,
      wrong: 0,
      streak: 0,
      lastCorrect: false,
      at: 0,
    };
    const next: QStat = {
      seen: prev.seen + 1,
      correct: prev.correct + (correct ? 1 : 0),
      wrong: prev.wrong + (correct ? 0 : 1),
      streak: correct ? prev.streak + 1 : 0,
      lastCorrect: correct,
      at: Date.now(),
    };
    return { ...s, q: { ...s.q, [qid]: next }, days: bumpDay(s.days) };
  });
}

export function toggleFlag(qid: string) {
  set((s) => {
    const flagged = { ...s.flagged };
    if (flagged[qid]) delete flagged[qid];
    else flagged[qid] = Date.now();
    return { ...s, flagged };
  });
}

/** Intervaly opakování kartiček podle přihrádky (v hodinách). */
const BOX_HOURS = [0, 12, 48, 24 * 6, 24 * 21];

export function rateCard(cardId: string, known: boolean) {
  set((s) => {
    const prev = s.cards[cardId];
    const box = known ? Math.min((prev?.box ?? 0) + 1, 4) : 0;
    const due = Date.now() + BOX_HOURS[box] * 3600_000;
    return {
      ...s,
      cards: { ...s.cards, [cardId]: { box, due, at: Date.now() } },
      days: bumpDay(s.days),
    };
  });
}

export function addExam(rec: ExamRecord) {
  set((s) => ({ ...s, exams: [...s.exams, rec].slice(-50) }));
}

export function resetAll() {
  set(() => empty());
}

export function resetPart(part: 'learned' | 'q' | 'cards' | 'exams') {
  set((s) => {
    const e = empty();
    if (part === 'q') return { ...s, q: e.q, flagged: e.flagged };
    return { ...s, [part]: e[part] };
  });
}
