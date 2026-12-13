import {
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  CircleX,
  Clock,
  Flag,
  GraduationCap,
  Grid3x3,
  Play,
  Send,
  Trophy,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { QuestionView, keyToIndex } from '../components/QuestionView';
import { Bar, Rich, pct } from '../components/ui';
import { QUESTIONS, TOPICS } from '../data';
import type { TopicId } from '../data/types';
import {
  EXAM_MINUTES,
  EXAM_PASS,
  EXAM_SIZE,
  buildExam,
  type Prepared,
} from '../lib/quiz';
import { formatDate, formatDuration } from '../lib/stats';
import { addExam, recordAnswer, useStore, type ExamRecord } from '../lib/store';

const KEY = 'dronozkousky:exam';

interface Saved {
  ids: string[];
  orders: number[][];
  answers: (number | null)[];
  flags: boolean[];
  startedAt: number;
  idx: number;
  finishedAt?: number;
  recordId?: string;
}

function loadSaved(): Saved | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}

function save(x: Saved | null) {
  if (x) localStorage.setItem(KEY, JSON.stringify(x));
  else localStorage.removeItem(KEY);
}

function toItems(x: Saved): Prepared[] {
  return x.ids
    .map((id, i) => {
      const q = QUESTIONS.find((qq) => qq.id === id);
      return q ? { q, order: x.orders[i] } : null;
    })
    .filter((p): p is Prepared => p !== null);
}

export function Exam() {
  const [exam, setExamState] = useState<Saved | null>(() => {
    const x = loadSaved();
    // neplatný uložený test (např. po změně banky otázek) zahodíme
    if (x && toItems(x).length !== x.ids.length) {
      save(null);
      return null;
    }
    return x;
  });

  const setExam = (x: Saved | null) => {
    save(x);
    setExamState(x);
  };

  const start = () => {
    const items = buildExam();
    setExam({
      ids: items.map((i) => i.q.id),
      orders: items.map((i) => i.order),
      answers: items.map(() => null),
      flags: items.map(() => false),
      startedAt: Date.now(),
      idx: 0,
    });
    window.scrollTo({ top: 0 });
  };

  if (!exam) return <Intro onStart={start} />;
  if (exam.finishedAt)
    return <Result exam={exam} onClose={() => setExam(null)} onRetry={start} />;
  return <Running exam={exam} setExam={setExam} />;
}

