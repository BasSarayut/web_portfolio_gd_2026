import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ==========================================================
   GSAP ANIMATION PRESETS
   Reusable scroll-driven animations used across pages.
   ========================================================== */

/**
 * Fade-in + slide-up on scroll into view.
 * @param {string|Element|Element[]} targets - CSS selector or element(s)
 * @param {object} opts - { delay, stagger, y, duration, trigger, start }
 */
export function fadeInUp(targets, opts = {}) {
  const {
    delay = 0,
    stagger = 0.1,
    y = 60,
    duration = 0.8,
    trigger,
    start = 'top 85%',
  } = opts;

  return gsap.from(targets, {
    y,
    opacity: 0,
    duration,
    delay,
    stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: trigger || targets,
      start,
      toggleActions: 'play none none none',
    },
  });
}

/**
 * Scale + fade reveal on scroll.
 */
export function scaleReveal(targets, opts = {}) {
  const {
    scale = 0.9,
    duration = 0.8,
    trigger,
    start = 'top 85%',
  } = opts;

  return gsap.from(targets, {
    scale,
    opacity: 0,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: trigger || targets,
      start,
      toggleActions: 'play none none none',
    },
  });
}

/**
 * Parallax movement on scroll.
 * @param {string|Element} target
 * @param {object} opts - { yPercent, speed, trigger }
 */
export function parallax(target, opts = {}) {
  const {
    yPercent = -20,
    trigger,
    start = 'top bottom',
    end = 'bottom top',
  } = opts;

  return gsap.to(target, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: trigger || target,
      start,
      end,
      scrub: true,
    },
  });
}

/**
 * Stagger entrance for grid/list children.
 */
export function staggerChildren(container, childSelector, opts = {}) {
  const {
    y = 50,
    stagger = 0.08,
    duration = 0.7,
    start = 'top 85%',
  } = opts;

  return gsap.from(`${container} ${childSelector}`, {
    y,
    opacity: 0,
    duration,
    stagger,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: container,
      start,
      toggleActions: 'play none none none',
    },
  });
}

/**
 * Animated number counter.
 * @param {Element} el - The element to animate
 * @param {number} endValue - Target number
 * @param {string} suffix - e.g. '%'
 */
export function counterUp(el, endValue, suffix = '', opts = {}) {
  const { duration = 1.5, delay = 0 } = opts;
  const obj = { val: 0 };

  return gsap.to(obj, {
    val: endValue,
    duration,
    delay,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = Math.round(obj.val) + suffix;
    },
    scrollTrigger: {
      trigger: el,
      start: 'top 90%',
      toggleActions: 'play none none none',
    },
  });
}

/**
 * Draw a line progressively on scroll.
 * @param {string|Element} target - The vertical/horizontal line element
 */
export function drawLine(target, opts = {}) {
  const { start = 'top 80%', end = 'bottom 40%' } = opts;

  return gsap.fromTo(
    target,
    { scaleY: 0, transformOrigin: 'top center' },
    {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: target,
        start,
        end,
        scrub: true,
      },
    }
  );
}

/**
 * Horizontal scroll pin section.
 * The container is pinned while its inner content scrolls horizontally.
 * @param {string} triggerSelector - The section to pin
 * @param {string} innerSelector - The wide inner container
 */
export function horizontalScroll(triggerSelector, innerSelector) {
  const inner = document.querySelector(innerSelector);
  if (!inner) return null;

  const scrollWidth = inner.scrollWidth - window.innerWidth;

  return gsap.to(inner, {
    x: -scrollWidth,
    ease: 'none',
    scrollTrigger: {
      trigger: triggerSelector,
      start: 'top top',
      end: () => `+=${scrollWidth}`,
      scrub: 1,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
}

/**
 * Magnetic hover effect for buttons/links.
 * Moves element toward cursor position on hover.
 * @param {Element} el - The element
 * @param {number} strength - Movement multiplier (0.3 = subtle)
 */
export function magneticHover(el, strength = 0.3) {
  const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
  const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });

  const handleMove = (e) => {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    xTo((e.clientX - cx) * strength);
    yTo((e.clientY - cy) * strength);
  };

  const handleLeave = () => {
    xTo(0);
    yTo(0);
  };

  el.addEventListener('mousemove', handleMove);
  el.addEventListener('mouseleave', handleLeave);

  return () => {
    el.removeEventListener('mousemove', handleMove);
    el.removeEventListener('mouseleave', handleLeave);
  };
}

/**
 * Kill all ScrollTriggers — call on page unmount.
 */
export function killScrollTriggers() {
  ScrollTrigger.getAll().forEach((st) => st.kill());
}
