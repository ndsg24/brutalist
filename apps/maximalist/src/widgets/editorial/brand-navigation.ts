import {
  createContext,
  useEffect,
  useState,
  type Dispatch,
  type RefObject,
  type SetStateAction,
} from 'react';
import { brandGroups } from './brand-tag';

const readingTime = 7000;
const visibleFraction = 0.25;

export const BrandNavigation = createContext<{
  playing: boolean;
  togglePlayback(): void;
  select(index: number): void;
}>({
  playing: false,
  togglePlayback: () => {},
  select: () => {},
});

export function useBrandNavigation(
  section: RefObject<HTMLElement | null>,
  setGroup: Dispatch<SetStateAction<number>>,
  dialogOpen: boolean,
) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const followPreference = () => setPlaying(!motion.matches);
    followPreference();
    motion.addEventListener('change', followPreference);

    return () => motion.removeEventListener('change', followPreference);
  }, []);

  useEffect(() => {
    const rack = section.current;

    if (!rack || !playing || dialogOpen) {
      return;
    }

    const listeners = new AbortController();
    const { signal } = listeners;
    let visible = false;
    let holding = false;
    let timer: ReturnType<typeof setInterval>;

    function schedule() {
      clearInterval(timer);

      if (!visible || document.hidden || holding) {
        return;
      }

      timer = setInterval(() => {
        if (document.querySelector('dialog:modal')) {
          return;
        }

        if (
          matchMedia('(any-hover: hover)').matches &&
          rack?.querySelector('.rack-viewport:hover')
        ) {
          return;
        }

        setGroup((current) => (current + 1) % brandGroups.length);
      }, readingTime);
    }

    function takeControl(event: Event) {
      if (event.target instanceof Element && !event.target.closest('[data-rack-playback]')) {
        clearInterval(timer);
        setPlaying(false);
      }
    }

    function hold() {
      holding = true;
      clearInterval(timer);
    }

    function release() {
      if (!holding) {
        return;
      }

      holding = false;
      schedule();
    }

    function onWheel(event: WheelEvent) {
      if (!event.ctrlKey && (event.shiftKey || Math.abs(event.deltaX) > Math.abs(event.deltaY))) {
        takeControl(event);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= visibleFraction;
        schedule();
      },
      { threshold: visibleFraction },
    );
    observer.observe(rack);
    document.addEventListener('visibilitychange', schedule, { signal });
    document.addEventListener('pointerup', release, { capture: true, signal });
    document.addEventListener('pointercancel', release, { capture: true, signal });
    rack.addEventListener('pointerdown', hold, { capture: true, signal });
    rack.addEventListener('focusin', takeControl, { signal });
    rack.addEventListener('click', takeControl, { signal });
    rack.addEventListener('wheel', onWheel, { passive: true, signal });

    return () => {
      clearInterval(timer);
      observer.disconnect();
      listeners.abort();
    };
  }, [section, setGroup, playing, dialogOpen]);

  return {
    playing,
    togglePlayback: () => setPlaying((enabled) => !enabled),
    select(index: number) {
      setPlaying(false);
      setGroup(index);
    },
  };
}
