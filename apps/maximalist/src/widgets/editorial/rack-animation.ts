import { gsap } from 'gsap';
import { paperSwingFrames } from './paper-swing';

const tagSelector = 'button[data-brand-slot]';
const amplitudes = [18, -15, 16, -13];

// Resting rotations belong to the artwork. Animate the paper about its metal eyelet.
export function animateRack(rack: HTMLElement) {
  const activeTags = () =>
    Array.from(rack.querySelectorAll<HTMLElement>(tagSelector)).filter(
      (tag) => !tag.closest('[inert]') && tag.getClientRects().length > 0,
    );
  const playing = new Map<Element, Animation>();

  function play(node: Element, id: string, frames: Keyframe[], duration: number, delay = 0) {
    playing.get(node)?.cancel();
    const animation = node.animate(frames, { id, duration, delay, fill: 'backwards' });
    playing.set(node, animation);
    animation.onfinish = () => playing.delete(node);
  }

  function swing(tag: HTMLElement, id: string, strength: number, delay: number, twist = 0) {
    const duration = id === 'rack-arrival' ? 1050 : 880;
    const frames = paperSwingFrames(
      getComputedStyle(tag).transform,
      strength,
      twist,
      duration,
      id === 'rack-arrival',
    );
    play(tag, id, frames, duration, delay);
  }

  let index = Number(rack.dataset.brandGroup ?? 0);
  const rail = rack.querySelectorAll('.rack-crossbar');
  let railPrint: gsap.Context | undefined;
  const arrival = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) {
        return;
      }

      arrival.disconnect();
      railPrint = gsap.context(() => {
        if (rail.length) {
          gsap.from(rail, {
            scaleX: 0.12,
            opacity: 0.4,
            transformOrigin: 'left',
            duration: 0.42,
            clearProps: 'transform,opacity',
          });
        }
      });
      activeTags().forEach((tag, i) => swing(tag, 'rack-arrival', amplitudes[i], i * 70));
      rack.dataset.rackEntered = '';
    },
    { threshold: 0.18 },
  );
  arrival.observe(rack);

  function touch(event: Event) {
    if (!(event.target instanceof Element)) {
      return;
    }

    const tag = event.target.closest<HTMLElement>(tagSelector);

    if (!tag) {
      return;
    }

    if (event instanceof PointerEvent) {
      if (
        (event.type === 'pointerover' &&
          event.pointerType !== 'mouse' &&
          event.pointerType !== 'pen') ||
        (event.type === 'pointerup' && event.pointerType !== 'touch') ||
        (event.relatedTarget instanceof Node && tag.contains(event.relatedTarget))
      ) {
        return;
      }

      // A swinging edge can cross a stationary pointer. A strike already in flight finishes first.
      if (playing.get(tag)?.id === 'rack-touch') {
        return;
      }
    } else if (!tag.matches(':focus-visible')) {
      return;
    }

    const slot = Number(tag.dataset.brandSlot);
    const reader = tag.querySelector('.barcode-reader');

    if (reader) {
      play(
        reader,
        'read-barcode',
        [
          { transform: 'scaleX(0.35) translateY(0)', opacity: 0 },
          { transform: 'scaleX(1) translateY(0)', opacity: 1, offset: 0.16 },
          { transform: 'scaleX(1) translateY(260%)', opacity: 1, offset: 0.74 },
          { transform: 'scaleX(0.25) translateY(285%)', opacity: 0 },
        ],
        430,
      );
    }

    swing(tag, 'rack-touch', Math.sign(amplitudes[slot]) * 10, 0, 13);
  }

  rack.addEventListener('pointerover', touch);
  rack.addEventListener('focusin', touch);
  rack.addEventListener('pointerup', touch);

  return {
    turn(direction: number) {
      const next = Number(rack.dataset.brandGroup ?? 0);
      const from = rack.style.getPropertyValue('--moving-index') || index;
      index = next;
      gsap.fromTo(
        rack,
        { '--moving-index': from },
        { '--moving-index': next, duration: 0.42, ease: 'power3.out', overwrite: true },
      );
      arrival.disconnect();
      rack.dataset.rackEntered = '';
      const tags = activeTags();
      tags.forEach((tag, i) => {
        const order = direction > 0 ? i : tags.length - 1 - i;
        const delay = order * 50;
        swing(tag, 'rack-turn', direction * amplitudes[i] * 0.86, delay, direction * 55);
        const logo = tag.querySelector(
          tag.dataset.alternate === 'true'
            ? '.alternate-logo'
            : ':scope > [data-name]:nth-child(2)',
        );

        if (logo) {
          const inset = direction > 0 ? '0 100% 0 0' : '0 0 0 100%';
          play(
            logo,
            'rack-print',
            [
              { clipPath: `inset(${inset})`, offset: 0 },
              {
                clipPath: `inset(${inset})`,
                offset: 0.22,
                easing: 'cubic-bezier(0.23, 0.66, 0.38, 1)',
              },
              { clipPath: 'inset(0 0% 0 0%)', offset: 1 },
            ],
            330,
            delay,
          );
        }
      });
    },
    dispose() {
      railPrint?.revert();
      gsap.killTweensOf(rack);
      rack.style.removeProperty('--moving-index');
      arrival.disconnect();
      rack.removeEventListener('pointerover', touch);
      rack.removeEventListener('focusin', touch);
      rack.removeEventListener('pointerup', touch);

      for (const animation of playing.values()) {
        animation.cancel();
      }

      playing.clear();
      delete rack.dataset.rackEntered;
    },
  };
}
