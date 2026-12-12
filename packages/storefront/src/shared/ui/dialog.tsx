'use client';

import { useAnimate } from 'framer-motion/mini';
import { useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';

export function Dialog({
  label,
  onClose,
  children,
  anchor,
}: {
  label: string;
  onClose: () => void;
  children: ReactNode;
  anchor?: RefObject<HTMLElement | null>;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const previousLabel = useRef(label);
  const [surface, animate] = useAnimate<HTMLDivElement>();
  useLayoutEffect(() => {
    const d = ref.current;
    const active = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const previousGutter = root.style.scrollbarGutter;

    if (anchor && window.innerWidth > root.clientWidth) {
      root.style.scrollbarGutter = 'stable';
    }

    d?.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      d?.close();
      document.body.style.overflow = old;

      if (anchor) {
        root.style.scrollbarGutter = previousGutter;
      }

      active?.focus({ preventScroll: true });
    };
  }, [anchor]);
  useLayoutEffect(() => {
    const origin = anchor?.current;
    const dialog = ref.current;

    if (!origin || !dialog) {
      return;
    }

    const place = () => {
      const { left, top, bottom, right } = origin.getBoundingClientRect();
      dialog.style.setProperty('--tools-left', left + 'px');
      dialog.style.setProperty('--tools-top', top + 'px');
      dialog.style.setProperty('--tools-end', right + 'px');
      dialog.style.setProperty('--tools-bottom', bottom + 'px');
    };

    place();
    const observer = new ResizeObserver(place);
    observer.observe(origin.parentElement ?? origin);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place);
    };
  }, [anchor]);
  useLayoutEffect(() => {
    const panel = surface.current;
    const changedStep = previousLabel.current !== label;
    previousLabel.current = label;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const dialog = ref.current;

    if (anchor || !panel || !dialog || preference.matches) {
      return;
    }

    const sheetDistance = getComputedStyle(dialog)
      .getPropertyValue('--sheet-entry-distance')
      .trim();

    if (sheetDistance && changedStep) {
      return;
    }

    const playback = animate(
      sheetDistance ? dialog : panel,
      sheetDistance
        ? { transform: [`translateY(${sheetDistance})`, 'translateY(0px)'] }
        : {
            transform: ['translateY(16px)', 'translateY(-2px)', 'translateY(0px)'],
            opacity: [0.84, 1],
          },
      { duration: 0.34, ease: [0.2, 0.75, 0.25, 1] },
    );

    const finish = () => {
      if (preference.matches) {
        playback.complete();
      }
    };

    preference.addEventListener('change', finish);

    return () => {
      preference.removeEventListener('change', finish);
      playback.cancel();
    };
  }, [animate, anchor, label, surface]);

  return (
    <dialog
      ref={ref}
      className={anchor ? 'dialog menu-dialog' : 'dialog'}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div ref={surface}>{children}</div>
    </dialog>
  );
}
