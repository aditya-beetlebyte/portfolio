import { useEffect, useState } from 'react';
import { host } from './FeaturedWork.jsx';
import FnpOmsPreview from './FnpOmsPreview.jsx';

export default function LivePreviewModal({ project: p, onClose }) {
  const hasLive = Boolean(p.link);
  const screens = [...(p.shots || []), ...(p.phones || []), ...(p.shot ? [p.shot] : [])];
  const [tab, setTab] = useState(hasLive ? 'live' : screens.length ? 'screens' : 'ops');
  const [viewport, setViewport] = useState('desktop');
  const [loading, setLoading] = useState(hasLive);
  const [frameKey, setFrameKey] = useState(0);
  const [activeShot, setActiveShot] = useState(0);

  useEffect(() => {
    window.__lenis?.stop();
    document.documentElement.classList.add('preview-open');
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.classList.remove('preview-open');
      window.__lenis?.start();
    };
  }, [onClose]);

  const reload = () => {
    setLoading(true);
    setFrameKey((k) => k + 1);
  };

  return (
    <div className="lpm" role="dialog" aria-modal="true" aria-label={`${p.name} live preview`} data-lenis-prevent>
      <div className="lpm__scrim" onClick={onClose} />
      <div className="lpm__win">
        <header className="lpm__bar">
          <div className="lpm__dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="lpm__url mono">
            {p.link ? p.link : `${p.name} · Private / NDA Preview`}
          </div>

          <div className="lpm__modes">
            {hasLive && (
              <button type="button" className={tab === 'live' ? 'on' : ''} onClick={() => setTab('live')}>
                Live Website
              </button>
            )}
            {screens.length > 0 && (
              <button type="button" className={tab === 'screens' ? 'on' : ''} onClick={() => setTab('screens')}>
                Screens ({screens.length})
              </button>
            )}
            {p.mock === 'oms' && (
              <button type="button" className={tab === 'ops' ? 'on' : ''} onClick={() => setTab('ops')}>
                Interactive Ops Demo
              </button>
            )}
            {tab === 'live' && (
              <>
                <button
                  type="button"
                  className="lpm__vp"
                  onClick={() => setViewport((v) => (v === 'desktop' ? 'mobile' : 'desktop'))}
                >
                  {viewport === 'desktop' ? 'Mobile view' : 'Desktop view'}
                </button>
                <button type="button" className="lpm__vp" onClick={reload} title="Reload live site">
                  ↻ Reload
                </button>
              </>
            )}
          </div>

          <div className="lpm__right">
            {p.link && (
              <a className="lpm__ext mono" href={p.link} target="_blank" rel="noreferrer">
                Open {host(p.link)} ↗
              </a>
            )}
            <button type="button" className="lpm__close" onClick={onClose} aria-label="Close preview">✕</button>
          </div>
        </header>

        <div className={`lpm__body ${tab === 'live' && viewport === 'mobile' ? 'is-mobile' : ''}`}>
          <div className={`lpm__frame ${tab === 'live' ? 'is-live' : ''}`}>
            {tab === 'live' && p.link && (
              <div className="lpm__iframe-wrap">
                {loading && (
                  <div className="lpm__loader">
                    <span className="mono">Loading live website {host(p.link)}…</span>
                  </div>
                )}
                <iframe
                  key={frameKey}
                  src={p.link}
                  title={`${p.name} live website`}
                  onLoad={() => setLoading(false)}
                  allow="clipboard-read; clipboard-write; geolocation"
                />
              </div>
            )}

            {tab === 'screens' && screens.length > 0 && (
              <div className="lpm__screens">
                <div className="lpm__screen-stage">
                  <img
                    src={screens[activeShot]}
                    alt={`${p.name} screen ${activeShot + 1}`}
                    className={screens[activeShot].includes('-app') ? 'is-phone' : ''}
                  />
                </div>
                {screens.length > 1 && (
                  <div className="lpm__thumbs">
                    {screens.map((src, i) => (
                      <button
                        type="button"
                        key={src}
                        className={activeShot === i ? 'on' : ''}
                        onClick={() => setActiveShot(i)}
                      >
                        <img src={src} alt={`${p.name} thumbnail ${i + 1}`} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {tab === 'ops' && p.mock === 'oms' && (
              <FnpOmsPreview />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
