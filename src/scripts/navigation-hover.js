const openDelay = 120;
const closeDelay = 250;

/** @param {HTMLElement} desktop
 * @param {() => boolean} [prepareOpen]
 */
export function installDesktopHover(desktop, prepareOpen = () => true) {
  const capability = matchMedia('(min-width: 1051px) and (any-hover: hover) and (any-pointer: fine)');
  const mouse = event => capability.matches && event.pointerType === 'mouse';
  const currentMenu = () => desktop.querySelector('details[data-mega-menu][open]');
  const ownsFocus = menu => {
    const focused = document.activeElement;
    return focused && menu?.contains(focused) &&
      (focused.matches(':focus-visible') || focused.closest('.mega-panel'));
  };
  let opening;
  let closing;

  const cancel = () => {
    clearTimeout(opening);
    clearTimeout(closing);
  };

  desktop.addEventListener('pointerenter', event => {
    if (mouse(event)) clearTimeout(closing);
  });
  desktop.addEventListener('pointerleave', event => {
    if (!mouse(event)) return;
    cancel();
    closing = setTimeout(() => {
      const current = currentMenu();
      if (current && !ownsFocus(current)) current.open = false;
    }, closeDelay);
  });

  for (const menu of desktop.querySelectorAll('details[data-mega-menu]')) {
    const trigger = menu.querySelector('.mega-trigger');
    trigger.addEventListener('pointerenter', event => {
      if (!mouse(event) || event.buttons) return;
      cancel();
      if (menu.open) return;
      opening = setTimeout(() => {
        if (!ownsFocus(currentMenu()) && prepareOpen()) menu.open = true;
      }, openDelay);
    });
    trigger.addEventListener('pointerleave', event => {
      if (mouse(event)) clearTimeout(opening);
    });
    menu.querySelector('.mega-panel').addEventListener('pointerenter', event => {
      if (mouse(event)) cancel();
    });
  }

  // Native summary activation owns clicks, touch and keyboard. A physical mouse
  // must enter a trigger again after dismissal to schedule another opening.
  document.addEventListener('pointerdown', cancel);
  document.addEventListener('keydown', event => {
    clearTimeout(opening);
    if (event.key !== 'Escape') return;
    cancel();
    if (event.defaultPrevented || desktop.contains(document.activeElement)) return;
    const current = currentMenu();
    if (current) {
      current.open = false;
      event.preventDefault();
    }
  });
  capability.addEventListener('change', cancel);
}
