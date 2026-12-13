import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  ExternalLink,
  Flame,
  GraduationCap,
  Layers,
  RotateCcw,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react';
import { QUESTIONS, SECTION_COUNT, TOPICS } from '../data';
import { EXAM_PASS, topicMastery } from '../lib/quiz';
import { EXAM_URL } from '../lib/terms';
import { dueCards, learnedIn, nextUnlearned, streak } from '../lib/stats';
import { useStore, type State } from '../lib/store';
import { InstallCard } from '../components/Pwa';
import {
  Bar,
  LEVEL_COLORS,
  Rich,
  Ring,
  TopicIcon,
  pct,
  plural,
} from '../components/ui';

interface Step {
  title: string;
  text: string;
  cta: string;
  href: string;
  external?: boolean;
}

function recommend(s: State): Step {
  const m = topicMastery(s);
  const learned = Object.keys(s.learned).length;
  const next = nextUnlearned(s);
  const last = s.exams[s.exams.length - 1];

  if (learned === 0 && m.unseen === m.total && next)
    return {
      title: 'Začni první lekcí',
      text: `${next.topic.title}: ${next.section.title}. Lekce jsou krátké – po přečtení si je označ jako zvládnuté.`,
      cta: 'Otevřít lekci',
      href: `#/uceni/${next.topic.id}?s=${next.section.id}`,
    };
  if (next && learned / SECTION_COUNT < 0.5)
    return {
      title: 'Pokračuj ve studiu',
      text: `Další na řadě: ${next.topic.title} – ${next.section.title}.`,
      cta: 'Pokračovat',
      href: `#/uceni/${next.topic.id}?s=${next.section.id}`,
    };
  if (m.wrong >= 5)
    return {
      title: `Oprav si ${m.wrong} chybných otázek`,
      text: 'Otázky, na které jsi naposledy odpověděl špatně. Nejrychlejší cesta ke zlepšení.',
      cta: 'Procvičit chyby',
      href: '#/trenink/hrat?mode=wrong&n=20',
    };
  if (m.unseen > m.total * 0.3)
    return {
      title: 'Projdi nové otázky',
      text: `Zbývá ${m.unseen} ${plural(m.unseen, 'otázka', 'otázky', 'otázek')}, které jsi ještě neviděl.`,
      cta: 'Trénovat',
      href: '#/trenink/hrat?mode=smart&n=15',
    };
  if (next)
    return {
      title: 'Dočti zbývající lekce',
      text: `${next.topic.title} – ${next.section.title}.`,
      cta: 'Pokračovat',
      href: `#/uceni/${next.topic.id}?s=${next.section.id}`,
    };
  if (!last || last.correct / last.total < 0.85)
    return {
      title: 'Vyzkoušej si test nanečisto',
      text: '40 otázek, 60 minut, hranice 75 %. Přesně jako ostrý test u ÚCL.',
      cta: 'Spustit test',
      href: '#/test',
    };
  return {
    title: 'Jsi připravený!',
    text: 'Poslední test jsi dal s rezervou. Ostrý test A1/A3 složíš zdarma na portálu ÚCL.',
    cta: 'Jít na zkoušku',
    href: EXAM_URL,
    external: true,
  };
}

