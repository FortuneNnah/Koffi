import { useEffect } from 'react';

const TARGETS =
  '.section-head, .match-step-group, .match-result-wrap, .story-photos, .story-copy, .menu-header-row, .takeaway-card, .flights-info, .flights-form-panel';

// Slides blocks into view as the visitor scrolls to them
export default function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(TARGETS).forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
}