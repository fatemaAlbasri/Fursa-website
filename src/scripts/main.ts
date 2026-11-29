/**
 * Site-wide progressive enhancements. The site is fully usable without JS.
 *  - Header state on scroll
 *  - Accessible mobile navigation (focus trap, Esc, scroll lock)
 *  - Scroll reveal, number count-up and bar fills (respecting reduced motion)
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Mobile navigation ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLElement>('[data-mobile-nav]');
const toggleLabel = document.querySelector<HTMLElement>('[data-nav-toggle-label]');

if (toggle && panel) {
  const focusables = () =>
    [toggle, ...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];

  const setOpen = (open: boolean, restoreFocus = true) => {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggleLabel) {
      toggleLabel.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
    }
    if (open) {
      panel.querySelector<HTMLElement>('a[href]')?.focus();
    } else if (restoreFocus) {
      toggle.focus();
    }
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  toggle.addEventListener('click', () => setOpen(!isOpen()));

  document.addEventListener('keydown', (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') {
      setOpen(false);
      return;
    }
    if (e.key === 'Tab') {
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Same-page anchors should close the panel.
  panel.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false, false);
  });

  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches && isOpen()) setOpen(false, false);
  });
}

/* ---------- Count-up ---------- */
const countUp = (el: HTMLElement) => {
  const target = Number(el.dataset.countup);
  if (!Number.isFinite(target) || reduceMotion) return;
  const duration = 1400;
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = String(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  el.textContent = '0';
  requestAnimationFrame(tick);
};

/* ---------- Reveal ---------- */
const revealables = [...document.querySelectorAll<HTMLElement>('[data-reveal], [data-animate]')];

const activate = (el: HTMLElement) => {
  el.classList.add('is-visible');
  el.querySelectorAll<HTMLElement>('[data-countup]').forEach(countUp);
};

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealables.forEach((el) => el.classList.add('is-visible'));
} else {
  // Anything already on screen is shown straight away, never hidden then faded in.
  // Only content below the fold is hidden and revealed on scroll.
  const fold = window.innerHeight;
  const below = revealables.filter((el) => {
    if (el.getBoundingClientRect().top < fold) {
      activate(el);
      return false;
    }
    return true;
  });
  document.documentElement.classList.add('reveal-ready');

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activate(entry.target as HTMLElement);
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  below.forEach((el) => io.observe(el));
}