function Intro({ onStart }: { onStart: () => void }) {
  const s = useStore();
  const history = [...s.exams].reverse();
  const passed = s.exams.filter((e) => e.passed).length;
  return (
    <div className="stack">
      <div className="page-head">
        <h1>Test nanečisto</h1>
        <p className="muted">
          <Rich text="Simulace online testu A1/A3 u ÚCL. Správné odpovědi uvidíš až po odevzdání." />
        </p>
      </div>

      <div className="card stack">
        <div className="row">
          <div
            className="topic-icon lg"
            style={{ background: 'linear-gradient(135deg,#2563eb,#1e40af)' }}
          >
            <GraduationCap size={28} />
          </div>
          <div className="grow">
            <h2>Pravidla jako v ostrém testu</h2>
          </div>
        </div>
        <div className="hero-stats" style={{ marginTop: 0 }}>
          <div className="stat">
            <b>{EXAM_SIZE}</b>
            <span>otázek, 4 možnosti</span>
          </div>
          <div className="stat">
            <b>{EXAM_MINUTES} min</b>
            <span>časový limit</span>
          </div>
          <div className="stat">
            <b>{pct(EXAM_PASS)}</b>
            <span>tj. {Math.ceil(EXAM_SIZE * EXAM_PASS)} správně</span>
          </div>
        </div>
        <ul className="small muted" style={{ margin: 0, paddingLeft: '1.2em' }}>
          <li>Otázky jsou vybrány ze všech 9 témat podle jejich váhy.</li>
          <li>
            Mezi otázkami se můžeš volně pohybovat, vracet se a označovat si je
            vlaječkou.
          </li>
          <li>Po uplynutí času se test odevzdá automaticky.</li>
          <li>
            Rozpracovaný test se ukládá – nevadí, když omylem zavřeš stránku.
          </li>
        </ul>
        <button className="btn primary block" onClick={onStart}>
          <Play size={18} /> Spustit test
        </button>
      </div>

      {history.length > 0 && (
        <>
          <div className="section-title">
            <h2>Historie</h2>
            <span className="small muted">
              úspěšné {passed}/{s.exams.length}
            </span>
          </div>
          <div className="card" style={{ padding: 6 }}>
            {history.slice(0, 10).map((e) => (
              <div key={e.id} className="row" style={{ padding: '10px 12px' }}>
                {e.passed ? (
                  <CircleCheck size={20} style={{ color: 'var(--ok)' }} />
                ) : (
                  <CircleX size={20} style={{ color: 'var(--bad)' }} />
                )}
                <div className="grow">
                  <b>
                    {e.correct}/{e.total}
                  </b>{' '}
                  <span className="muted small">
                    ({pct(e.correct / e.total)})
                  </span>
                </div>
                <span className="tiny muted">
                  {formatDate(e.at)} · {formatDuration(e.durationSec)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function useNow(active: boolean) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

function finish(exam: Saved): Saved {
  // ochrana proti dvojímu odevzdání (dvojklik, StrictMode, vypršení času)
  const saved = loadSaved();
  if (saved?.finishedAt && saved.startedAt === exam.startedAt) return saved;
  const items = toItems(exam);
  const finishedAt = Date.now();
  const byTopic: ExamRecord['byTopic'] = {};
  let correct = 0;
  items.forEach((it, i) => {
    const a = exam.answers[i];
    const ok = a === 0;
    if (ok) correct++;
    const t = (byTopic[it.q.topic as TopicId] ??= [0, 0]);
    t[1]++;
    if (ok) t[0]++;
    if (a !== null) recordAnswer(it.q.id, ok);
  });
  const recordId = String(finishedAt);
  addExam({
    id: recordId,
    at: finishedAt,
    correct,
    total: items.length,
    passed: correct / items.length >= EXAM_PASS,
    durationSec: Math.min(
      EXAM_MINUTES * 60,
      Math.round((finishedAt - exam.startedAt) / 1000),
    ),
    byTopic,
  });
  return { ...exam, finishedAt, recordId };
}

function Running({
  exam,
  setExam,
}: {
  exam: Saved;
  setExam: (x: Saved | null) => void;
}) {
  const items = useMemo(() => toItems(exam), [exam.ids]); // eslint-disable-line react-hooks/exhaustive-deps
  const now = useNow(true);
  const [showGrid, setShowGrid] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const left = exam.startedAt + EXAM_MINUTES * 60_000 - now;
  const idx = exam.idx;
  const item = items[idx];
  const answeredCount = exam.answers.filter((a) => a !== null).length;
  const unanswered = items.length - answeredCount;

  useEffect(() => {
    if (left <= 0) setExam(finish(exam));
  }, [left <= 0]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = (i: number) => {
    setExam({ ...exam, idx: Math.max(0, Math.min(items.length - 1, i)) });
    setShowGrid(false);
    window.scrollTo({ top: 0 });
  };

  const select = (orig: number) =>
    setExam({
      ...exam,
      answers: exam.answers.map((a, i) => (i === idx ? orig : a)),
    });

  const flag = () =>
    setExam({
      ...exam,
      flags: exam.flags.map((f, i) => (i === idx ? !f : f)),
    });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const n = keyToIndex(e);
      if (n !== null) {
        select(item.order[n]);
        e.preventDefault();
      } else if (e.key === 'ArrowRight') goTo(idx + 1);
      else if (e.key === 'ArrowLeft') goTo(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const submit = () => {
    setExam(finish(exam));
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="stack">
      <div className="card flat" style={{ padding: 12 }}>
        <div className="row">
          <span className={`timer ${left < 5 * 60_000 ? 'low' : ''}`}>
            <Clock size={18} /> {formatDuration(Math.max(0, left) / 1000)}
          </span>
          <span className="grow small muted center">
            zodpovězeno {answeredCount}/{items.length}
          </span>
          <button
            className="btn sm"
            onClick={() => setShowGrid(!showGrid)}
            aria-expanded={showGrid}
          >
            <Grid3x3 size={16} /> Přehled
          </button>
        </div>
        <div style={{ marginTop: 10 }}>
          <Bar
            size="thin"
            total={items.length}
            segments={[{ value: answeredCount, color: 'var(--primary)' }]}
          />
        </div>
        {showGrid && (
          <div className="stack-sm" style={{ marginTop: 12 }}>
            <div className="qgrid">
              {items.map((_, i) => (
                <button
                  key={i}
                  className={`qcell ${exam.answers[i] !== null ? 'answered' : ''} ${i === idx ? 'current' : ''} ${exam.flags[i] ? 'flagged' : ''}`}
                  onClick={() => goTo(i)}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="legend">
              <span>
                <i style={{ background: 'var(--primary-soft)' }} />
                zodpovězeno
              </span>
              <span>
                <i style={{ background: 'var(--warn)', borderRadius: 99 }} />
                označeno
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="card">
        <QuestionView
          item={item}
          selected={exam.answers[idx]}
          reveal={false}
          onSelect={select}
          flagged={exam.flags[idx]}
          onFlag={flag}
          label={`Otázka ${idx + 1} z ${items.length}`}
        />
      </div>

      {confirming ? (
        <div className="card stack-sm">
          <b>Opravdu odevzdat?</b>
          <p className="small muted">
            {unanswered > 0
              ? `Nezodpověděl jsi ${unanswered} otázek – počítají se jako chybné.`
              : 'Všechny otázky máš zodpovězené.'}
            {exam.flags.some(Boolean) &&
              ` Označených otázek: ${exam.flags.filter(Boolean).length}.`}
          </p>
          <div className="grid-2">
            <button className="btn" onClick={() => setConfirming(false)}>
              Zpět k testu
            </button>
            <button className="btn primary" onClick={submit}>
              <Send size={16} /> Odevzdat
            </button>
          </div>
        </div>
      ) : (
        <div className="sticky-actions">
          <button
            className="btn"
            onClick={() => goTo(idx - 1)}
            disabled={idx === 0}
            aria-label="Předchozí otázka"
          >
            <ArrowLeft size={18} />
          </button>
          {idx + 1 < items.length ? (
            <button className="btn primary grow" onClick={() => goTo(idx + 1)}>
              Další <ArrowRight size={18} />
            </button>
          ) : (
            <button
              className="btn primary grow"
              onClick={() => setConfirming(true)}
            >
              <Send size={16} /> Odevzdat test
            </button>
          )}
        </div>
      )}

      <div className="row" style={{ justifyContent: 'space-between' }}>
        <button
          className="btn ghost sm danger"
          onClick={() => {
            if (confirm('Opravdu test zrušit? Výsledek se neuloží.'))
              setExam(null);
          }}
        >
          Zrušit test
        </button>
        {idx + 1 < items.length && (
          <button className="btn ghost sm" onClick={() => setConfirming(true)}>
            <Send size={14} /> Odevzdat
          </button>
        )}
      </div>
    </div>
  );
}

function Result({
  exam,
  onClose,
  onRetry,
}: {
  exam: Saved;
  onClose: () => void;
  onRetry: () => void;
}) {
  const items = useMemo(() => toItems(exam), [exam]);
  const [filter, setFilter] = useState<'wrong' | 'flagged' | 'all'>('wrong');
  const [open, setOpen] = useState<number | null>(null);
  const correct = exam.answers.filter((a) => a === 0).length;
  const ratio = correct / items.length;
  const passed = ratio >= EXAM_PASS;
  const need = Math.ceil(items.length * EXAM_PASS);
  const duration = Math.min(
    EXAM_MINUTES * 60,
    ((exam.finishedAt ?? Date.now()) - exam.startedAt) / 1000,
  );

  const byTopic = TOPICS.map((t) => {
    const idxs = items
      .map((it, i) => (it.q.topic === t.id ? i : -1))
      .filter((i) => i >= 0);
    const ok = idxs.filter((i) => exam.answers[i] === 0).length;
    return { t, ok, total: idxs.length };
  }).filter((x) => x.total > 0);

  const shown = items
    .map((it, i) => ({ it, i }))
    .filter(({ i }) =>
      filter === 'all'
        ? true
        : filter === 'flagged'
          ? exam.flags[i]
          : exam.answers[i] !== 0,
    );

  const wrongIds = items
    .filter((_, i) => exam.answers[i] !== 0)
    .map((it) => it.q.id);

  return (
    <div className="stack">
      <div className={`card result-hero ${passed ? 'pass' : 'fail'}`}>
        {passed ? (
          <Trophy size={40} style={{ color: 'var(--ok)' }} />
        ) : (
          <CircleX size={40} style={{ color: 'var(--bad)' }} />
        )}
        <div className="big-score">{pct(ratio)}</div>
        <h2>{passed ? 'Test bys udělal!' : 'Tentokrát to nevyšlo'}</h2>
        <p className="small muted">
          {correct} z {items.length} správně · potřeba {need} · čas{' '}
          {formatDuration(duration)}
        </p>
      </div>

      <div className="card stack-sm">
        <h3>Výsledek podle témat</h3>
        {byTopic.map(({ t, ok, total }) => (
          <div key={t.id} className="stack-sm" style={{ gap: 4 }}>
            <div className="row small">
              <span className="grow">{t.title}</span>
              <b>
                {ok}/{total}
              </b>
            </div>
            <Bar
              size="thin"
              total={total}
              segments={[
                {
                  value: ok,
                  color: ok / total >= EXAM_PASS ? 'var(--ok)' : 'var(--warn)',
                },
              ]}
            />
          </div>
        ))}
      </div>

      <div className="grid-2 collapse">
        {wrongIds.length > 0 && (
          <a
            className="btn primary"
            href={`#/trenink/hrat?ids=${wrongIds.join(',')}`}
          >
            Procvičit chyby ({wrongIds.length})
          </a>
        )}
        <button className="btn" onClick={onRetry}>
          Nový test
        </button>
        <button className="btn" onClick={onClose}>
          Zavřít výsledek
        </button>
      </div>

      <div className="section-title">
        <h2>Kontrola odpovědí</h2>
      </div>
      <div className="row-wrap">
        <button
          className={`chip ${filter === 'wrong' ? 'on' : ''}`}
          onClick={() => setFilter('wrong')}
        >
          Chybné ({wrongIds.length})
        </button>
        {exam.flags.some(Boolean) && (
          <button
            className={`chip ${filter === 'flagged' ? 'on' : ''}`}
            onClick={() => setFilter('flagged')}
          >
            <Flag size={13} /> Označené
          </button>
        )}
        <button
          className={`chip ${filter === 'all' ? 'on' : ''}`}
          onClick={() => setFilter('all')}
        >
          Všechny ({items.length})
        </button>
      </div>

      <div className="qgrid">
        {items.map((_, i) => (
          <button
            key={i}
            className={`qcell ${exam.answers[i] === 0 ? 'ok' : 'bad'} ${exam.flags[i] ? 'flagged' : ''}`}
            onClick={() => {
              setFilter('all');
              setOpen(i);
              setTimeout(
                () =>
                  document
                    .getElementById(`r${i}`)
                    ?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
                30,
              );
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>

      <div className="stack-sm">
        {shown.length === 0 && (
          <div className="card empty">Žádné otázky v tomto filtru.</div>
        )}
        {shown.map(({ it, i }) => {
          const a = exam.answers[i];
          const isOpen = open === i;
          return (
            <div
              key={it.q.id}
              id={`r${i}`}
              className="card"
              style={{ padding: 14 }}
            >
              <button
                className="lesson-head"
                style={{ padding: 0 }}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {a === 0 ? (
                  <CircleCheck
                    size={18}
                    style={{ color: 'var(--ok)', flex: 'none' }}
                  />
                ) : (
                  <CircleX
                    size={18}
                    style={{ color: 'var(--bad)', flex: 'none' }}
                  />
                )}
                <span className="grow small">
                  <b>{i + 1}.</b> <Rich text={it.q.q} link={false} />
                </span>
              </button>
              {isOpen ? (
                <div className="stack-sm" style={{ marginTop: 12 }}>
                  <QuestionView item={it} selected={a} reveal />
                  {a === null && (
                    <span className="badge bad">Nezodpovězeno</span>
                  )}
                  <p className="small muted">
                    <Rich text={it.q.explain} />
                  </p>
                </div>
              ) : (
                a !== 0 && (
                  <p
                    className="small"
                    style={{ marginTop: 6, color: 'var(--ok)' }}
                  >
                    Správně: <Rich text={it.q.a[0]} />
                  </p>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