export function Dashboard() {
  const s = useStore();
  const m = topicMastery(s);
  const learned = Object.keys(s.learned).length;
  const st = streak(s);
  const step = recommend(s);
  const due = dueCards(s).length;
  const last = s.exams[s.exams.length - 1];

  return (
    <div className="stack">
      <div className="card">
        <div className="hero">
          <Ring value={m.score} size={108}>
            <div>
              <b>{Math.round(m.score * 100)}</b>
              <span className="tiny muted"> %</span>
              <div className="tiny muted">připraven</div>
            </div>
          </Ring>
          <div className="grow stack-sm">
            <h1 style={{ fontSize: '1.35rem' }}>Příprava na test A1/A3</h1>
            <p className="small muted">
              Otázka je zvládnutá, když ji zodpovíš správně dvakrát po sobě.
            </p>
            {st > 0 && (
              <span className="badge warn" style={{ alignSelf: 'flex-start' }}>
                <Flame size={13} /> {st} {plural(st, 'den', 'dny', 'dní')} v
                řadě
              </span>
            )}
          </div>
        </div>
        <div className="hero-stats">
          <div className="stat">
            <b>
              {m.mastered}/{QUESTIONS.length}
            </b>
            <span>zvládnutých otázek</span>
          </div>
          <div className="stat">
            <b>
              {learned}/{SECTION_COUNT}
            </b>
            <span>prostudovaných lekcí</span>
          </div>
          <div className="stat">
            <b>{last ? pct(last.correct / last.total) : '–'}</b>
            <span>poslední test</span>
          </div>
        </div>
      </div>

      <a
        className="card click next-step"
        href={step.href}
        target={step.external ? '_blank' : undefined}
        rel={step.external ? 'noopener noreferrer' : undefined}
      >
        <div className="row" style={{ alignItems: 'flex-start' }}>
          <Sparkles size={22} style={{ flex: 'none', marginTop: 2 }} />
          <div className="grow stack-sm">
            <span className="tiny" style={{ opacity: 0.8, fontWeight: 700 }}>
              DOPORUČENÝ DALŠÍ KROK
            </span>
            <h2>{step.title}</h2>
            <p className="small muted">
              <Rich text={step.text} link={false} />
            </p>
            <span className="btn sm" style={{ alignSelf: 'flex-start' }}>
              {step.cta}{' '}
              {step.external ? (
                <ExternalLink size={16} />
              ) : (
                <ArrowRight size={16} />
              )}
            </span>
          </div>
        </div>
      </a>

      <InstallCard />

      <div className="grid-2">
        <a className="card click quick" href="#/trenink/hrat?mode=smart&n=10">
          <Zap size={22} />
          <b>Rychlý trénink</b>
          <span className="tiny muted">10 otázek na míru</span>
        </a>
        <a className="card click quick" href="#/test">
          <GraduationCap size={22} />
          <b>Test nanečisto</b>
          <span className="tiny muted">40 otázek · 60 min</span>
        </a>
        <a className="card click quick" href="#/karticky">
          <Layers size={22} />
          <b>Kartičky</b>
          <span className="tiny muted">
            {due > 0 ? `${due} k opakování` : 'vše zopakováno'}
          </span>
        </a>
        <a
          className="card click quick"
          href={m.wrong ? '#/trenink/hrat?mode=wrong&n=20' : '#/trenink'}
        >
          {m.wrong ? <RotateCcw size={22} /> : <Target size={22} />}
          <b>{m.wrong ? 'Chybné otázky' : 'Trénink'}</b>
          <span className="tiny muted">
            {m.wrong
              ? `${m.wrong} ${plural(m.wrong, 'otázka', 'otázky', 'otázek')} k opravě`
              : 'vyber si režim a témata'}
          </span>
        </a>
      </div>

      <div className="section-title">
        <h2>Témata</h2>
        <a className="small" href="#/pokrok">
          Podrobný pokrok
        </a>
      </div>
      <div className="stack-sm">
        {TOPICS.map((t) => {
          const tm = topicMastery(s, t.id);
          const l = learnedIn(s, t.id);
          return (
            <a key={t.id} className="card click" href={`#/uceni/${t.id}`}>
              <div className="topic-row">
                <TopicIcon topic={t} />
                <div className="grow stack-sm" style={{ gap: 6 }}>
                  <div className="row">
                    <b className="grow">{t.title}</b>
                    <span className="tiny muted">
                      <BookOpen
                        size={12}
                        style={{ verticalAlign: -1, marginRight: 3 }}
                      />
                      {l.done}/{l.total}
                    </span>
                  </div>
                  <Bar
                    size="thin"
                    total={tm.total}
                    segments={[
                      { value: tm.mastered, color: LEVEL_COLORS.mastered },
                      { value: tm.partial, color: LEVEL_COLORS.partial },
                      { value: tm.wrong, color: LEVEL_COLORS.wrong },
                    ]}
                  />
                </div>
                <ChevronRight size={18} className="muted" />
              </div>
            </a>
          );
        })}
      </div>
      <div className="legend">
        <span>
          <i style={{ background: LEVEL_COLORS.mastered }} />
          zvládnuté
        </span>
        <span>
          <i style={{ background: LEVEL_COLORS.partial }} />
          jednou správně
        </span>
        <span>
          <i style={{ background: LEVEL_COLORS.wrong }} />
          naposledy špatně
        </span>
        <span>
          <i style={{ background: 'var(--surface-2)' }} />
          neviděné
        </span>
      </div>

      <p className="tiny muted center" style={{ marginTop: 8 }}>
        Ostrý test: 40 otázek, 60 minut, úspěch od {pct(EXAM_PASS)} · zdarma na{' '}
        <a href={EXAM_URL} target="_blank" rel="noopener noreferrer">
          dron.caa.gov.cz
        </a>
      </p>
    </div>
  );
}
