import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { useTranslation } from 'react-i18next';

import { BrandGroup, brandGroups } from './brand-tag';
import { BrandNavigation } from './brand-navigation';
import { Copy } from '@conce/storefront/shared/ui/atoms/artwork-copy';

const desktopArt = '(min-width: 700px)';
const isDesktop = () => matchMedia(desktopArt).matches;

function subscribe(notify: () => void) {
  const query = matchMedia(desktopArt);
  query.addEventListener('change', notify);

  return () => query.removeEventListener('change', notify);
}

const server = () => null;

export function RackInstructions() {
  return <Copy message="rackInstructions" />;
}

// Only the visible artwork needs four interactive slides. Both variants have
// first-group content for the initial server render.
export function BrandRail({ children, mobile = false }: { children: ReactNode; mobile?: boolean }) {
  const desktop = useSyncExternalStore(subscribe, isDesktop, server);

  return desktop !== null && desktop !== mobile ? <Carousel>{children}</Carousel> : children;
}

function Carousel({ children }: { children: ReactNode }) {
  const group = useContext(BrandGroup);
  const { playing, togglePlayback, select } = useContext(BrandNavigation);
  const { t } = useTranslation('artwork');
  const { t: common } = useTranslation('common');
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; left: number; active: boolean } | null>(
    null,
  );
  const contact = useRef<{ x: number; y: number } | null>(null);
  const swallowClick = useRef(false);
  const settle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastSettled = useRef<number | null>(null);
  const initial = useRef(true);
  const label = common('brandCarousel');
  const last = brandGroups.length - 1;
  const playbackLabel = t(playing ? 'pauseBrands' : 'playBrands');

  function moveTo(index: number, instant = false) {
    const el = viewport.current;

    if (!el) {
      return;
    }

    delete el.dataset.nativeSwipe;
    el.scrollTo({
      left:
        el.children[index].getBoundingClientRect().left -
        el.getBoundingClientRect().left +
        el.scrollLeft,
      behavior:
        instant || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  const selected = useRef(group);
  useLayoutEffect(() => {
    if (lastSettled.current !== group) {
      moveTo(group, initial.current || Math.abs(selected.current - group) > 1);
    }

    initial.current = false;
    lastSettled.current = null;
    selected.current = group;
  }, [group]);
  useEffect(() => {
    const rail = viewport.current;

    if (!rail) {
      return;
    }

    let width = rail.clientWidth;
    const observer = new ResizeObserver(() => {
      if (width === rail.clientWidth) {
        return;
      }

      width = rail.clientWidth;
      clearTimeout(settle.current);
      moveTo(selected.current, true);
    });
    observer.observe(rail);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');

    function settleImmediately() {
      if (!motion.matches) {
        return;
      }

      clearTimeout(settle.current);
      moveTo(selected.current, true);
    }

    motion.addEventListener('change', settleImmediately);

    return () => {
      motion.removeEventListener('change', settleImmediately);
      observer.disconnect();
      clearTimeout(settle.current);
    };
  }, []);

  function syncSelection() {
    clearTimeout(settle.current);
    const rail = viewport.current;

    if (contact.current && rail?.dataset.nativeSwipe === undefined) {
      return;
    }

    if (rail && rail.dataset.nativeSwipe !== undefined && !drag.current?.active) {
      const nearest = Math.max(0, Math.min(last, Math.round(rail.scrollLeft / rail.clientWidth)));

      if (nearest !== group) {
        lastSettled.current = nearest;
        select(nearest);
      }
    }

    // Touch and trackpad use native scrolling and snapping, including momentum.
    settle.current = setTimeout(() => {
      const el = viewport.current;

      if (!el || drag.current?.active || contact.current) {
        return;
      }

      const index = Math.max(0, Math.min(last, Math.round(el.scrollLeft / el.clientWidth)));

      if (el.dataset.nativeSwipe === undefined) {
        const offset =
          el.children[selected.current].getBoundingClientRect().left -
          el.getBoundingClientRect().left;

        if (Math.abs(offset) > 1) {
          moveTo(selected.current, true);
        }

        return;
      }

      delete el.dataset.nativeSwipe;
      lastSettled.current = index;
      select(index);
    }, 140);
  }

  function pointerMove(ev: PointerEvent<HTMLDivElement>) {
    const start = drag.current;

    if (!start || start.id !== ev.pointerId) {
      return;
    }

    const dx = ev.clientX - start.x;
    const dy = ev.clientY - start.y;

    if (!start.active) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) {
        return;
      }

      start.active = true;
      ev.currentTarget.setPointerCapture(ev.pointerId);
      ev.currentTarget.dataset.dragging = '';
      swallowClick.current = true;
    }

    ev.currentTarget.scrollLeft = start.left - dx;
  }

  function release(ev: PointerEvent<HTMLDivElement>, cancelled = false) {
    const start = drag.current;

    if (!start || start.id !== ev.pointerId) {
      return;
    }

    drag.current = null;
    const el = ev.currentTarget;
    delete el.dataset.dragging;

    if (el.hasPointerCapture(ev.pointerId)) {
      el.releasePointerCapture(ev.pointerId);
    }

    if (!start.active) {
      return;
    }

    const dx = start.x - ev.clientX;
    const step =
      cancelled || Math.abs(dx) < 48
        ? 0
        : Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / el.clientWidth));
    const next = Math.max(0, Math.min(last, Math.round(start.left / el.clientWidth) + step));
    moveTo(next);
    select(next);
  }

  return (
    <>
      <div className="rack-crossbar" aria-hidden="true" />
      <div className="rack-controls" role="group" aria-label={label}>
        <button
          type="button"
          data-rack-playback=""
          aria-label={playbackLabel}
          title={playbackLabel}
          onClick={togglePlayback}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d={playing ? 'M6 4h4v16H6zm8 0h4v16h-4z' : 'M7 3.5 21 12 7 20.5z'} />
          </svg>
        </button>
        {([-1, 1] as const).map((step) => {
          const name = t(step < 0 ? 'previousBrands' : 'nextBrands');

          return (
            <button
              key={step}
              type="button"
              aria-label={name}
              title={name}
              onClick={() => select((group + step + brandGroups.length) % brandGroups.length)}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d={step < 0 ? 'M21 12H3m8-8-8 8 8 8' : 'M3 12h18m-8-8 8 8-8 8'} />
              </svg>
            </button>
          );
        })}
      </div>
      <div
        className="rack-viewport"
        ref={viewport}
        role="region"
        aria-label={label}
        tabIndex={0}
        onScroll={syncSelection}
        onWheelCapture={(ev) => {
          if (!ev.ctrlKey && (Math.abs(ev.deltaX) > Math.abs(ev.deltaY) || ev.shiftKey)) {
            ev.currentTarget.dataset.nativeSwipe = '';
          }
        }}
        onPointerDown={(ev) => {
          swallowClick.current = false;

          if (ev.pointerType === 'touch' && ev.isPrimary) {
            const rail = ev.currentTarget;
            clearTimeout(settle.current);
            contact.current = { x: ev.clientX, y: ev.clientY };
            delete rail.dataset.nativeSwipe;
            // Keep the tag under the finger still through the synthesized click.
            rail.scrollTo({ left: rail.scrollLeft, behavior: 'instant' });
          }

          if (ev.pointerType === 'mouse' && ev.button === 0 && ev.isPrimary) {
            drag.current = {
              id: ev.pointerId,
              x: ev.clientX,
              y: ev.clientY,
              left: ev.currentTarget.scrollLeft,
              active: false,
            };
          }
        }}
        onTouchMoveCapture={(ev) => {
          const start = contact.current;
          const finger = ev.touches[0];

          if (!start || !finger) {
            return;
          }

          const dx = Math.abs(finger.clientX - start.x);

          if (dx > 8 && dx > Math.abs(finger.clientY - start.y)) {
            ev.currentTarget.dataset.nativeSwipe = '';
          }
        }}
        onTouchEnd={() => {
          contact.current = null;
          syncSelection();
        }}
        onTouchCancel={() => {
          contact.current = null;
          syncSelection();
        }}
        onPointerMove={pointerMove}
        onPointerUp={(ev) => release(ev)}
        onPointerCancel={(ev) => release(ev, true)}
        onLostPointerCapture={(ev) => release(ev, true)}
        onPointerLeave={() => {
          if (!drag.current?.active) {
            drag.current = null;
          }
        }}
        onDragStart={(ev) => ev.preventDefault()}
        onClickCapture={(ev) => {
          if (swallowClick.current && ev.detail !== 0) {
            ev.preventDefault();
            ev.stopPropagation();
            swallowClick.current = false;
          }
        }}
        onKeyDown={(ev) => {
          if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey) {
            return;
          }

          const targets: Record<string, number> = {
            ArrowLeft: group - 1,
            ArrowRight: group + 1,
            Home: 0,
            End: last,
          };

          if (!(ev.key in targets)) {
            return;
          }

          ev.preventDefault();
          ev.currentTarget.focus({ preventScroll: true });
          select(Math.max(0, Math.min(last, targets[ev.key])));
        }}
      >
        {brandGroups.map((brands, index) => (
          <div className="rack-slide" key={brands[0]} inert={index !== group}>
            <BrandGroup.Provider value={index}>{children}</BrandGroup.Provider>
          </div>
        ))}
      </div>
      <span className="sr-only" role="status" aria-live={playing ? 'off' : 'polite'}>
        {brandGroups[group].join(', ')}
      </span>
    </>
  );
}
