import { ChevronRight, ScrollText } from 'lucide-react';
import { QUESTIONS, SECTION_COUNT, TOPICS } from '../data';
import { topicMastery } from '../lib/quiz';
import { learnedIn } from '../lib/stats';
import { useStore } from '../lib/store';
import { Bar, Rich, TopicIcon, pct } from '../components/ui';

export function Learn() {
  const s = useStore();
  const learned = Object.keys(s.learned).length;
  return (
    <div className="stack">
      <div className="page-head">
        <h1>Učení</h1>
        <p className="muted">
          <Rich text="9 témat podle osnovy EASA – stejné oblasti, ze kterých se skládá test ÚCL. Lekce si po přečtení označ jako zvládnuté." />
        </p>
      </div>

      <div className="card flat">
        <div className="row">
          <div className="grow stack-sm">
            <b>Prostudováno</b>
            <Bar
              total={SECTION_COUNT}
              segments={[{ value: learned, color: 'var(--ok)' }]}
            />
          </div>
          <b style={{ fontSize: '1.2rem' }}>
            {learned}/{SECTION_COUNT}
          </b>
        </div>
      </div>

      <a className="card click" href="#/tahak">
        <div className="topic-row">
          <div
            className="topic-icon"
            style={{ background: 'linear-gradient(135deg,#f59e0b,#ea580c)' }}
          >
            <ScrollText size={22} />
          </div>
          <div className="grow">
            <b>Tahák na jedné stránce</b>
            <p className="small muted">
              Všechna čísla, zkratky a pravidla, která musíš znát nazpaměť.
            </p>
          </div>
          <ChevronRight size={18} className="muted" />
        </div>
      </a>

      <div className="stack-sm">
        {TOPICS.map((t, i) => {
          const l = learnedIn(s, t.id);
          const tm = topicMastery(s, t.id);
          const qn = QUESTIONS.filter((q) => q.topic === t.id).length;
          return (
            <a key={t.id} className="card click" href={`#/uceni/${t.id}`}>
              <div className="topic-row" style={{ alignItems: 'flex-start' }}>
                <TopicIcon topic={t} />
                <div className="grow stack-sm" style={{ gap: 6 }}>
                  <div>
                    <span className="tiny muted">
                      {i + 1}. <Rich text={t.syllabus} link={false} />
                    </span>
                    <div>
                      <b>
                        <Rich text={t.title} link={false} />
                      </b>
                    </div>
                  </div>
                  <p className="small muted">
                    <Rich text={t.short} link={false} />
                  </p>
                  <div className="row-wrap">
                    <span className={`badge ${l.done === l.total ? 'ok' : ''}`}>
                      Lekce {l.done}/{l.total}
                    </span>
                    <span className="badge">{qn} otázek</span>
                    {tm.mastered > 0 && (
                      <span className="badge blue">
                        zvládnuto {pct(tm.mastered / tm.total)}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight size={18} className="muted" />
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
