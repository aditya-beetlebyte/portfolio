import { useEffect, useRef } from 'react';
import { gsap } from '../gsap.js';

export default function Magnetic({ children, strength = 0.35 }) {
  const el = useRef(null);
  useEffect(() => {
    const node = el.current;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const x = gsap.quickTo(node, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const y = gsap.quickTo(node, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const move = (e) => {
      const r = node.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { x(0); y(0); };
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return <span className="magnetic" ref={el}>{children}</span>;
}
