import { Flag } from 'lucide-react';
import { topicById } from '../data';
import type { Prepared } from '../lib/quiz';
import { Rich } from './ui';

const LETTERS = ['A', 'B', 'C', 'D'];

export function QuestionView({
  item,
  selected,
  reveal,
  onSelect,
  flagged,
  onFlag,
  label,
}: {
  item: Prepared;
  /** Původní index zvolené odpovědi (0 = správná). */
  selected: number | null;
  reveal: boolean;
  onSelect?: (orig: number) => void;
  flagged?: boolean;
  onFlag?: () => void;
  label?: string;
}) {
  const topic = topicById(item.q.topic);
  return (
    <div className="stack">
      <div className="q-meta">
        {label && <span className="badge blue">{label}</span>}
        {topic && (
          <span className="badge">
            <Rich text={topic.title} />
          </span>
        )}
        <span className="grow" />
        {onFlag && (
          <button
            className={`icon-btn ${flagged ? 'on' : ''}`}
            onClick={onFlag}
            title={flagged ? 'Zrušit označení' : 'Označit k zopakování'}
            aria-pressed={flagged}
          >
            <Flag size={20} fill={flagged ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>
      <div className="q-text">
        <Rich text={item.q.q} />
      </div>
      <div className="options" role="radiogroup">
        {item.order.map((orig, i) => {
          let cls = '';
          if (reveal) {
            if (orig === 0) cls = 'correct';
            else if (orig === selected) cls = 'wrong';
            else cls = 'dim';
          } else if (orig === selected) cls = 'selected';
          return (
            <button
              key={orig}
              className={`option ${cls}`}
              disabled={reveal || !onSelect}
              onClick={() => onSelect?.(orig)}
              role="radio"
              aria-checked={orig === selected}
            >
              <span className="letter">{LETTERS[i]}</span>
              <span>
                <Rich text={item.q.a[orig]} link={false} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Klávesové zkratky 1–4 / A–D pro výběr odpovědi. */
export function keyToIndex(e: KeyboardEvent): number | null {
  if (e.metaKey || e.ctrlKey || e.altKey) return null;
  const k = e.key.toLowerCase();
  const n = ['1', '2', '3', '4'].indexOf(k);
  if (n >= 0) return n;
  const l = ['a', 'b', 'c', 'd'].indexOf(k);
  return l >= 0 ? l : null;
}
