import {
  ArrowRight,
  CircleCheck,
  CircleX,
  RotateCcw,
  Target,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { QuestionView, keyToIndex } from '../components/QuestionView';
import { Bar, Rich, Ring, plural } from '../components/ui';
import { QUESTIONS } from '../data';
import type { TopicId } from '../data/types';
import {
  buildPractice,
  prepare,
  shuffle,
  type PracticeMode,
  type Prepared,
} from '../lib/quiz';
import { go, useQuery } from '../lib/router';
import { getState, recordAnswer, toggleFlag, useStore } from '../lib/store';

function build(query: URLSearchParams): Prepared[] {
  const ids = query.get('ids');
  if (ids) {
    const set = new Set(ids.split(','));
    return shuffle(QUESTIONS.filter((q) => set.has(q.id))).map(prepare);
  }
  const mode = (query.get('mode') ?? 'smart') as PracticeMode;
  const topics = query.get('topics')?.split(',') as TopicId[] | undefined;
  const n = Number(query.get('n') ?? 10) || 10;
  return buildPractice(getState(), mode, topics?.length ? topics : null, n);
}

export function Quiz() {
  const query = useQuery();
  const key = query.toString();
  return <QuizRun key={key} query={query} />;
}

function QuizRun({ query }: { query: URLSearchParams }) {
  const s = useStore();
  const [items] = useState(() => build(query));
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    items.map(() => null),
  );
  const [done, setDone] = useState(false);

  const item = items[idx];
  const selected = answers[idx];
  const answered = selected !== null;
  const feedbackRef = useRef<HTMLDivElement>(null);

  // po odpovědi posuň vysvětlení do zorného pole (hlavně na mobilu)
  useEffect(() => {
    if (answered)
      feedbackRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
  }, [answered, idx]);

  const select = (orig: number) => {
    if (answered || !item) return;
    setAnswers((a) => a.map((x, i) => (i === idx ? orig : x)));
    recordAnswer(item.q.id, orig === 0);
  };

  const next = () => {
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setDone(true);
      window.scrollTo({ top: 0 });
    }
  };

  useEffect(() => {
    if (done) return;
    const onKey = (e: KeyboardEvent) => {
      if (!item) return;
      const n = keyToIndex(e);
      if (n !== null && !answered) {
        select(item.order[n]);
        e.preventDefault();
      } else if ((e.key === 'Enter' || e.key === ' ') && answered) {
        next();
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (items.length === 0)
    return (
      <div className="card empty">
        <Target size={32} />
        <p>V tomto výběru teď nejsou žádné otázky.</p>
        <a className="btn primary" href="#/trenink">
          Zpět na trénink
        </a>
      </div>
    );

  if (done) return <Summary items={items} answers={answers} />;

  const correctSoFar = answers.filter((a) => a === 0).length;
  const answeredCount = answers.filter((a) => a !== null).length;

  return (
    <div className="stack">
      <div className="quiz-top">
        <button
          className="icon-btn"
          onClick={() => go('/trenink')}
          title="Ukončit"
          aria-label="Ukončit trénink"
        >
          <X size={22} />
        </button>
        <div className="grow">
          <Bar
            total={items.length}
            segments={[
              {
                value: idx + (answered ? 1 : 0),
                color: 'var(--primary)',
              },
            ]}
          />
        </div>
        <span className="small muted" style={{ whiteSpace: 'nowrap' }}>
          {idx + 1}/{items.length}
        </span>
      </div>

      <div className="card">
        <QuestionView
          item={item}
          selected={selected}
          reveal={answered}
          onSelect={select}
          flagged={!!s.flagged[item.q.id]}
          onFlag={() => toggleFlag(item.q.id)}
        />
      </div>

      {answered && (
        <div
          ref={feedbackRef}
          className={`feedback ${selected === 0 ? 'ok' : 'bad'}`}
          style={{ scrollMarginBottom: 160 }}
        >
          <div className="feedback-title">
            {selected === 0 ? (
              <>
                <CircleCheck size={20} /> Správně!
              </>
            ) : (
              <>
                <CircleX size={20} /> Špatně – správně je:{' '}
              </>
            )}
          </div>
          {selected !== 0 && (
            <b>
              <Rich text={item.q.a[0]} />
            </b>
          )}
          <p className="small">
            <Rich text={item.q.explain} />
          </p>
        </div>
      )}

      {answered && (
        <div className="sticky-actions">
          <button className="btn primary block" onClick={next}>
            {idx + 1 < items.length ? 'Další otázka' : 'Zobrazit výsledek'}
            <ArrowRight size={18} />
            <span className="kbd" style={{ color: 'inherit', opacity: 0.7 }}>
              Enter
            </span>
          </button>
        </div>
      )}

      {!answered && (
        <p className="tiny muted center">
          {answeredCount > 0 &&
            `Zatím ${correctSoFar}/${answeredCount} správně`}
          <span className="kbd-hint">
            {answeredCount > 0 && ' · '}
            Odpovídat můžeš i klávesami 1–4.
          </span>
        </p>
      )}
    </div>
  );
}

function Summary({
  items,
  answers,
}: {
  items: Prepared[];
  answers: (number | null)[];
}) {
  const correct = answers.filter((a) => a === 0).length;
  const ratio = correct / items.length;
  const wrong = items.filter((_, i) => answers[i] !== 0);
  const [showAll, setShowAll] = useState(false);
  const list = showAll ? items : wrong;

  return (
    <div className="stack">
      <div className={`card result-hero ${ratio >= 0.75 ? 'pass' : 'fail'}`}>
        <Ring
          value={ratio}
          color={ratio >= 0.75 ? 'var(--ok)' : 'var(--bad)'}
          size={120}
        >
          <div>
            <b>
              {correct}/{items.length}
            </b>
            <div className="tiny muted">správně</div>
          </div>
        </Ring>
        <h2>
          {ratio === 1
            ? 'Perfektní, všechno správně!'
            : ratio >= 0.75
              ? 'Dobrá práce!'
              : 'Ještě to chce procvičit'}
        </h2>
        <p className="small muted">
          {ratio >= 0.75
            ? 'Na ostrém testu bys s tímto výsledkem prošel.'
            : 'K úspěchu v testu je potřeba alespoň 75 %. Projdi si chyby níže.'}
        </p>
      </div>

      <div className="grid-2 collapse">
        {wrong.length > 0 && (
          <button
            className="btn primary"
            onClick={() =>
              go(`/trenink/hrat?ids=${wrong.map((w) => w.q.id).join(',')}`)
            }
          >
            <RotateCcw size={18} /> Zopakovat chyby ({wrong.length})
          </button>
        )}
        <button
          className={`btn ${wrong.length ? '' : 'primary'}`}
          onClick={() =>
            go(`/trenink/hrat?mode=smart&n=${items.length}&r=${Date.now()}`)
          }
        >
          <Target size={18} /> Další kolo
        </button>
        <a className="btn" href="#/trenink">
          Změnit nastavení
        </a>
        <a className="btn" href="#/">
          Na přehled
        </a>
      </div>

      <div className="section-title">
        <h2>
          {showAll
            ? 'Všechny otázky'
            : wrong.length
              ? `Chyby (${wrong.length})`
              : 'Bez chyb'}
        </h2>
        <button className="btn ghost sm" onClick={() => setShowAll(!showAll)}>
          {showAll ? 'Jen chyby' : 'Zobrazit vše'}
        </button>
      </div>
      <div className="stack-sm">
        {list.map((it) => {
          const i = items.indexOf(it);
          const a = answers[i];
          return (
            <div
              key={it.q.id}
              className="card stack-sm"
              style={{ padding: 14 }}
            >
              <div className="row" style={{ alignItems: 'flex-start' }}>
                {a === 0 ? (
                  <CircleCheck
                    size={18}
                    style={{ color: 'var(--ok)', flex: 'none', marginTop: 2 }}
                  />
                ) : (
                  <CircleX
                    size={18}
                    style={{ color: 'var(--bad)', flex: 'none', marginTop: 2 }}
                  />
                )}
                <b className="grow small">
                  <Rich text={it.q.q} />
                </b>
              </div>
              {a !== 0 && a !== null && (
                <p className="small" style={{ color: 'var(--bad)' }}>
                  Tvoje odpověď: <Rich text={it.q.a[a]} />
                </p>
              )}
              <p className="small" style={{ color: 'var(--ok)' }}>
                Správně: <Rich text={it.q.a[0]} />
              </p>
              <p className="small muted">
                <Rich text={it.q.explain} />
              </p>
            </div>
          );
        })}
      </div>
      <p className="tiny muted center">
        {correct}{' '}
        {plural(
          correct,
          'správná odpověď',
          'správné odpovědi',
          'správných odpovědí',
        )}{' '}
        z {items.length}
      </p>
    </div>
  );
}
