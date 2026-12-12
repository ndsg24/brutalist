import { gsap } from 'gsap';

export function printTimeline(item: HTMLElement) {
  const cue = item.dataset.printCue;

  if (cue === 'collection') {
    return;
  }

  const delay = parseFloat(item.style.getPropertyValue('--cue-delay')) / 1000 || 0;
  const context = gsap.context(() => {
    const timeline = gsap.timeline({
      delay,
      defaults: { duration: 0.6, ease: 'power3.out', clearProps: 'transform,clipPath,opacity' },
    });

    if (cue === 'step' || cue === 'question') {
      const rule = item.querySelector(":scope > [data-name='Rule']");

      if (rule) {
        timeline.from(rule, { scaleX: 0.12, transformOrigin: 'left center' }, 0);
      }

      const title = item.querySelector(':scope > p:first-of-type');

      if (title) {
        timeline.from(title, { y: 5 }, 0.04);
      }
    } else if (cue === 'portrait' || cue === 'reel') {
      const photo = item.querySelector('img');

      if (photo) {
        timeline.from(photo, { clipPath: 'inset(0 0 9% 0)', duration: 0.82 }, 0);
      }
    } else if (cue === 'map') {
      const pin = item.querySelector("[data-name='Location radius']");

      if (pin) {
        timeline.from(pin, { scale: 0.82, opacity: 0.65 }, 0);
      }
    } else {
      timeline.from(item, { y: 6, clipPath: 'inset(-6% -5% 12% -5%)' }, 0);
    }
  }, item);

  return () => context.revert();
}
