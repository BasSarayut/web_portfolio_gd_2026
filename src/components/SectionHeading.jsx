import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../styles/SectionHeading.css';

gsap.registerPlugin(ScrollTrigger);

function SectionHeading({ title, subtitle }) {
  const headingRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = headingRef.current;
      if (!el) return;

      const h2 = el.querySelector('h2');
      const p = el.querySelector('.subtitle');
      const line = el.querySelector('.gradient-line');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });

      if (h2) {
        tl.from(h2, { y: 30, opacity: 0, duration: 0.6, ease: 'power3.out' });
      }
      if (p) {
        tl.from(p, { y: 20, opacity: 0, duration: 0.5, ease: 'power3.out' }, '-=0.3');
      }
      if (line) {
        tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.7, ease: 'power2.out' }, '-=0.2');
      }
    });

    return () => ctx.revert();
  }, [title]);

  return (
    <div className="section-heading" ref={headingRef}>
      <h2>{title}</h2>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      <div className="gradient-line" />
    </div>
  );
}

export default SectionHeading;
