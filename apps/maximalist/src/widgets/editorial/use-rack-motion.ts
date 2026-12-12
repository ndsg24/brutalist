import { useEffect, useLayoutEffect, useRef } from 'react';

type RackMotion = ReturnType<typeof import('./rack-animation').animateRack>;

export function useRackMotion(group: number, alternateArt: boolean) {
  const section = useRef<HTMLElement>(null);
  const motion = useRef<RackMotion | null>(null);
  const previous = useRef(group);
  useEffect(() => {
    const rack = section.current;

    if (!rack) {
      return;
    }

    const media = matchMedia('(prefers-reduced-motion: no-preference)');
    let generation = 0;
    let preload: IntersectionObserver | undefined;

    function reset() {
      generation++;
      preload?.disconnect();
      motion.current?.dispose();
      motion.current = null;
    }

    function sync() {
      reset();

      if (!media.matches || !rack) {
        return;
      }

      const token = generation;
      preload = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || token !== generation) {
            return;
          }

          preload?.disconnect();
          void import('./rack-animation')
            .then(({ animateRack }) => {
              if (token === generation) {
                motion.current = animateRack(entry.target as HTMLElement);
              }
            })
            .catch(() => {
              // The native swipe and links remain active if the optional chunk is unavailable.
            });
        },
        { rootMargin: '300px 0px' },
      );
      preload.observe(rack);
    }

    sync();
    media.addEventListener('change', sync);

    return () => {
      media.removeEventListener('change', sync);
      reset();
    };
  }, [alternateArt]);
  useLayoutEffect(() => {
    if (previous.current !== group) {
      motion.current?.turn(Math.sign(group - previous.current));
    }

    previous.current = group;
  }, [group]);

  return section;
}
