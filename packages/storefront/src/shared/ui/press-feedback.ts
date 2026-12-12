'use client';

import type { gsap } from 'gsap';

const interactive = 'a[href],button,[role="option"]';
const surfaces = '[data-press],.primary,.secondary,.inquiry-alt';

export function connectPressFeedback() {
  const active = new Map<HTMLElement, gsap.core.Tween>();
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let animator: typeof gsap | undefined;
  void import('gsap')
    .then((module) => {
      animator = module.gsap;
    })
    .catch(() => {
      /* The controls still use their final press states. */
    });

  let hovered: HTMLElement | null = null;
  let focused: HTMLElement | null = null;
  let pressed: HTMLElement | null = null;

  function draw(node: HTMLElement | null) {
    if (!node) {
      return;
    }

    const down = pressed === node;
    const over = hovered === node || focused === node;
    const state = down ? 'down' : over ? 'hover' : 'idle';

    if (state === 'idle') {
      delete node.dataset.pressState;
    } else {
      node.dataset.pressState = state;
    }

    const face = node.matches(surfaces) ? node : node.querySelector<HTMLElement>('[data-press]');
    const depth = face ? parseFloat(getComputedStyle(face).getPropertyValue('--depth')) : 0;
    const rest = Number.isFinite(depth) ? depth : 0;
    const vars: Record<string, string | number> = {};

    if (face) {
      vars['--pressed-edge'] = (down ? 0 : over ? rest + 2 : rest) + 'px';
    }

    if (node.matches('.masthead-links a')) {
      vars['--link-ink'] = over ? 1 : 0;
    }

    if (node.matches("[data-name^='Step '],[data-name^='Question /']")) {
      vars['--rule-ink'] = (over || down ? 100 : 0) + '%';
    }

    if (node.matches("[data-name^='Photo /']")) {
      vars['--crop-ink'] = over || down ? 1 : 0;
    }

    if (node.querySelector("[data-name='Play reel']")) {
      vars['--play-scale'] = over ? 1.12 : 1;
    }

    if (!Object.keys(vars).length) {
      return;
    }

    const target = face ?? node;
    active.get(target)?.kill();

    if (!animator || !motion.matches || (state === 'idle' && !target.isConnected)) {
      for (const [property, value] of Object.entries(vars)) {
        target.style.setProperty(property, String(value));
      }

      active.delete(target);

      return;
    }

    active.set(
      target,
      animator.to(target, {
        ...vars,
        duration: down ? 0.08 : 0.18,
        ease: 'power3.out',
        snap: { '--pressed-edge': 1 },
        onComplete: () => active.delete(target),
      }),
    );
  }

  function closest(target: EventTarget | null) {
    const node = target instanceof Element ? target.closest<HTMLElement>(interactive) : null;

    return node?.matches(':disabled,[aria-disabled="true"]') ? null : node;
  }

  function hover(event: PointerEvent) {
    if (event.pointerType === 'touch') {
      return;
    }

    const next = closest(event.type === 'pointerout' ? event.relatedTarget : event.target);

    if (next === hovered) {
      return;
    }

    const old = hovered;
    hovered = next;
    draw(old);
    draw(next);
  }

  function focus(event: FocusEvent) {
    const next = closest(event.type === 'focusout' ? event.relatedTarget : event.target);
    const old = focused;
    focused = next?.matches(':focus-visible') ? next : null;
    draw(old);
    draw(focused);
  }

  function press(event: PointerEvent | KeyboardEvent) {
    if (event instanceof KeyboardEvent && (!['Enter', ' '].includes(event.key) || event.repeat)) {
      return;
    }

    const old = pressed;
    pressed =
      event.type === 'pointerdown' || event.type === 'keydown' ? closest(event.target) : null;
    draw(old);
    draw(pressed);
  }

  function reset() {
    const previous = [hovered, focused, pressed];
    hovered = focused = pressed = null;
    previous.forEach(draw);

    for (const tween of active.values()) {
      tween.progress(1);
    }

    active.clear();
  }

  document.addEventListener('pointerover', hover);
  document.addEventListener('pointerout', hover);
  document.addEventListener('focusin', focus);
  document.addEventListener('focusout', focus);

  for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'keydown', 'keyup'] as const) {
    document.addEventListener(type, press, true);
  }

  window.addEventListener('blur', reset);
  motion.addEventListener('change', reset);

  return () => {
    document.removeEventListener('pointerover', hover);
    document.removeEventListener('pointerout', hover);
    document.removeEventListener('focusin', focus);
    document.removeEventListener('focusout', focus);

    for (const type of ['pointerdown', 'pointerup', 'pointercancel', 'keydown', 'keyup'] as const) {
      document.removeEventListener(type, press, true);
    }

    window.removeEventListener('blur', reset);
    motion.removeEventListener('change', reset);
    reset();
  };
}
