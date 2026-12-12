import { CircleCheck, Download, RefreshCw, Share, X } from 'lucide-react';
import { useEffect } from 'react';
import {
  applyUpdate,
  dismissOfflineReady,
  hideInstall,
  promptInstall,
  useInstallHidden,
  usePwa,
} from '../lib/pwa';

/** Global notice: a new version is ready, or the app was saved offline. */
export function PwaToast() {
  const pwa = usePwa();

  useEffect(() => {
    if (!pwa.offlineReady) return;
    const t = setTimeout(dismissOfflineReady, 8000);
    return () => clearTimeout(t);
  }, [pwa.offlineReady]);

  if (pwa.update)
    return (
      <div className="toast no-print" role="status">
        <RefreshCw size={18} style={{ flex: 'none' }} />
        <span className="grow">
          Je tu nová verze. Pokrok ani rozdělaný test se neztratí.
        </span>
        <button className="btn sm primary" onClick={applyUpdate}>
          Aktualizovat
        </button>
      </div>
    );

  if (pwa.offlineReady)
    return (
      <div className="toast no-print" role="status">
        <CircleCheck size={18} style={{ flex: 'none' }} />
        <span className="grow">Aplikace je uložená a funguje i offline.</span>
        <button
          className="icon-btn"
          aria-label="Zavřít"
          onClick={dismissOfflineReady}
        >
          <X size={18} />
        </button>
      </div>
    );

  return null;
}

/** Dashboard card that offers installing the app to the home screen. */
export function InstallCard() {
  const pwa = usePwa();
  const hidden = useInstallHidden();
  if (pwa.standalone || hidden || !(pwa.canInstall || pwa.ios)) return null;

  return (
    <div className="card install no-print">
      <img src="./icons/icon-192.png" alt="" width={44} height={44} />
      <div className="grow stack-sm">
        <b>Nainstaluj si aplikaci</b>
        <p className="small muted">
          Spustíš ji z plochy jako běžnou aplikaci a funguje i bez internetu.
        </p>
        {pwa.canInstall ? (
          <button
            className="btn sm primary"
            style={{ alignSelf: 'flex-start' }}
            onClick={promptInstall}
          >
            <Download size={16} /> Nainstalovat
          </button>
        ) : (
          <>
            <p className="small">
              Klepni na <Share size={14} style={{ verticalAlign: -2 }} />{' '}
              <b>Sdílet</b> a vyber <b>Přidat na plochu</b>.
            </p>
            <p className="tiny muted">
              Aplikace na ploše má na iPhonu vlastní úložiště a pokrok ze Safari
              se do ní nepřenese. Nejlepší je ji přidat hned na začátku.
            </p>
          </>
        )}
      </div>
      <button
        className="icon-btn"
        aria-label="Skrýt nabídku instalace"
        title="Skrýt"
        onClick={hideInstall}
      >
        <X size={18} />
      </button>
    </div>
  );
}
