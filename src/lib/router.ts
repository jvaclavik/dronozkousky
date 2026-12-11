import { useSyncExternalStore } from 'react';

const read = () => window.location.hash.replace(/^#/, '') || '/';

export function useRoute(): string[] {
  const path = useSyncExternalStore((cb) => {
    window.addEventListener('hashchange', cb);
    return () => window.removeEventListener('hashchange', cb);
  }, read);
  return path.split('?')[0].split('/').filter(Boolean);
}

export function useQuery(): URLSearchParams {
  const path = useSyncExternalStore((cb) => {
    window.addEventListener('hashchange', cb);
    return () => window.removeEventListener('hashchange', cb);
  }, read);
  return new URLSearchParams(path.split('?')[1] ?? '');
}

export function go(path: string) {
  window.location.hash = path;
  window.scrollTo({ top: 0 });
}
