'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionInit() {
  const pathname = usePathname();

  useEffect(() => {
    document.querySelectorAll('.mega .w').forEach((w, i) => {
      w.style.transitionDelay = `${0.08 + i * 0.09}s`;
    });

    requestAnimationFrame(() => {
      document.documentElement.classList.add('go');
    });

    const reveals = document.querySelectorAll('.rv');
    const bads = document.querySelectorAll('.bad');

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      reveals.forEach((el) => io.observe(el));

      const badIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('x');
              badIo.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.5 }
      );
      bads.forEach((el) => badIo.observe(el));

      return () => {
        io.disconnect();
        badIo.disconnect();
      };
    }

    reveals.forEach((el) => el.classList.add('in'));
    bads.forEach((el) => el.classList.add('x'));
  }, [pathname]);

  return null;
}
