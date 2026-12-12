import { printTimeline } from './print-timeline';

// Observe the actual artwork. A mobile collection or FAQ may be several
// screens tall, while several desktop sections can share the same row.
const subjects = {
  heading:
    "#collections [data-name='Editorial selection'] > p:first-of-type, #purchase-guide [data-name*='·   Purchase guide'] > p:first-of-type, #questions [data-name*='·   Help'] > p:first-of-type, #suppliers [data-name*='·   Suppliers'] > p:first-of-type",
  collection: "#collections a[data-name^='Photo /']",
  step: "#purchase-guide button[data-name^='Step ']",
  reel: "#community button[data-name^='Reel ·']",
  count: '#community [data-community-count]',
  portrait: "#story [data-name^='Portrait /']",
  stamp: "#story [data-name^='CCP '], #suppliers button[data-name$='Offer stock']",
  map: "#store [data-name^='Map /']",
  question: "#questions button[data-name^='Question /']",
  signature: "#contact [data-name='Brand / Home']",
} as const;

export function observeSectionArtwork(root: HTMLElement) {
  const subjectsInDOM: HTMLElement[] = [];
  const timelines = new Map<Element, () => void>();
  const observer = new IntersectionObserver(
    (entries) => {
      for (const {
        target,
        isIntersecting,
        intersectionRatio,
        intersectionRect,
        rootBounds,
      } of entries) {
        if (
          isIntersecting &&
          (intersectionRatio >= 0.2 ||
            intersectionRect.height >= (rootBounds?.height ?? innerHeight) * 0.4)
        ) {
          observer.unobserve(target);
          target.setAttribute('data-in-view', '');
          const stop = printTimeline(target as HTMLElement);

          if (stop) {
            timelines.set(target, stop);
          }
        }
      }
    },
    { threshold: [0, 0.1, 0.2, 0.4], rootMargin: '0px 0px -16px' },
  );

  const variants = root.querySelectorAll('.art');

  for (const [cue, selector] of Object.entries(subjects)) {
    for (const art of variants) {
      art.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
        element.dataset.printCue = cue;
        element.style.setProperty('--cue-delay', Math.min(index, 3) * 55 + 'ms');
        observer.observe(element);
        subjectsInDOM.push(element);
      });
    }
  }

  return () => {
    observer.disconnect();

    for (const stop of timelines.values()) {
      stop();
    }

    timelines.clear();

    for (const el of subjectsInDOM) {
      delete el.dataset.printCue;
      delete el.dataset.inView;
      el.style.removeProperty('--cue-delay');
    }
  };
}
