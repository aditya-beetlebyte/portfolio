import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap, ScrollTrigger } from '../gsap.js';
import { profile } from '../data/profile.js';

export const scrollTo = (id) => (e) => {
  e.preventDefault();
  const el = document.querySelector(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: 'smooth' });
};

const links = [
  { href: '#work', label: 'Work' },
  { href: '#ai', label: 'AI' },
  { href: '#stack', label: 'Stack' },
  { href: '#experience', label: 'Experience' },
];

export default function Nav({ ready }) {
  const ref = useRef(null);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!ready) return;
    gsap.fromTo(ref.current, { yPercent: -120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.6 });
    const st = ScrollTrigger.create({
      start: 'top -120',
      end: 'max',
      onUpdate: (self) => {
        if (document.documentElement.classList.contains('menu-open') || window.innerWidth < 1024) return;
        gsap.to(ref.current, { yPercent: self.direction === 1 ? -130 : 0, duration: 0.5, ease: 'power3.out', overwrite: 'auto' });
      },
      onLeaveBack: () => gsap.to(ref.current, { yPercent: 0, duration: 0.5, overwrite: 'auto' }),
    });
    return () => st.kill();
  }, [ready]);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menu);
    if (menu) {
      window.__lenis?.stop();
      gsap.to(ref.current, { yPercent: 0, duration: 0.35, overwrite: 'auto' });
    } else if (!document.documentElement.classList.contains('cs-open')) {
      window.__lenis?.start();
    }
    const onKey = (e) => { if (e.key === 'Escape') setMenu(false); };
    const onResize = () => { if (window.innerWidth >= 1024) setMenu(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.documentElement.classList.remove('menu-open');
    };
  }, [menu]);

  const go = (id) => (e) => {
    e.preventDefault();
    const jump = () => {
      const el = document.querySelector(id);
      if (!el) return;
      if (window.__lenis) window.__lenis.scrollTo(el, { offset: 0, duration: 1.4 });
      else el.scrollIntoView({ behavior: 'smooth' });
    };
    if (!menu) return jump();
    setMenu(false);
    document.documentElement.classList.remove('menu-open');
    window.__lenis?.start();
    requestAnimationFrame(() => requestAnimationFrame(jump));
  };

  return (
    <header className={`nav ${menu ? 'is-open' : ''}`} ref={ref}>
      <a href="#top" className="nav__logo" onClick={go('#top')} data-cursor="hover">
        <em>{profile.initials}</em>
        <span className="nav__status"><i /> Available for freelance & full-time</span>
      </a>
      <nav className="nav__links" aria-label="Primary">
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={scrollTo(l.href)} data-cursor="hover">{l.label}</a>
        ))}
        <a href="#contact" className="nav__cta" onClick={scrollTo('#contact')} data-cursor="hover">Hire me</a>
      </nav>
      <button
        type="button"
        className="nav__toggle"
        aria-expanded={menu}
        aria-controls="nav-drawer"
        aria-label={menu ? 'Close menu' : 'Open menu'}
        onClick={() => setMenu((v) => !v)}
      >
        <span /><span />
      </button>
      {createPortal(
        <div className={`nav__drawer ${menu ? 'is-open' : ''}`} id="nav-drawer" hidden={!menu}>
          <nav aria-label="Mobile">
            {links.map((l, i) => (
              <a key={l.href} href={l.href} onClick={go(l.href)}>
                <small className="mono">{String(i + 1).padStart(2, '0')}</small>
                {l.label}
              </a>
            ))}
            <a href="#contact" className="nav__drawer-cta" onClick={go('#contact')}>Hire me</a>
          </nav>
        </div>,
        document.body,
      )}
    </header>
  );
}
