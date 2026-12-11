import { Trash2 } from 'lucide-react';
import { TOPICS } from '../data';
import { EXAM_PASS, topicMastery } from '../lib/quiz';
import { accuracy, learnedIn, streak } from '../lib/stats';
import { resetAll, resetPart, today, useStore } from '../lib/store';
import { Bar, LEVEL_COLORS, TopicIcon, pct } from '../components/ui';

export function Stats() {
  const s = useStore();
  const m = topicMastery(s);
  const acc = accuracy(s);
  const exams = s.exams.slice(-14);
  const answeredTotal = Object.values(s.q).reduce((n, x) => n + x.seen, 0);

  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - i));
    return { key: today(d), label: d.getDate(), n: s.days[today(d)] ?? 0 };
  });
  const maxDay = Math.max(1, ...days.map((d) => d.n));

  const confirmReset = (label: string, fn: () => void) => {
    if (confirm(`Opravdu smazat ${label}? Tuto akci nelze vrátit.`)) fn();
  };

  return (
    <div className="stack">
      <div className="page-head">
        <h1>Pokrok</h1>
        <p className="muted">
          Vše se ukládá jen v tomto prohlížeči (localStorage).
        </p>
      </div>

      <div className="hero-stats" style={{ marginTop: 0 }}>
        <div className="stat card flat">
          <b>{pct(m.score)}</b>
          <span>připravenost</span>
        </div>
        <div className="stat card flat">
          <b>{acc === null ? '–' : pct(acc)}</b>
          <span>úspěšnost odpovědí</span>
        </div>
        <div className="stat card flat">
          <b>{streak(s)}</b>
          <span>dní v řadě</span>
        </div>
      </div>

      <div className="card stack-sm">
        <div className="row">
          <h3 className="grow">Otázky</h3>
          <span className="small muted">{answeredTotal} odpovědí celkem</span>
        </div>
        <Bar
          size="thick"
          total={m.total}
          segments={[
            { value: m.mastered, color: LEVEL_COLORS.mastered },
            { value: m.partial, color: LEVEL_COLORS.partial },
            { value: m.wrong, color: LEVEL_COLORS.wrong },
          ]}
        />
        <div className="legend">
          <span>
            <i style={{ background: LEVEL_COLORS.mastered }} />
            zvládnuté {m.mastered}
          </span>
          <span>
            <i style={{ background: LEVEL_COLORS.partial }} />
            jednou správně {m.partial}
          </span>
          <span>
            <i style={{ background: LEVEL_COLORS.wrong }} />
            naposledy špatně {m.wrong}
          </span>
          <span>
            <i style={{ background: 'var(--surface-2)' }} />
            neviděné {m.unseen}
          </span>
        </div>
      </div>

      <div className="section-title">
        <h2>Podle témat</h2>
      </div>
      <div className="stack-sm">
        {TOPICS.map((t) => {
          const tm = topicMastery(s, t.id);
          const l = learnedIn(s, t.id);
          const a = accuracy(s, t.id);
          return (
            <a
              key={t.id}
              className="card click"
              href={`#/uceni/${t.id}`}
              style={{ padding: 14 }}
            >
              <div className="topic-row">
                <TopicIcon topic={t} />
                <div className="grow stack-sm" style={{ gap: 6 }}>
                  <div className="row">
                    <b className="grow small">{t.title}</b>
                    <span className="tiny muted">
                      {a === null ? 'bez odpovědí' : `úspěšnost ${pct(a)}`}
                    </span>
                  </div>
                  <Bar
                    total={tm.total}
                    segments={[
                      { value: tm.mastered, color: LEVEL_COLORS.mastered },
                      { value: tm.partial, color: LEVEL_COLORS.partial },
                      { value: tm.wrong, color: LEVEL_COLORS.wrong },
                    ]}
                  />
                  <span className="tiny muted">
                    lekce {l.done}/{l.total} · zvládnuto {tm.mastered}/
                    {tm.total} otázek
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>

      <div className="card stack-sm">
        <h3>Testy nanečisto</h3>
        {exams.length === 0 ? (
          <p className="small muted">
            Zatím žádný test. <a href="#/test">Spustit první</a>
          </p>
        ) : (
          <>
            <div className="plot">
              <div
                className="plot-line"
                style={{ bottom: `${EXAM_PASS * 100}%` }}
              />
              {exams.map((e) => (
                <div
                  key={e.id}
                  className={`col ${e.passed ? 'pass' : 'fail'}`}
                  style={{ height: `${(e.correct / e.total) * 100}%` }}
                  title={`${e.correct}/${e.total}`}
                />
              ))}
            </div>
            <div className="plot-labels">
              {exams.map((e) => (
                <span key={e.id}>
                  {Math.round((e.correct / e.total) * 100)}
                </span>
              ))}
            </div>
            <p className="tiny muted">
              Čárkovaná čára = hranice úspěchu {pct(EXAM_PASS)}
            </p>
          </>
        )}
      </div>

      <div className="card stack-sm">
        <h3>Aktivita za 14 dní</h3>
        <div className="plot">
          {days.map((d) => (
            <div
              key={d.key}
              className="col"
              style={{
                height: `${Math.max(2, (d.n / maxDay) * 100)}%`,
                opacity: d.n ? 1 : 0.25,
              }}
              title={`${d.n} odpovědí`}
            />
          ))}
        </div>
        <div className="plot-labels">
          {days.map((d) => (
            <span key={d.key}>{d.label}</span>
          ))}
        </div>
      </div>

      <div className="card stack-sm">
        <h3>Smazat data</h3>
        <p className="small muted">
          Hodí se, pokud chceš začít znovu nebo si ověřit znalosti „načisto".
        </p>
        <div className="row-wrap">
          <button
            className="btn sm"
            onClick={() =>
              confirmReset('prostudované lekce', () => resetPart('learned'))
            }
          >
            Lekce
          </button>
          <button
            className="btn sm"
            onClick={() =>
              confirmReset('statistiky otázek', () => resetPart('q'))
            }
          >
            Otázky
          </button>
          <button
            className="btn sm"
            onClick={() =>
              confirmReset('pokrok v kartičkách', () => resetPart('cards'))
            }
          >
            Kartičky
          </button>
          <button
            className="btn sm"
            onClick={() =>
              confirmReset('historii testů', () => resetPart('exams'))
            }
          >
            Testy
          </button>
          <button
            className="btn sm danger"
            onClick={() => confirmReset('veškerý pokrok', resetAll)}
          >
            <Trash2 size={14} /> Vše
          </button>
        </div>
      </div>
    </div>
  );
}
