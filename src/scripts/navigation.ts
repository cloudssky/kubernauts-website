import { installDesktopHover } from './navigation-hover.js';

const desktop = document.querySelector<HTMLElement>('.desktop-nav');
const mobile = document.querySelector<HTMLDetailsElement>('[data-mobile-menu]');
const header = desktop?.closest('.site-header');

if (header && desktop && mobile) {
  const desktopMenus = desktop.querySelectorAll<HTMLDetailsElement>('[data-mega-menu]');
  const mobileMenus = mobile.querySelectorAll<HTMLDetailsElement>('[data-mega-menu]');
  const closeMenus = (menus: NodeListOf<HTMLDetailsElement>) => menus.forEach(menu => menu.open = false);
  const closeAll = () => {
    closeMenus(desktopMenus);
    closeMenus(mobileMenus);
    mobile.open = false;
  };

  function closeOutside(target: EventTarget | null) {
    if (!(target instanceof Node)) return;
    if (!desktop.contains(target)) closeMenus(desktopMenus);
    if (!mobile.contains(target)) {
      closeMenus(mobileMenus);
      mobile.open = false;
    }
  }

  document.addEventListener('pointerdown', event => closeOutside(event.target));
  document.addEventListener('focusin', event => closeOutside(event.target));
  mobile.addEventListener('toggle', () => {
    if (!mobile.open) closeMenus(mobileMenus);
  });

  header.addEventListener('keydown', event => {
    if (!(event instanceof KeyboardEvent) || !(event.target instanceof HTMLElement)) return;
    const target = event.target;
    if (event.key === 'Escape') {
      const open = target.closest<HTMLDetailsElement>('details[open]') ||
        (desktop.contains(target) && desktop.querySelector<HTMLDetailsElement>('details[open]'));
      if (!open) return;
      event.preventDefault();
      open.open = false;
      open.querySelector('summary')?.focus();
    } else if (event.key === 'ArrowDown' && target.matches('.mega-trigger')) {
      const menu = target.parentElement;
      if (!(menu instanceof HTMLDetailsElement)) return;
      event.preventDefault();
      menu.open = true;
      menu.querySelector<HTMLAnchorElement>('.mega-panel a')?.focus();
    }
  });

  const fragmentLinks = header.querySelectorAll<HTMLAnchorElement>('.mega-panel a[href*="#"]');
  const currentPath = (path: string) => path.replace(/\/index\.html$/, '/');
  const localAnchor = (link: HTMLAnchorElement) => link.hash &&
    link.origin === location.origin && currentPath(link.pathname) === currentPath(location.pathname);

  function syncAnchor() {
    for (const link of fragmentLinks) {
      if (localAnchor(link) && link.hash === location.hash) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  header.addEventListener('click', event => {
    if (!(event instanceof MouseEvent) || !(event.target instanceof Element) ||
        event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest<HTMLAnchorElement>('.mega-panel a');
    if (!link || !localAnchor(link)) return;
    closeAll();
    const target = document.getElementById(link.hash.slice(1));
    if (target && !target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target?.focus({ preventScroll: true });
  });

  syncAnchor();
  window.addEventListener('hashchange', syncAnchor);
  matchMedia('(max-width: 1050px)').addEventListener('change', closeAll);
  installDesktopHover(desktop);
}
