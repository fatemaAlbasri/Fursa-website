/**
 * Site-wide progressive enhancements. The site is fully usable without JS.
 *  - Header state on scroll
 *  - Accessible mobile navigation (focus trap, Esc, scroll lock)
 *  - Scroll reveal, number count-up and bar fills (respecting reduced motion)
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Header ---------- */
// Slides away when scrolling down and comes back when scrolling up.
// It stays visible near the top, while the mobile menu is open, and while
// a keyboard user is focused inside it.
const header = document.querySelector<HTMLElement>('[data-header]');
let lastY = window.scrollY;
const onScroll = () => {
  if (!header) return;
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 8);
  const delta = y - lastY;
  if (Math.abs(delta) < 6) return; // ignore tiny jitters
  const menuOpen = header.querySelector('[data-nav-toggle]')?.getAttribute('aria-expanded') === 'true';
  const keepVisible = y < 120 || menuOpen || !!header.querySelector(':focus-visible');
  header.classList.toggle('is-hidden', delta > 0 && !keepVisible);
  lastY = y;
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
// Keyboard users tabbing into the header always see it.
header?.addEventListener('focusin', () => {
  if (header.querySelector(':focus-visible')) header.classList.remove('is-hidden');
});

/* ---------- Mobile navigation ---------- */
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLElement>('[data-mobile-nav]');
const panelInner = document.querySelector<HTMLElement>('[data-mobile-nav-inner]');
const toggleLabel = document.querySelector<HTMLElement>('[data-nav-toggle-label]');

if (toggle && panel) {
  const focusables = () =>
    [toggle, ...panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')];

  let hideTimer: number | undefined;

  // `fromKeyboard`: move focus to the first link (shows the focus ring); with a
  // tap or click, focus the panel itself so no ring flashes on "Home".
  const setOpen = (open: boolean, restoreFocus = true, fromKeyboard = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (toggleLabel) {
      toggleLabel.textContent = (open ? toggle.dataset.labelClose : toggle.dataset.labelOpen) ?? '';
    }
    window.clearTimeout(hideTimer);
    if (open) {
      panel.hidden = false;
      // Next frame, so the fade/slide-in transition starts from the closed state.
      requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.add('is-open')));
      if (fromKeyboard) panel.querySelector<HTMLElement>('a[href]')?.focus();
      else panelInner?.focus({ preventScroll: true });
    } else {
      panel.classList.remove('is-open');
      // Let the short fade-out finish before hiding (instant with reduced motion).
      hideTimer = window.setTimeout(() => (panel.hidden = true), reduceMotion ? 0 : 180);
      if (restoreFocus) toggle.focus();
    }
  };
  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

  // `detail === 0` means the button was activated with the keyboard.
  toggle.addEventListener('click', (e) => setOpen(!isOpen(), true, e.detail === 0));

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

  // Tapping a link: close the menu completely right away (hidden, scroll unlocked),
  // before the browser navigates, so the open menu never stays on screen.
  panel.addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('a[href]')) return;
    panel.classList.remove('is-open');
    panel.hidden = true;
    document.body.style.overflow = '';
    setOpen(false, false);
  });

  // Coming back with the browser's Back button can restore the page with the menu
  // still open (back/forward cache): close it instantly.
  window.addEventListener('pageshow', (e) => {
    if (e.persisted && isOpen()) {
      panel.classList.remove('is-open');
      panel.hidden = true;
      setOpen(false, false);
    }
  });

  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => {
    if (e.matches && isOpen()) setOpen(false, false);
  });
}

/* ---------- Top progress line ---------- */
// On an internal link click, show a thin teal line at the top while the browser loads
// the next page. The navigation itself is not delayed or changed.
const root = document.documentElement;
const NAV_FLAG = 'fursa-nav';

if (root.classList.contains('nav-arrive')) {
  window.setTimeout(() => root.classList.remove('nav-arrive'), 600);
}

const isInternalPageLink = (e: MouseEvent, link: HTMLAnchorElement) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if (link.target && link.target !== '_self') return false;
  if (link.hasAttribute('download')) return false;
  const url = new URL(link.href, location.href);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false; // mailto:, tel:, …
  if (url.origin !== location.origin) return false;
  // A #section on the current page: just scroll, no line.
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return false;
  return true;
};

if (!reduceMotion) {
  document.addEventListener('click', (e) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!link || !isInternalPageLink(e, link)) return;
    root.classList.remove('nav-arrive');
    root.classList.add('nav-leaving');
    try {
      sessionStorage.setItem(NAV_FLAG, '1');
    } catch {}
  });
}

// Back/forward cache: a restored page never keeps the line showing.
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    root.classList.remove('nav-leaving', 'nav-arrive');
    try {
      sessionStorage.removeItem(NAV_FLAG);
    } catch {}
  }
});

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
