import { useEffect, useRef, useState } from 'react';
import { gsap, reduceMotion, revealHeading } from '../gsap.js';
import { more } from '../data/projects.js';
import { askGemini, fallbackMatch, parseMatches } from '../data/aiClient.js';

const matchPresets = [
  'I need a healthcare app',
  'Hiring a Node + AI developer',
  'Real-time GPS & payments',
  'E-commerce / Shopify store',
];

export default function WorkList({ onOpen }) {
  const root = useRef(null);
  const preview = useRef(null);
  const [active, setActive] = useState(-1);
  const [query, setQuery] = useState('');
  const [matchResult, setMatchResult] = useState({ pitch: '', items: [] });
  const [matching, setMatching] = useState(false);

  const runMatch = async (raw) => {
    const q = raw.trim();
    if (!q || matching) return;
    setQuery(q);
    setMatching(true);
    try {
      const text = await askGemini(q, 'match');
      const parsed = parseMatches(text);
      setMatchResult(parsed.pitch || parsed.items.length ? parsed : fallbackMatch(q));
    } catch {
      setMatchResult(fallbackMatch(q));
    } finally {
      setMatching(false);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      revealHeading(root.current.querySelector('.wl__head'));
      if (reduceMotion) return;
      gsap.utils.toArray('.wl__row').forEach((row) => {
        gsap.from(row.querySelectorAll('.wl__link > *'), {
          yPercent: 60, opacity: 0, duration: 1, stagger: 0.04, ease: 'expo.out',
          scrollTrigger: { trigger: row, start: 'top 94%', once: true },
        });
        gsap.from(row.querySelector('.wl__line'), {
          scaleX: 0, duration: 1.4, ease: 'expo.out',
          scrollTrigger: { trigger: row, start: 'top 94%', once: true },
        });
      });
    }, root);

    if (!window.matchMedia('(pointer: fine)').matches) return () => ctx.revert();
    const px = gsap.quickTo(preview.current, 'x', { duration: 0.6, ease: 'power3' });
    const py = gsap.quickTo(preview.current, 'y', { duration: 0.6, ease: 'power3' });
    const rot = gsap.quickTo(preview.current, 'rotate', { duration: 0.8, ease: 'power3' });
    let lastX = 0;
    const move = (e) => { px(e.clientX); py(e.clientY); rot(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6)); lastX = e.clientX; };
    window.addEventListener('pointermove', move);
    return () => { window.removeEventListener('pointermove', move); ctx.revert(); };
  }, []);

  useEffect(() => {
    const on = active >= 0 && !!more[active].shot;
    gsap.to(preview.current, { scale: on ? 1 : 0.6, opacity: on ? 1 : 0, duration: 0.5, ease: 'expo.out' });
  }, [active]);

  // hover state only for real mouse pointers (no "stuck dim" rows on touch)
  const enter = (i) => (e) => { if (e.pointerType === 'mouse') setActive(i); };

  return (
    <section className="wl wrap" ref={root}>
      <div className="wl__head">
        <span className="eyebrow mono"><span className="mask"><span className="reveal">(02) More client work</span></span></span>
        <h2 className="h2">
          <span className="mask"><span className="reveal">{more.length} more brands,</span></span>
          <span className="mask"><span className="reveal"><em>live on the web.</em></span></span>
        </h2>
      </div>

      <div className="wl__match">
        <div className="wl__match-head">
          <span className="mono">✦ AI project matcher</span>
          <small>Tell me what you’re hiring for or building — I’ll pick the most relevant projects</small>
        </div>
        <form
          className="wl__match-form"
          onSubmit={(e) => { e.preventDefault(); runMatch(query); }}
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. I need a healthcare app or I’m hiring a Node + AI developer"
            aria-label="Describe what you need to match projects"
          />
          <button type="submit" className="btn btn--ink" disabled={matching || !query.trim()} data-cursor="hover">
            {matching ? 'Matching…' : 'Match projects'}
          </button>
        </form>
        <div className="wl__match-chips">
          {matchPresets.map((preset) => (
            <button type="button" key={preset} onClick={() => runMatch(preset)} disabled={matching} data-cursor="hover">
              {preset}
            </button>
          ))}
        </div>
        {(matchResult.pitch || matchResult.items.length > 0) && (
          <div className="wl__match-out">
            {matchResult.pitch && (
              <div className="wl__match-pitch">
                <p>{matchResult.pitch}</p>
                <a
                  className="wl__match-wa mono"
                  href={`https://wa.me/919304012137?text=${encodeURIComponent(`Hi Aditya, I'm looking to build / hire for: ${query}`)}`}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="hover"
                >
                  Discuss this on WhatsApp →
                </a>
              </div>
            )}
            {matchResult.items.length > 0 && (
              <div className="wl__match-res">
                {matchResult.items.map(({ project, reason }) => (
                  <button
                    type="button"
                    key={project.name}
                    className="wl__match-card"
                    onClick={() => onOpen(project)}
                    data-cursor="hover"
                  >
                    <span className="mono">{project.category}</span>
                    <strong>{project.name}</strong>
                    <p>{reason}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <ul className="wl__list" onPointerLeave={() => setActive(-1)}>
        {more.map((p, i) => (
          <li key={p.name} className={`wl__row ${active === i ? 'is-active' : ''} ${active >= 0 && active !== i ? 'is-dim' : ''}`} onPointerEnter={enter(i)}>
            <button className="wl__link" onClick={() => onOpen(p)} data-cursor="view" data-cursor-label="Details">
              <span className="wl__no mono">{String(i + 1).padStart(2, '0')}</span>
              {p.shot ? <img className="wl__thumb" src={p.shot} alt="" loading="lazy" /> : <span className="wl__thumb wl__thumb--empty mono">{p.name.slice(0, 2)}</span>}
              <span className="wl__name">{p.name}</span>
              <span className="wl__cat">{p.category}</span>
              <span className="wl__stack mono">{p.stack}</span>
              <span className="wl__arrow">{p.link ? <small className="mono wl__live"><i className="live" />Live</small> : <small className="mono">NDA</small>}</span>
            </button>
            <span className="wl__line" aria-hidden="true" />
          </li>
        ))}
      </ul>

      <div className="wl__preview" ref={preview} aria-hidden="true">
        {more.map((p, i) => p.shot && (
          <img key={p.name} src={p.shot} alt="" className={active === i ? 'on' : ''} loading="lazy" />
        ))}
      </div>
    </section>
  );
}
