import { scroll } from 'framer-motion/dom';
import { gsap } from 'gsap';

type ViewportOffset = [number, number];

export function connectScrollPrint(root: HTMLElement) {
  const media = gsap.matchMedia();

  media.add({ desktop: '(min-width: 700px)', mobile: '(width < 700px)' }, (context) => {
    const desktop = context.conditions?.desktop;
    const cleanups: VoidFunction[] = [];

    function follow(target: Element, timeline: gsap.core.Timeline, [start, end]: ViewportOffset) {
      cleanups.push(
        scroll((progress) => timeline.progress(progress), {
          target,
          offset: [
            [0, start],
            [0, end],
          ],
        }),
      );
    }

    for (const rule of root.querySelectorAll<HTMLElement>('.press-registration')) {
      const section = rule.closest('section')!;
      const ink = gsap.timeline({ paused: true, defaults: { ease: 'none' } });
      ink
        .fromTo(
          rule,
          { clipPath: 'inset(0% 100% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.58 },
        )
        .to(rule, { clipPath: 'inset(0% 0% 0% 100%)', duration: 0.42 });
      follow(section, ink, [1, 0.52]);
    }

    const board = root.querySelector<HTMLElement>(
      desktop ? '#collections .desktop-art' : '#collections .mobile-art',
    )!;
    const photos = board.querySelectorAll<HTMLElement>("a[data-name^='Photo /']");
    photos.forEach((photo, index) => {
      // Side-by-side prints start one after the other. Stacked prints use their own viewport entry.
      const stagger = desktop ? index * 0.04 : 0;
      const pass = gsap.timeline({ paused: true });
      pass.fromTo(
        photo,
        { '--photo-trim': '8%' },
        { '--photo-trim': '0%', duration: 1, ease: 'power1.out' },
      );
      follow(photo, pass, [0.99 - stagger, 0.62 - stagger]);
    });

    for (const caption of board.querySelectorAll<HTMLElement>('[data-print-caption]')) {
      const imprint = gsap.timeline({ paused: true });
      imprint.fromTo(
        caption,
        { '--label-lift': '8px' },
        { '--label-lift': '0px', duration: 1, ease: 'power2.out' },
      );
      follow(caption.parentElement!, imprint, [0.99, 0.82]);
    }

    return () => {
      for (const stop of cleanups) {
        stop();
      }
    };
  });

  return () => media.revert();
}
