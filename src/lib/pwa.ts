import { useSyncExternalStore } from 'react';

// Chrome/Edge/Android only; not in the DOM typings.
interface InstallPromptEvent extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export interface PwaState {
  /** A new version is downloaded and waits for the user to reload. */
  update: boolean;
  /** The app was just saved for offline use for the first time. */
  offlineReady: boolean;
  /** The browser can show its own install dialog. */
  canInstall: boolean;
  /** Running from the home screen / as an installed app. */
  standalone: boolean;
  /** iPhone or iPad, where installing is a manual step in the share menu. */
  ios: boolean;
}

const HIDE_KEY = 'dronozkousky:install-hidden';

const standaloneQuery = window.matchMedia('(display-mode: standalone)');

function isStandalone() {
  return (
    standaloneQuery.matches ||
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

let state: PwaState = {
  update: false,
  offlineReady: false,
  canInstall: false,
  standalone: isStandalone(),
  ios:
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
};
const listeners = new Set<() => void>();

function set(patch: Partial<PwaState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

export function usePwa() {
  return useSyncExternalStore(subscribe, () => state);
}

let waiting: ServiceWorker | null = null;
let installEvent: InstallPromptEvent | null = null;
let reloadOnControllerChange = false;

export function initPwa() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installEvent = e as InstallPromptEvent;
    set({ canInstall: true });
  });
  window.addEventListener('appinstalled', () => {
    installEvent = null;
    set({ canInstall: false });
  });
  standaloneQuery.addEventListener('change', () =>
    set({ standalone: isStandalone() }),
  );

  if (state.standalone) {
    // Ask the browser not to evict saved progress under storage pressure.
    navigator.storage?.persist?.().catch(() => {});
  }

  // In dev the files change all the time; the worker only ships in builds.
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloadOnControllerChange) window.location.reload();
  });

  navigator.serviceWorker
    .register('./sw.js')
    .then((reg) => {
      const track = (sw: ServiceWorker | null) => {
        sw?.addEventListener('statechange', () => {
          if (sw.state !== 'installed') return;
          if (navigator.serviceWorker.controller) {
            waiting = sw;
            set({ update: true });
          } else {
            set({ offlineReady: true });
          }
        });
      };
      if (reg.waiting && navigator.serviceWorker.controller) {
        waiting = reg.waiting;
        set({ update: true });
      }
      track(reg.installing);
      reg.addEventListener('updatefound', () => track(reg.installing));

      // An installed app can stay open for days; check for a new version
      // whenever it comes back to the foreground.
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible')
          reg.update().catch(() => {});
      });
    })
    .catch((err) => console.warn('Service worker registration failed', err));
}

/** Switch to the downloaded version; the page reloads once it takes over. */
export function applyUpdate() {
  if (!waiting) return;
  reloadOnControllerChange = true;
  waiting.postMessage('skip-waiting');
}

export function dismissOfflineReady() {
  set({ offlineReady: false });
}

export async function promptInstall() {
  const e = installEvent;
  if (!e) return;
  await e.prompt();
  await e.userChoice;
  installEvent = null;
  set({ canInstall: false });
}

export function useInstallHidden() {
  return useSyncExternalStore(subscribe, () =>
    Boolean(localStorage.getItem(HIDE_KEY)),
  );
}

export function hideInstall() {
  localStorage.setItem(HIDE_KEY, '1');
  listeners.forEach((l) => l());
}
