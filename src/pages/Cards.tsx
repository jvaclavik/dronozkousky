import { Check, Layers, RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Bar, Rich, plural } from '../components/ui';
import { CARDS, TOPICS, topicById } from '../data';
import type { Flashcard, TopicId } from '../data/types';
import { shuffle } from '../lib/quiz';
import { cardBoxes, dueCards, relativeDue } from '../lib/stats';
import { getState, rateCard, useStore } from '../lib/store';

const SESSION = 20;

function buildDeck(topic: TopicId | null, all: boolean): Flashcard[] {
  const s = getState();
  const pool = (all ? CARDS : dueCards(s)).filter(
    (c) => !topic || c.topic === topic,
  );
  // nejdřív karty, které neumíš (přihrádka 0), pak nové, pak ostatní
  const rank = (c: Flashcard) => {
    const st = s.cards[c.id];
    if (!st) return 1;
    return st.box === 0 ? 0 : 2;
  };
  return shuffle(pool)
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, SESSION);
}

export function Cards() {
  const s = useStore();
  const [topic, setTopic] = useState<TopicId | null>(null);
  const [deck, setDeck] = useState<Flashcard[] | null>(null);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);

  const boxes = cardBoxes(s);
  const due = dueCards(s).filter((c) => !topic || c.topic === topic);
  const nextDue = Object.values(s.cards)
    .map((c) => c.due)
    .filter((d) => d > Date.now())
    .sort((a, b) => a - b)[0];

  const start = (all = false) => {
    setDeck(buildDeck(topic, all));
    setPos(0);
    setFlipped(false);
    setKnown(0);
  };

  const card = deck?.[pos];

  const rate = (ok: boolean) => {
    if (!card) return;
    rateCard(card.id, ok);
    if (ok) setKnown((k) => k + 1);
    setFlipped(false);
    setPos((p) => p + 1);
  };

  useEffect(() => {
    if (!card) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Enter') {
        setFlipped((f) => !f);
        e.preventDefault();
      } else if (flipped && (e.key === 'ArrowRight' || e.key === '2'))
        rate(true);
      else if (flipped && (e.key === 'ArrowLeft' || e.key === '1')) rate(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // ───── běžící balíček ─────
  if (deck && card) {
    const t = topicById(card.topic);
    return (
      <div className="stack">
        <div className="quiz-top">
          <button
            className="icon-btn"
            onClick={() => setDeck(null)}
            aria-label="Ukončit"
          >
            <X size={22} />
          </button>
          <div className="grow">
            <Bar
              total={deck.length}
              segments={[{ value: pos, color: 'var(--primary)' }]}
            />
          </div>
          <span className="small muted">
            {pos + 1}/{deck.length}
          </span>
        </div>

        <div
          key={card.id}
          className={`flash ${flipped ? 'flipped' : ''}`}
          onClick={() => setFlipped(!flipped)}
          role="button"
          aria-label="Otočit kartičku"
        >
          <div className="flash-inner">
            <div className="card flash-face">
              {t && <span className="badge">{t.title}</span>}
              <div className="flash-text">
                <Rich text={card.front} />
              </div>
              <span className="tiny muted">Klepni pro otočení</span>
            </div>
            <div className="card flash-face flash-back">
              <span className="small muted">
                <Rich text={card.front} />
              </span>
              <div className="flash-text">
                <Rich text={card.back} />
              </div>
            </div>
          </div>
        </div>

        {flipped ? (
          <div className="grid-2">
            <button className="btn" onClick={() => rate(false)}>
              <X size={18} style={{ color: 'var(--bad)' }} /> Nevěděl jsem
            </button>
            <button className="btn primary" onClick={() => rate(true)}>
              <Check size={18} /> Věděl jsem
            </button>
          </div>
        ) : (
          <button className="btn block" onClick={() => setFlipped(true)}>
            Ukázat odpověď <span className="kbd">mezerník</span>
          </button>
        )}
        <p className="tiny muted center">
          Kartičky, které víš, se ti budou vracet v delších intervalech – ty,
          které nevíš, hned znovu.
        </p>
      </div>
    );
  }

  // ───── konec balíčku ─────
  if (deck && !card) {
    return (
      <div className="stack">
        <div className="card result-hero pass">
          <Layers size={36} style={{ color: 'var(--ok)' }} />
          <h2>Balíček hotový</h2>
          <p className="muted">
            Věděl jsi {known} z {deck.length}.
          </p>
        </div>
        <div className="grid-2 collapse">
          {due.length > 0 && (
            <button className="btn primary" onClick={() => start()}>
              Další kartičky ({due.length})
            </button>
          )}
          <button className="btn" onClick={() => setDeck(null)}>
            Zpět
          </button>
        </div>
      </div>
    );
  }

  // ───── výběr ─────
  return (
    <div className="stack">
      <div className="page-head">
        <h1>Kartičky</h1>
        <p className="muted">
          Rychlé opakování čísel, pojmů a zkratek. Otoč kartičku, ohodnoť se a
          aplikace si pamatuje, co už umíš.
        </p>
      </div>

      <div className="card stack-sm">
        <div className="boxes" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          <div>
            <b>{boxes.fresh}</b>
            <span>nové</span>
          </div>
          <div>
            <b style={{ color: 'var(--bad)' }}>{boxes.again}</b>
            <span>nevím</span>
          </div>
          <div>
            <b style={{ color: 'var(--partial)' }}>{boxes.learning}</b>
            <span>učím se</span>
          </div>
          <div>
            <b style={{ color: 'var(--ok)' }}>{boxes.known}</b>
            <span>umím</span>
          </div>
        </div>
        <Bar
          total={CARDS.length}
          segments={[
            { value: boxes.known, color: 'var(--ok)' },
            { value: boxes.learning, color: 'var(--partial)' },
            { value: boxes.again, color: 'var(--bad)' },
          ]}
        />
      </div>

      <div className="section-title">
        <h2>Téma</h2>
      </div>
      <div className="row-wrap">
        <button
          className={`chip ${topic === null ? 'on' : ''}`}
          onClick={() => setTopic(null)}
        >
          Vše
        </button>
        {TOPICS.filter((t) => CARDS.some((c) => c.topic === t.id)).map((t) => (
          <button
            key={t.id}
            className={`chip ${topic === t.id ? 'on' : ''}`}
            onClick={() => setTopic(t.id)}
          >
            {t.title}
          </button>
        ))}
      </div>

      {due.length > 0 ? (
        <button className="btn primary block" onClick={() => start()}>
          <Layers size={18} /> Opakovat {Math.min(due.length, SESSION)}{' '}
          {plural(
            Math.min(due.length, SESSION),
            'kartičku',
            'kartičky',
            'kartiček',
          )}
        </button>
      ) : (
        <div className="card empty">
          <Check size={32} style={{ color: 'var(--ok)' }} />
          <b>Vše zopakováno</b>
          <p className="small">
            {nextDue
              ? `Další kartičky budou připravené ${relativeDue(nextDue)}.`
              : 'V tomto tématu teď nic k opakování není.'}
          </p>
        </div>
      )}
      <button className="btn" onClick={() => start(true)}>
        <RotateCcw size={16} /> Projít všechny znovu (bez ohledu na plán)
      </button>
    </div>
  );
}
