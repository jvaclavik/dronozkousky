import {
  Brain,
  ClipboardCheck,
  Cpu,
  EyeOff,
  FileCheck,
  Lightbulb,
  Lock,
  Map,
  Scale,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  type LucideIcon,
} from 'lucide-react';
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import type { Block, Topic } from '../data/types';
import { splitTerms, type Piece } from '../lib/terms';
import { ClassMap } from './ClassMap';

const TOPIC_ICONS: Record<string, LucideIcon> = {
  scale: Scale,
  cpu: Cpu,
  map: Map,
  'shield-check': ShieldCheck,
  'clipboard-check': ClipboardCheck,
  brain: Brain,
  'eye-off': EyeOff,
  'file-check': FileCheck,
  lock: Lock,
};

export function TopicIcon({
  topic,
  size = 'md',
}: {
  topic: Topic;
  size?: 'md' | 'lg';
}) {
  const Icon = TOPIC_ICONS[topic.icon] ?? Sparkles;
  return (
    <div
      className={`topic-icon ${size === 'lg' ? 'lg' : ''}`}
      style={{ background: topic.color }}
    >
      <Icon size={size === 'lg' ? 28 : 22} strokeWidth={2.2} />
    </div>
  );
}

function Abbr({ title, children }: { title: string; children: string }) {
  const ref = useRef<HTMLElement>(null);
  const touch = useRef(false);
  const [tip, setTip] = useState<{
    top: number;
    left: number | 'auto';
    right: number | 'auto';
    above: boolean;
  } | null>(null);

  useEffect(() => {
    if (!tip) return;
    const close = (e: Event) => {
      if (e.target instanceof Node && ref.current?.contains(e.target)) return;
      setTip(null);
    };
    window.addEventListener('pointerdown', close);
    window.addEventListener('scroll', close, true);
    return () => {
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [tip]);

  return (
    <abbr
      ref={ref}
      title={title}
      onPointerDown={(e) => {
        touch.current = e.pointerType === 'touch';
      }}
      onClick={(e) => {
        if (!touch.current || !ref.current) return;
        e.preventDefault();
        e.stopPropagation();
        setTip((cur) => {
          if (cur) return null;
          const r = ref.current!.getBoundingClientRect();
          const alignEnd = r.left + r.width / 2 > window.innerWidth / 2;
          const spaceBelow = window.innerHeight - r.bottom;
          return {
            top:
              spaceBelow < 88 && r.top > spaceBelow ? r.top - 8 : r.bottom + 8,
            left: alignEnd ? 'auto' : Math.max(12, r.left),
            right: alignEnd
              ? Math.max(12, window.innerWidth - r.right)
              : 'auto',
            above: spaceBelow < 88 && r.top > spaceBelow,
          };
        });
      }}
    >
      {children}
      {tip &&
        createPortal(
          <span
            className="abbr-pop"
            role="tooltip"
            style={{
              top: tip.top,
              left: tip.left,
              right: tip.right,
              transform: tip.above ? 'translateY(-100%)' : undefined,
            }}
          >
            {title}
          </span>,
          document.body,
        )}
    </abbr>
  );
}

function Pieces({ pieces }: { pieces: Piece[] }) {
  return (
    <>
      {pieces.map((p, i) => {
        if (p.type === 'abbr')
          return (
            <Abbr key={i} title={p.title!}>
              {p.text}
            </Abbr>
          );
        if (p.type === 'link')
          return (
            <a
              key={i}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {p.text}
            </a>
          );
        return <Fragment key={i}>{p.text}</Fragment>;
      })}
    </>
  );
}

/** Tučný text, zkratky s původním významem a odkazy na úřední weby. */
export function Rich({
  text,
  link = true,
}: {
  text: string;
  /** Uvnitř odkazu nesaď další odkaz. */
  link?: boolean;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.startsWith('**') && p.endsWith('**');
        const body = bold ? p.slice(2, -2) : p;
        const nodes = <Pieces pieces={splitTerms(body, link)} />;
        return bold ? (
          <strong key={i}>{nodes}</strong>
        ) : (
          <Fragment key={i}>{nodes}</Fragment>
        );
      })}
    </>
  );
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <Rich text={b.text} />
              </p>
            );
          case 'list':
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>
                    <Rich text={it} />
                  </li>
                ))}
              </ul>
            );
          case 'steps':
            return (
              <ol key={i} className="steps">
                {b.items.map((it, j) => (
                  <li key={j}>
                    <span>
                      <Rich text={it} />
                    </span>
                  </li>
                ))}
              </ol>
            );
          case 'tip':
            return (
              <div key={i} className="callout tip">
                <Lightbulb size={18} />
                <div>
                  <Rich text={b.text} />
                </div>
              </div>
            );
          case 'warn':
            return (
              <div key={i} className="callout warn">
                <TriangleAlert size={18} />
                <div>
                  <Rich text={b.text} />
                </div>
              </div>
            );
          case 'key':
            return (
              <div key={i} className="callout key">
                <div className="key-title">
                  <Sparkles size={16} /> {b.title ?? 'Zapamatuj si'}
                </div>
                <ul>
                  {b.items.map((it, j) => (
                    <li key={j}>
                      <Rich text={it} />
                    </li>
                  ))}
                </ul>
              </div>
            );
          case 'classmap':
            return <ClassMap key={i} />;
          case 'table':
            return (
              <div key={i} className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {b.head.map((h, j) => (
                        <th key={j}>
                          <Rich text={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, j) => (
                      <tr key={j}>
                        {r.map((c, k) => (
                          <td key={k}>
                            <Rich text={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </>
  );
}

export interface Segment {
  value: number;
  color: string;
}

export function Bar({
  segments,
  total,
  size,
}: {
  segments: Segment[];
  total: number;
  size?: 'thin' | 'thick';
}) {
  return (
    <div className={`bar ${size ?? ''}`}>
      {segments.map((s, i) => (
        <span
          key={i}
          style={{
            width: `${total ? (s.value / total) * 100 : 0}%`,
            background: s.color,
          }}
        />
      ))}
    </div>
  );
}

export function Ring({
  value,
  size = 112,
  stroke = 10,
  color = 'var(--primary)',
  children,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  children?: ReactNode;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <div className="ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--surface-2)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          opacity={v > 0 ? 1 : 0}
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div className="ring-label">{children}</div>
    </div>
  );
}

export const LEVEL_COLORS = {
  mastered: 'var(--ok)',
  partial: 'var(--partial)',
  wrong: 'var(--bad)',
};

export const pct = (v: number) => `${Math.round(v * 100)} %`;

/** Česká slovní forma podle počtu: 1 otázka, 2 otázky, 5 otázek. */
export function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return few;
  return many;
}
