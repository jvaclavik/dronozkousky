import {
  Flag,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { TOPICS } from '../data';
import type { TopicId } from '../data/types';
import { poolFor, type PracticeMode } from '../lib/quiz';
import { go } from '../lib/router';
import { useStore } from '../lib/store';
import { plural } from '../components/ui';

const MODES: {
  id: PracticeMode;
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    id: 'smart',
    title: 'Chytrý trénink',
    text: 'Přednost mají neviděné a chybné otázky, zvládnuté se objevují méně.',
    icon: Zap,
  },
  {
    id: 'wrong',
    title: 'Chybné otázky',
    text: 'Jen otázky, na které jsi naposledy odpověděl špatně.',
    icon: RotateCcw,
  },
  {
    id: 'new',
    title: 'Nové otázky',
    text: 'Otázky, které jsi ještě neviděl.',
    icon: Sparkles,
  },
  {
    id: 'flagged',
    title: 'Označené',
    text: 'Otázky, které sis označil vlaječkou.',
    icon: Flag,
  },
  {
    id: 'all',
    title: 'Náhodně vše',
    text: 'Náhodný výběr bez ohledu na pokrok.',
    icon: Shuffle,
  },
];

const COUNTS = [10, 20, 40, 0];

export function Practice() {
  const s = useStore();
  const [mode, setMode] = useState<PracticeMode>('smart');
  const [topics, setTopics] = useState<TopicId[]>([]);
  const [count, setCount] = useState(10);

  const sel = topics.length ? topics : null;
  const available = poolFor(s, mode, sel).length;
  const n = count === 0 ? available : Math.min(count, available);

  const toggleTopic = (id: TopicId) =>
    setTopics((t) => (t.includes(id) ? t.filter((x) => x !== id) : [...t, id]));

  const start = () => {
    const params = new URLSearchParams({ mode, n: String(n) });
    if (topics.length) params.set('topics', topics.join(','));
    go(`/trenink/hrat?${params}`);
  };

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Trénink</h1>
        <p className="muted">
          Okamžitá zpětná vazba a vysvětlení u každé otázky. Odpovědi se
          počítají do tvého pokroku.
        </p>
      </div>

      <div className="section-title">
        <h2>Režim</h2>
      </div>
      <div className="stack-sm">
        {MODES.map((m) => {
          const cnt = poolFor(s, m.id, sel).length;
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              className="card click"
              onClick={() => setMode(m.id)}
              style={{
                padding: 14,
                borderColor: active ? 'var(--primary)' : undefined,
                background: active ? 'var(--primary-soft)' : undefined,
                boxShadow: active ? '0 0 0 1px var(--primary)' : undefined,
              }}
              aria-pressed={active}
            >
              <div className="row">
                <m.icon
                  size={22}
                  style={{
                    color: active ? 'var(--primary)' : 'var(--muted)',
                    flex: 'none',
                  }}
                />
                <div className="grow">
                  <b>{m.title}</b>
                  <p className="small muted">{m.text}</p>
                </div>
                <span className={`badge ${cnt ? 'blue' : ''}`}>{cnt}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="section-title">
        <h2>Témata</h2>
        {topics.length > 0 && (
          <button className="btn ghost sm" onClick={() => setTopics([])}>
            Zrušit výběr
          </button>
        )}
      </div>
      <div className="row-wrap">
        <button
          className={`chip ${topics.length === 0 ? 'on' : ''}`}
          onClick={() => setTopics([])}
        >
          Všechna témata
        </button>
        {TOPICS.map((t) => (
          <button
            key={t.id}
            className={`chip ${topics.includes(t.id) ? 'on' : ''}`}
            onClick={() => toggleTopic(t.id)}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 99,
                background: t.color,
              }}
            />
            {t.title}
          </button>
        ))}
      </div>

      <div className="section-title">
        <h2>Počet otázek</h2>
      </div>
      <div className="row-wrap">
        {COUNTS.map((c) => (
          <button
            key={c}
            className={`chip ${count === c ? 'on' : ''}`}
            onClick={() => setCount(c)}
          >
            {c === 0 ? 'Všechny' : c}
          </button>
        ))}
      </div>

      <div className="sticky-actions">
        <button
          className="btn primary block"
          disabled={n === 0}
          onClick={start}
        >
          <Play size={18} />
          {n === 0
            ? 'V tomto výběru nejsou žádné otázky'
            : `Začít – ${n} ${plural(n, 'otázka', 'otázky', 'otázek')}`}
        </button>
      </div>
    </div>
  );
}
