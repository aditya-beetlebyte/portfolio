import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ ease: 'power3.out' });
ScrollTrigger.config({ ignoreMobileResize: true });

export const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll reveal that can never leave content hidden:
 * plays once, starts early (before the element is fully on screen),
 * and is skipped entirely for reduced-motion users.
 */
export function reveal(targets, vars = {}, trigger) {
  if (reduceMotion) return null;
  const { start = 'top 88%', ...rest } = vars;
  const els = gsap.utils.toArray(targets);
  if (!els.length) return null;
  return gsap.from(els, {
    y: 40,
    opacity: 0,
    duration: 1,
    stagger: 0.08,
    ...rest,
    scrollTrigger: { trigger: trigger || els[0], start, once: true },
  });
}

export function revealHeading(scope) {
  return reveal(scope.querySelectorAll('.reveal'), {
    y: 0, opacity: 1, yPercent: 110, duration: 1.2, ease: 'expo.out', start: 'top 85%',
  }, scope);
}

export { gsap, ScrollTrigger };
