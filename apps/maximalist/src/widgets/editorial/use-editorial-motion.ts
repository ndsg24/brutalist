import { useEffect, useRef } from 'react';

export function useEditorialMotion(alternateArt: boolean) {
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = main.current;

    if (!root) {
      return;
    }

    const preference = matchMedia('(prefers-reduced-motion: no-preference)');
    let dispose: VoidFunction | undefined;

    function sync() {
      dispose?.();

      if (!preference.matches || !root) {
        return;
      }

      const cleanups: VoidFunction[] = [];
      let active = true;

      function attach(setup: Promise<VoidFunction | false>) {
        void setup
          .then((stop) => {
            if (!stop) {
              return;
            }

            if (active) {
              cleanups.push(stop);
            } else {
              stop();
            }
          })
          .catch(() => {
            /* Motion is optional when a chunk is unavailable. */
          });
      }

      const page = root;
      attach(import('./ribbon-motion').then((m) => active && m.observeCatalogRibbon(page)));
      attach(import('./section-motion').then((m) => active && m.observeSectionArtwork(page)));

      // Anchor navigation and restored scroll positions can enter below the cover.
      function connectScroll() {
        attach(import('./scroll-print').then((m) => active && m.connectScrollPrint(page)));
      }

      if (window.scrollY > 0) {
        connectScroll();
      } else {
        window.addEventListener('scroll', connectScroll, { passive: true, once: true });
      }

      dispose = () => {
        active = false;
        window.removeEventListener('scroll', connectScroll);
        cleanups.forEach((stop) => stop());
      };
    }

    sync();
    preference.addEventListener('change', sync);

    return () => {
      preference.removeEventListener('change', sync);
      dispose?.();
    };
  }, [alternateArt]);

  return main;
}
