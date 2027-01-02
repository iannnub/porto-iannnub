import { useState, useEffect } from 'react';

export function useScrollSpy(ids: string[], offset: number = 80) {
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const triggerY = Math.max(120, Math.round(window.innerHeight * ((100 - offset) / 100)));
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;

      let nextId = '';

      if (isAtBottom) {
        for (let i = ids.length - 1; i >= 0; i--) {
          if (document.getElementById(ids[i])) {
            nextId = ids[i];
            break;
          }
        }
      } else {
        for (const id of ids) {
          const el = document.getElementById(id);
          if (!el) continue;
          if (el.getBoundingClientRect().top <= triggerY) {
            nextId = id;
          }
        }
      }

      setActiveId((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('hashchange', scheduleUpdate);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, [ids, offset]);

  return activeId;
}
