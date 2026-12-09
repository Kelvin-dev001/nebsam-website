'use client';

import * as React from 'react';

/**
 * THE PHONE BOTTOM BAR'S BEHAVIOUR — shared by the product buy bar and the
 * eSeals call bar (Sprint 17; extracted from components/product/sticky-buy-bar.tsx
 * unchanged, so both bars keep the Sprint 16 measurements).
 *
 * 1. OPEN only once the element with `targetId` has gone ABOVE the screen, and
 *    close again as soon as it is back in view. Never before the reader has
 *    reached it.
 * 2. While open, the root carries `data-buy-bar="<kind>"`. micro-interactions.css
 *    keys off it: `whatsapp` hides the floating WhatsApp button (the bar's own
 *    action would repeat it), `cart` lifts it clear of the bar.
 * 3. WCAG 2.4.11. `scroll-padding-bottom` alone is not enough: Chrome does not
 *    scroll an element that is already partly on screen, so Tab could stop on a
 *    link with its lower half under the bar (the footer's phone numbers did,
 *    measured). While the bar is open, a focused element it would cover is
 *    scrolled clear. Instant, not smooth: this answers a key press.
 *
 * With JavaScript off none of this runs, and the bar simply never opens.
 */
export function useBottomBar(targetId: string, kind: 'whatsapp' | 'cart'): boolean {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const target = document.getElementById(targetId);
    if (!target || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setOpen(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetId]);

  React.useEffect(() => {
    const root = document.documentElement;
    if (open) root.setAttribute('data-buy-bar', kind);
    else root.removeAttribute('data-buy-bar');
    return () => root.removeAttribute('data-buy-bar');
  }, [open, kind]);

  React.useEffect(() => {
    if (!open) return;
    const bar = document.querySelector<HTMLElement>('.buy-bar');
    const onFocus = (event: FocusEvent) => {
      const el = event.target as HTMLElement | null;
      if (!bar || !el || bar.contains(el) || typeof el.getBoundingClientRect !== 'function') return;
      // One frame later: after the browser's own scroll to the focused element,
      // and only if the bar is still open (focusing the target closes it).
      requestAnimationFrame(() => {
        if (bar.dataset.open !== 'true') return;
        const overlap = el.getBoundingClientRect().bottom - bar.getBoundingClientRect().top;
        if (overlap > 0) window.scrollBy({ top: overlap + 12, behavior: 'instant' });
      });
    };
    document.addEventListener('focusin', onFocus);
    return () => document.removeEventListener('focusin', onFocus);
  }, [open]);

  return open;
}
