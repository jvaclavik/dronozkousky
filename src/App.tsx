import {
  BookOpen,
  ChartColumn,
  GraduationCap,
  House,
  Layers,
  ScrollText,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { useEffect } from 'react';
import { PwaToast } from './components/Pwa';
import { useRoute } from './lib/router';
import { Cards } from './pages/Cards';
import { CheatSheet } from './pages/CheatSheet';
import { Dashboard } from './pages/Dashboard';
import { Exam } from './pages/Exam';
import { Learn } from './pages/Learn';
import { Practice } from './pages/Practice';
import { Quiz } from './pages/Quiz';
import { Stats } from './pages/Stats';
import { TopicPage } from './pages/TopicPage';

interface NavItem {
  path: string;
  label: string;
  icon: LucideIcon;
  desktopOnly?: boolean;
}

const NAV: NavItem[] = [
  { path: '', label: 'Přehled', icon: House },
  { path: 'uceni', label: 'Učení', icon: BookOpen },
  { path: 'trenink', label: 'Trénink', icon: Target },
  { path: 'karticky', label: 'Kartičky', icon: Layers },
  { path: 'test', label: 'Test', icon: GraduationCap },
  { path: 'pokrok', label: 'Pokrok', icon: ChartColumn, desktopOnly: true },
  { path: 'tahak', label: 'Tahák', icon: ScrollText, desktopOnly: true },
];

function Logo() {
  return (
    <a className="brand" href="#/">
      <span className="brand-logo">
        <svg viewBox="0 0 64 64" width="22" height="22" aria-hidden>
          <g fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round">
            <circle cx="16" cy="16" r="8" />
            <circle cx="48" cy="16" r="8" />
            <circle cx="16" cy="48" r="8" />
            <circle cx="48" cy="48" r="8" />
            <path d="M22 22l6 6M42 22l-6 6M22 42l6-6M42 42l-6-6" />
          </g>
          <rect x="25" y="25" width="14" height="14" rx="4" fill="#fff" />
        </svg>
      </span>
      <span>
        Dronozkoušky
        <small>Příprava na test A1/A3</small>
      </span>
    </a>
  );
}

export function App() {
  const route = useRoute();
  const [root, sub] = route;

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [root, sub]);

  let page;
  switch (root) {
    case undefined:
      page = <Dashboard />;
      break;
    case 'uceni':
      page = sub ? <TopicPage key={sub} id={sub} /> : <Learn />;
      break;
    case 'trenink':
      page = sub === 'hrat' ? <Quiz /> : <Practice />;
      break;
    case 'karticky':
      page = <Cards />;
      break;
    case 'test':
      page = <Exam />;
      break;
    case 'pokrok':
      page = <Stats />;
      break;
    case 'tahak':
      page = <CheatSheet />;
      break;
    default:
      page = <Dashboard />;
  }

  return (
    <div className="app">
      <header className="topbar">
        <Logo />
        <span className="topbar-spacer" />
        <a className="icon-btn" href="#/tahak" title="Tahák" aria-label="Tahák">
          <ScrollText size={20} />
        </a>
        <a
          className="icon-btn"
          href="#/pokrok"
          title="Pokrok"
          aria-label="Pokrok"
        >
          <ChartColumn size={20} />
        </a>
      </header>
      <nav className="nav" aria-label="Hlavní navigace">
        <Logo />
        {NAV.map((n) => {
          const active = (root ?? '') === n.path;
          return (
            <a
              key={n.path}
              href={`#/${n.path}`}
              className={`${active ? 'active' : ''} ${n.desktopOnly ? 'desktop-only' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              <n.icon size={22} strokeWidth={active ? 2.4 : 2} />
              <span>{n.label}</span>
            </a>
          );
        })}
      </nav>
      <main className="main">{page}</main>
      <PwaToast />
    </div>
  );
}
