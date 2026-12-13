import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Target,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Bar, Blocks, LEVEL_COLORS, Rich, TopicIcon } from '../components/ui';
import { QUESTIONS, TOPICS, topicById } from '../data';
import { topicMastery } from '../lib/quiz';
import { go, useQuery } from '../lib/router';
import { setTopicLearned, toggleLearned, useStore } from '../lib/store';

export function TopicPage({ id }: { id: string }) {
  const s = useStore();
  const query = useQuery();
  const topic = topicById(id);
  const firstOpen =
    query.get('s') ?? topic?.sections.find((x) => !s.learned[x.id])?.id ?? null;
  const [open, setOpen] = useState<string | null>(firstOpen);
  const refs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    const target = query.get('s');
    if (target) {
      setOpen(target);
      setTimeout(
        () =>
          refs.current[target]?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          }),
        50,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!topic) return <p>Téma nenalezeno.</p>;

  const idx = TOPICS.findIndex((t) => t.id === topic.id);
  const nextTopic = TOPICS[idx + 1];
  const done = topic.sections.filter((x) => s.learned[x.id]).length;
  const all = done === topic.sections.length;
  const tm = topicMastery(s, topic.id);
  const qn = QUESTIONS.filter((q) => q.topic === topic.id).length;

  const openSection = (sid: string | null) => {
    setOpen(sid);
    if (sid)
      setTimeout(
        () =>
          refs.current[sid]?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          }),
        30,
      );
  };

  const finishSection = (i: number) => {
    toggleLearned(topic.sections[i].id, true);
    const next = topic.sections[i + 1];
    openSection(next ? next.id : null);
  };

  return (
    <div className="stack">
      <a
        className="btn ghost sm"
        href="#/uceni"
        style={{ alignSelf: 'flex-start' }}
      >
        <ArrowLeft size={16} /> Všechna témata
      </a>

      <div className="row" style={{ alignItems: 'flex-start', gap: 14 }}>
        <TopicIcon topic={topic} size="lg" />
        <div className="grow stack-sm">
          <span className="tiny muted">
            Téma {idx + 1} z {TOPICS.length} · <Rich text={topic.syllabus} />
          </span>
          <h1>
            <Rich text={topic.title} />
          </h1>
          <p className="small muted">
            <Rich text={topic.short} />
          </p>
        </div>
      </div>

      <div className="card flat stack-sm">
        <div className="row">
          <span className="small grow">
            Lekce{' '}
            <b>
              {done}/{topic.sections.length}
            </b>
          </span>
          <span className="small">
            Otázky zvládnuto{' '}
            <b>
              {tm.mastered}/{tm.total}
            </b>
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
      </div>

      <div className="stack-sm">
        {topic.sections.map((sec, i) => {
          const isOpen = open === sec.id;
          const learned = !!s.learned[sec.id];
          return (
            <div
              key={sec.id}
              className="card lesson"
              ref={(el) => {
                refs.current[sec.id] = el;
              }}
              style={{ scrollMarginTop: 80 }}
            >
              <button
                className="lesson-head"
                onClick={() => openSection(isOpen ? null : sec.id)}
                aria-expanded={isOpen}
              >
                <span className={`lesson-num ${learned ? 'done' : ''}`}>
                  {learned ? <Check size={16} strokeWidth={3} /> : i + 1}
                </span>
                <b className="grow">
                  <Rich text={sec.title} link={false} />
                </b>
                {isOpen ? (
                  <ChevronUp size={18} className="muted" />
                ) : (
                  <ChevronDown size={18} className="muted" />
                )}
              </button>
              {isOpen && (
                <div className="lesson-body">
                  <Blocks blocks={sec.blocks} />
                  <div className="learned-toggle">
                    {learned ? (
                      <>
                        <span className="badge ok">
                          <Check size={13} /> Zvládnuto
                        </span>
                        <span className="grow" />
                        <button
                          className="btn ghost sm"
                          onClick={() => toggleLearned(sec.id, false)}
                        >
                          Zrušit
                        </button>
                        {topic.sections[i + 1] && (
                          <button
                            className="btn sm"
                            onClick={() =>
                              openSection(topic.sections[i + 1].id)
                            }
                          >
                            Další <ArrowRight size={15} />
                          </button>
                        )}
                      </>
                    ) : (
                      <button
                        className="btn primary block"
                        onClick={() => finishSection(i)}
                      >
                        <Check size={18} /> Umím to
                        {topic.sections[i + 1] ? ' – další lekce' : ''}
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card stack-sm">
        <h2>{all ? 'Téma máš prostudované' : 'Ověř si, co víš'}</h2>
        <p className="small muted">
          {qn} otázek z tohoto tématu. Trénink ti dává přednost otázkám, které
          ještě neumíš.
        </p>
        <div className="row-wrap" style={{ marginTop: 6 }}>
          <button
            className="btn primary"
            onClick={() =>
              go(`/trenink/hrat?mode=smart&topics=${topic.id}&n=10`)
            }
          >
            <Target size={18} /> Procvičit 10 otázek
          </button>
          {!all && (
            <button
              className="btn"
              onClick={() =>
                setTopicLearned(
                  topic.sections.map((x) => x.id),
                  true,
                )
              }
            >
              Označit vše jako zvládnuté
            </button>
          )}
        </div>
      </div>

      {nextTopic && (
        <a className="card click" href={`#/uceni/${nextTopic.id}`}>
          <div className="topic-row">
            <TopicIcon topic={nextTopic} />
            <div className="grow">
              <span className="tiny muted">Další téma</span>
              <div>
                <b>{nextTopic.title}</b>
              </div>
            </div>
            <ArrowRight size={18} className="muted" />
          </div>
        </a>
      )}
    </div>
  );
}
