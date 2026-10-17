import { useLayoutEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let refreshTimer;
export function refreshScrollLayout() {
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 240);
}

/**
 * Impeccable-aligned scroll reveal:
 * - Content is visible at rest by default (no failed-reveal / hidden content bug).
 * - Animates once smoothly into place as it enters the viewport.
 * - Never fades out on scroll exit, ensuring 100% legibility and accessibility.
 */
export function useScrollReveal(side = 'auto', delay = 0) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    
    // Ensure element is visible by default
    element.style.opacity = '1';
    
    if (reduced) return;

    let disposed = false;
    const media = gsap.matchMedia();
    
    media.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, context => {
      const mobile = context.conditions.mobile;
      const direction = () => {
        if (side !== 'auto') return side;
        const bounds = element.getBoundingClientRect();
        if (element.offsetWidth > innerWidth * 0.78) return 'center';
        const center = bounds.left + bounds.width / 2;
        return center < innerWidth * 0.46 ? 'left' : center > innerWidth * 0.54 ? 'right' : 'center';
      };

      const offset = () => direction() === 'left' ? -1 : direction() === 'right' ? 1 : 0;
      const distance = mobile ? 0 : Math.min(24, innerWidth * 0.025);

      gsap.fromTo(element, 
        {
          x: offset() * distance,
          y: mobile ? 12 : 20,
          opacity: 0.2
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.65,
          delay: delay * 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 92%',
            once: true, // Animate once and stay visible
            onEnter: () => {
              element.style.opacity = '1';
            }
          }
        }
      );
    });

    const resize = new ResizeObserver(refreshScrollLayout);
    resize.observe(element);
    element.addEventListener('load', refreshScrollLayout, true);
    document.fonts?.ready.then(() => { if (!disposed) refreshScrollLayout(); });

    return () => {
      disposed = true;
      resize.disconnect();
      element.removeEventListener('load', refreshScrollLayout, true);
      media.revert();
      if (element) element.style.opacity = '1';
    };
  }, [side, delay, reduced]);

  return ref;
}
