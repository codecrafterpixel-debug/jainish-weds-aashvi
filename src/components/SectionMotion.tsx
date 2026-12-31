import { useEffect } from 'react';

export function SectionMotion() {
  useEffect(() => {
    const main = document.querySelector('.site-shell main');
    if (!main) return;

    const sections = Array.from(
      main.querySelectorAll(':scope > section, :scope > header, :scope > .events-shared-scene > section')
    ) as HTMLElement[];

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sections.forEach((el, idx) => {
      el.classList.add('motion-section');
      el.dataset.motionSide = idx % 2 ? 'right' : 'left';
      el.style.setProperty('--section-order', String(idx));
    });

    if (reduced) {
      sections.forEach((el) => el.classList.add('section-in-view'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('section-in-view');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.09, rootMargin: '0px 0px -8%' }
    );
    sections.forEach((el) => revealObserver.observe(el));

    const onscreenObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle('is-onscreen', entry.isIntersecting);
        });
      },
      { threshold: 0, rootMargin: '160px 0px' }
    );
    sections.forEach((el) => onscreenObserver.observe(el));

    return () => {
      revealObserver.disconnect();
      onscreenObserver.disconnect();
    };
  }, []);

  return null;
}
