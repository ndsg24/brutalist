'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import './form-pages.css';

// Keep a single set of form controls so editing, tab order and error focus survive a page turn.
export function FormPages({ children }: { children: ReactNode }) {
  const { t } = useTranslation('artwork');
  const flow = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(1);
  const [page, setPage] = useState(0);

  function reveal(element: Element) {
    const track = flow.current;

    if (!track || !track.contains(element) || !track.clientWidth) {
      return;
    }

    const offset = element.getBoundingClientRect().left - track.getBoundingClientRect().left;
    setPage(Math.max(0, Math.floor((offset + 1) / track.clientWidth)));
  }

  useLayoutEffect(() => {
    const track = flow.current!;
    const frame = track.closest('dialog')!;
    const viewport = window.visualViewport;

    function sizeFrame() {
      if (!viewport) {
        return;
      }

      frame.style.setProperty('--form-height', viewport.height + 'px');
      frame.style.setProperty('--form-top', viewport.offsetTop + 'px');
    }

    function measure() {
      if (!track.clientWidth) {
        return;
      }

      const total = Math.max(1, Math.round(track.scrollWidth / track.clientWidth));
      setCount(total);
      setPage((current) => Math.min(current, total - 1));

      if (document.activeElement) {
        reveal(document.activeElement);
      }
    }

    sizeFrame();
    measure();
    const size = new ResizeObserver(measure);
    size.observe(track);
    const content = new MutationObserver(measure);
    content.observe(track, { childList: true, subtree: true, characterData: true });
    viewport?.addEventListener('resize', sizeFrame);
    viewport?.addEventListener('scroll', sizeFrame);
    document.fonts.addEventListener('loadingdone', measure);

    return () => {
      size.disconnect();
      content.disconnect();
      viewport?.removeEventListener('resize', sizeFrame);
      viewport?.removeEventListener('scroll', sizeFrame);
      document.fonts.removeEventListener('loadingdone', measure);
      frame.style.removeProperty('--form-height');
      frame.style.removeProperty('--form-top');
    };
  }, []);

  return (
    <div className="form-pages">
      <div className="form-window">
        <div
          className="form-page-flow"
          ref={flow}
          style={{ transform: `translateX(-${page * 100}%)` }}
          onFocusCapture={(event) => reveal(event.target)}
        >
          {children}
        </div>
      </div>
      {count > 1 && (
        <nav className="form-pager" aria-label={t('formPages')}>
          <button
            data-press="utility"
            type="button"
            disabled={page === 0}
            onClick={() => setPage(page - 1)}
          >
            {t('previousPage')}
          </button>
          <span aria-live="polite">
            {page + 1} / {count}
          </span>
          <button
            data-press="utility"
            type="button"
            disabled={page + 1 >= count}
            onClick={() => setPage(page + 1)}
          >
            {t('nextPage')}
          </button>
        </nav>
      )}
    </div>
  );
}
