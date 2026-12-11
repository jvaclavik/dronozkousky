import { CARDS, QUESTIONS, TOPICS } from '../data';
import type { Section, Topic, TopicId } from '../data/types';
import { today, type State } from './store';

export function nextUnlearned(
  s: State,
): { topic: Topic; section: Section } | null {
  for (const topic of TOPICS)
    for (const section of topic.sections)
      if (!s.learned[section.id]) return { topic, section };
  return null;
}

export function learnedIn(s: State, topicId: TopicId) {
  const t = TOPICS.find((x) => x.id === topicId)!;
  const done = t.sections.filter((x) => s.learned[x.id]).length;
  return { done, total: t.sections.length };
}

export function accuracy(s: State, topicId?: TopicId) {
  let c = 0;
  let n = 0;
  for (const q of QUESTIONS) {
    if (topicId && q.topic !== topicId) continue;
    const st = s.q[q.id];
    if (!st) continue;
    c += st.correct;
    n += st.seen;
  }
  return n ? c / n : null;
}

export function streak(s: State): number {
  let n = 0;
  const d = new Date();
  // dnešek se počítá, jen pokud už dnes něco proběhlo; jinak začínáme včerejškem
  if (!s.days[today(d)]) d.setDate(d.getDate() - 1);
  while (s.days[today(d)]) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function dueCards(s: State, now = Date.now()) {
  return CARDS.filter((c) => {
    const st = s.cards[c.id];
    return !st || st.due <= now;
  });
}

export function cardBoxes(s: State) {
  let fresh = 0;
  let again = 0;
  let learning = 0;
  let known = 0;
  for (const c of CARDS) {
    const st = s.cards[c.id];
    if (!st) fresh++;
    else if (st.box === 0) again++;
    else if (st.box <= 2) learning++;
    else known++;
  }
  return { fresh, again, learning, known };
}

export function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function formatDate(ts: number) {
  return new Date(ts).toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function relativeDue(ts: number) {
  const h = Math.max(0, Math.round((ts - Date.now()) / 3600_000));
  if (h < 1) return 'za chvíli';
  if (h < 24) return `za ${h} h`;
  const d = Math.round(h / 24);
  return d === 1 ? 'zítra' : `za ${d} dny`;
}
