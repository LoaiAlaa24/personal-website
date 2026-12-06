const NAV_HEIGHT = 64;

/**
 * Smooth-scroll to a section and keep correcting until we land on it.
 * Images below the fold load lazily while the page scrolls, which changes the
 * page height mid-scroll; a single scrollIntoView would stop short.
 */
export const scrollToSection = (selector: string) => {
  const el = document.querySelector<HTMLElement>(selector);
  if (!el) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior: ScrollBehavior = reduceMotion ? 'auto' : 'smooth';
  const targetTop = () => Math.max(0, el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT);

  window.scrollTo({ top: targetTop(), behavior });

  let attempts = 0;
  const correct = () => {
    const diff = Math.abs(window.scrollY - targetTop());
    if (diff > 4 && attempts < 4) {
      attempts += 1;
      window.scrollTo({ top: targetTop(), behavior });
      window.setTimeout(correct, 500);
    }
  };
  window.setTimeout(correct, 700);
};
