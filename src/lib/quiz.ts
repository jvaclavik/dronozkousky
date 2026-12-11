import { QUESTIONS, TOPICS } from '../data';
import type { Question, TopicId } from '../data/types';
import type { State } from './store';

export const EXAM_SIZE = 40;
export const EXAM_PASS = 0.75;
export const EXAM_MINUTES = 60;

export interface Prepared {
  q: Question;
  /** Pořadí původních indexů odpovědí tak, jak se zobrazí. */
  order: number[];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const prepare = (q: Question): Prepared => ({
  q,
  order: shuffle(q.a.map((_, i) => i)),
});

/** 0 = neviděná, 1 = naposledy špatně, 2 = jednou správně, 3 = zvládnutá */
export type Level = 0 | 1 | 2 | 3;

export function levelOf(s: State, qid: string): Level {
  const st = s.q[qid];
  if (!st) return 0;
  if (!st.lastCorrect) return 1;
  return st.streak >= 2 ? 3 : 2;
}

function weight(s: State, q: Question): number {
  const lvl = levelOf(s, q.id);
  let w = [4, 6, 2, 0.5][lvl];
  if (lvl === 3) w /= Math.max(1, s.q[q.id].streak - 1);
  if (s.flagged[q.id]) w += 4;
  return w;
}

/** Vážený výběr bez opakování – slabé a neviděné otázky mají přednost. */
export function pickSmart(s: State, pool: Question[], n: number): Question[] {
  return pool
    .map((q) => ({ q, k: Math.random() ** (1 / weight(s, q)) }))
    .sort((a, b) => b.k - a.k)
    .slice(0, n)
    .map((x) => x.q);
}

export type PracticeMode = 'smart' | 'wrong' | 'new' | 'flagged' | 'all';

export function poolFor(
  s: State,
  mode: PracticeMode,
  topics: TopicId[] | null,
): Question[] {
  let pool = topics
    ? QUESTIONS.filter((q) => topics.includes(q.topic))
    : QUESTIONS;
  if (mode === 'wrong') pool = pool.filter((q) => levelOf(s, q.id) === 1);
  if (mode === 'new') pool = pool.filter((q) => levelOf(s, q.id) === 0);
  if (mode === 'flagged') pool = pool.filter((q) => s.flagged[q.id]);
  return pool;
}

export function buildPractice(
  s: State,
  mode: PracticeMode,
  topics: TopicId[] | null,
  n: number,
): Prepared[] {
  const pool = poolFor(s, mode, topics);
  const picked =
    mode === 'smart' ? pickSmart(s, pool, n) : shuffle(pool).slice(0, n);
  return picked.map(prepare);
}

/** Simulace: 40 otázek rozložených mezi témata podle jejich váhy v bance. */
export function buildExam(): Prepared[] {
  const byTopic = TOPICS.map((t) => ({
    id: t.id,
    qs: QUESTIONS.filter((q) => q.topic === t.id),
  })).filter((t) => t.qs.length > 0);
  const total = byTopic.reduce((n, t) => n + t.qs.length, 0);
  const quotas = byTopic.map((t) => {
    const exact = (t.qs.length / total) * EXAM_SIZE;
    return { ...t, n: Math.max(2, Math.floor(exact)), rest: exact % 1 };
  });
  let missing = EXAM_SIZE - quotas.reduce((n, t) => n + t.n, 0);
  for (const t of [...quotas].sort((a, b) => b.rest - a.rest)) {
    if (missing <= 0) break;
    t.n++;
    missing--;
  }
  const picked = quotas.flatMap((t) => shuffle(t.qs).slice(0, t.n));
  return shuffle(picked).slice(0, EXAM_SIZE).map(prepare);
}

export function topicMastery(s: State, topic?: TopicId) {
  const qs = topic ? QUESTIONS.filter((q) => q.topic === topic) : QUESTIONS;
  const counts = [0, 0, 0, 0];
  for (const q of qs) counts[levelOf(s, q.id)]++;
  const total = qs.length || 1;
  return {
    total: qs.length,
    unseen: counts[0],
    wrong: counts[1],
    partial: counts[2],
    mastered: counts[3],
    /** Odhad znalosti 0–1. */
    score: (counts[2] * 0.6 + counts[3]) / total,
  };
}
