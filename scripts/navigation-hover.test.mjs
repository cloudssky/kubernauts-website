import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/scripts/navigation-hover.js', import.meta.url), 'utf8')
  .replace('export function ', 'function ');

function fixture({ enabled = true, prepareOpen } = {}) {
  const timers = new Map();
  let time = 0;
  let nextId = 0;
  function tick(milliseconds) {
    const until = time + milliseconds;
    for (let entry; (entry = [...timers.entries()].sort((a, b) => a[1].at - b[1].at)[0]) && entry[1].at <= until;) {
      const [id, timer] = entry;
      timers.delete(id);
      time = timer.at;
      timer.callback();
    }
    time = until;
  }

  function element(parent, kind) {
    const handlers = new Map();
    return {
      parent,
      keyboardFocused: false,
      addEventListener(type, handler) { handlers.set(type, handler); },
      send(type, init = {}) {
        const event = {
          pointerType: 'mouse', buttons: 0, defaultPrevented: false,
          preventDefault() { this.defaultPrevented = true; },
          ...init,
        };
        handlers.get(type)?.(event);
        return event;
      },
      contains(target) {
        for (let item = target; item; item = item.parent) if (item === this) return true;
        return false;
      },
      closest(selector) { return selector === '.mega-panel' && kind === 'panel' ? this : parent?.closest(selector); },
      matches(selector) { return selector === ':focus-visible' && this.keyboardFocused; },
    };
  }

  const desktop = element(null, 'desktop');
  const current = () => menus.find(item => item.open);
  const menus = Array.from({ length: 5 }, () => {
    const menu = element(desktop, 'menu');
    const trigger = element(menu, 'trigger');
    const panel = element(menu, 'panel');
    return Object.assign(menu, {
      trigger, panel, selected: false,
      querySelector(selector) { return selector === '.mega-trigger' ? trigger : panel; },
    });
  });
  for (const menu of menus) {
    Object.defineProperty(menu, 'open', {
      get() { return this.selected; },
      set(value) {
        if (value) for (const other of menus) other.selected = false;
        this.selected = value;
      },
    });
  }
  desktop.querySelector = current;
  desktop.querySelectorAll = () => menus;
  const document = Object.assign(element(null, 'document'), { activeElement: null });
  const capability = Object.assign(element(null, 'media'), { matches: enabled });

  runInNewContext(source + '\ninstallDesktopHover(desktop, prepareOpen);', {
    desktop, document, prepareOpen,
    matchMedia: () => capability,
    setTimeout(callback, delay) {
      timers.set(++nextId, { at: time + delay, callback });
      return nextId;
    },
    clearTimeout(id) { timers.delete(id); },
  });
  return { desktop, document, capability, menus, current, tick };
}

test('mouse opens at 120 ms and only the latest of five triggers can win', () => {
  const { menus, current, tick } = fixture();
  for (const menu of menus) {
    menu.trigger.send('pointerenter');
    tick(25);
    menu.trigger.send('pointerleave');
  }
  assert.equal(current(), undefined);
  menus[4].trigger.send('pointerenter');
  tick(119);
  assert.equal(current(), undefined);
  tick(1);
  assert.equal(current(), menus[4]);
  for (const menu of menus.slice(0, 4)) {
    menu.trigger.send('pointerenter');
    tick(120);
    assert.deepEqual(menus.filter(item => item.open), [menu]);
  }
});

test('open panel cancels closure and leaving the full area closes at 250 ms', () => {
  const { desktop, menus, current, tick } = fixture();
  menus[0].trigger.send('pointerenter');
  tick(120);
  desktop.send('pointerleave');
  tick(200);
  desktop.send('pointerenter');
  menus[0].panel.send('pointerenter');
  tick(100);
  assert.equal(current(), menus[0]);
  desktop.send('pointerleave');
  tick(249);
  assert.equal(current(), menus[0]);
  tick(1);
  assert.equal(current(), undefined);
});

test('pointer click and Escape cancel pending hover without taking over native clicks', () => {
  const { desktop, document, menus, current, tick } = fixture();
  menus[0].trigger.send('pointerenter');
  document.send('pointerdown');
  menus[0].open = true;
  tick(150);
  assert.equal(current(), menus[0]);
  desktop.send('pointerleave');
  document.send('pointerdown');
  menus[0].open = false;
  tick(250);
  assert.equal(current(), undefined);
  menus[1].trigger.send('pointerenter');
  document.send('keydown', { key: 'Escape' });
  tick(200);
  assert.equal(current(), undefined);
  menus[1].trigger.send('pointerenter');
  tick(120);
  assert(document.send('keydown', { key: 'Escape' }).defaultPrevented);
  tick(250);
  assert.equal(current(), undefined);
  menus[1].trigger.send('pointerenter');
  tick(120);
  assert.equal(current(), menus[1]);
});

test('keyboard focus retains the open menu through pointer exit and sibling hover', () => {
  const { desktop, document, menus, current, tick } = fixture();
  menus[0].open = true;
  const trigger = menus[0].trigger;
  trigger.keyboardFocused = true;
  document.activeElement = trigger;
  desktop.send('pointerleave');
  tick(250);
  menus[1].trigger.send('pointerenter');
  tick(120);
  assert.equal(current(), menus[0]);
  document.activeElement = menus[0].panel;
  desktop.send('pointerleave');
  tick(250);
  assert.equal(current(), menus[0]);
  document.activeElement = null;
  menus[1].trigger.send('pointerenter');
  tick(120);
  assert.equal(current(), menus[1]);
});

test('touch and coarse-only media never open on hover and media changes cancel timers', () => {
  const { capability, menus, current, tick } = fixture();
  menus[0].trigger.send('pointerenter', { pointerType: 'touch' });
  tick(200);
  assert.equal(current(), undefined);
  menus[1].trigger.send('pointerenter');
  capability.matches = false;
  capability.send('change');
  tick(200);
  menus[2].trigger.send('pointerenter');
  tick(200);
  assert.equal(current(), undefined);
  capability.matches = true;
  menus[3].trigger.send('pointerenter', { buttons: 1 });
  tick(200);
  assert.equal(current(), undefined);
});

test('a site-specific disclosure can decline a hover open', () => {
  const { menus, current, tick } = fixture({ prepareOpen: () => false });
  menus[3].trigger.send('pointerenter');
  tick(120);
  assert.equal(current(), undefined);
});
