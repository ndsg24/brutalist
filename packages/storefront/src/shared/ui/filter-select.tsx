'use client';

import { useTranslation } from 'react-i18next';
import Image from 'next/image';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

interface Props {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
}

/** Select-only combobox. Focus stays on the trigger while the list is open. */
export function FilterSelect({ label, options, value, onChange }: Props) {
  const { t: translate } = useTranslation('common');

  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const choices = ['', ...new Set(options)];
  const selected = Math.max(0, choices.indexOf(value));
  const open = active !== null;
  const search = useRef({ text: '', at: 0 });
  const title = (v: string) => v || translate('allOptions');

  const choose = (index: number) => {
    onChange(choices[index]);
    setActive(null);
    trigger.current?.focus();
  };

  useEffect(() => {
    if (!open) {
      return;
    }

    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) {
        setActive(null);
      }
    };

    document.addEventListener('pointerdown', outside);

    return () => document.removeEventListener('pointerdown', outside);
  }, [open]);
  useEffect(() => {
    if (active !== null) {
      document.getElementById(id + '-' + active)?.scrollIntoView({ block: 'nearest' });
    }
  }, [active, id]);

  const keydown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const key = event.key;

    if (key === 'Tab') {
      setActive(null);

      return;
    }

    if (key === 'Escape' && open) {
      event.preventDefault();
      setActive(null);

      return;
    }

    if (['Enter', ' '].includes(key)) {
      event.preventDefault();

      if (active === null) {
        setActive(selected);
      } else {
        choose(active);
      }

      return;
    }

    if (['ArrowUp', 'ArrowDown', 'End', 'Home'].includes(key)) {
      event.preventDefault();
      setActive(
        key === 'Home'
          ? 0
          : key === 'End'
            ? choices.length - 1
            : Math.min(
                choices.length - 1,
                Math.max(0, (active ?? selected) + (key === 'ArrowDown' ? 1 : -1)),
              ),
      );
    } else if (key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const now = Date.now();
      const prefix =
        (now - search.current.at < 650 ? search.current.text : '') + key.toLocaleLowerCase();
      search.current = { text: prefix, at: now };
      const next = choices.findIndex((v) => title(v).toLocaleLowerCase().startsWith(prefix));

      if (next >= 0) {
        event.preventDefault();

        if (open) {
          setActive(next);
        } else {
          onChange(choices[next]);
        }
      }
    }
  };

  return (
    <div
      ref={root}
      className="filter-select"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setActive(null);
        }
      }}
    >
      <button
        data-press="utility"
        ref={trigger}
        type="button"
        className="filter-trigger"
        role="combobox"
        aria-label={label}
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="listbox"
        aria-activedescendant={open ? id + '-' + active : undefined}
        onKeyDown={keydown}
        onClick={() => setActive(open ? null : selected)}
      >
        {label}
        <span className="filter-value">
          {value}
          <Image width={16} height={16} src="/design/expand-2426aac5aab20c9e.svg" alt="" />
        </span>
      </button>
      <ul className="filter-options" id={id} role="listbox" aria-label={label} hidden={!open}>
        {choices.map((v, i) => (
          <li
            key={v}
            role="option"
            id={id + '-' + i}
            aria-selected={v === value}
            data-active={active === i}
            onPointerDown={(e) => e.preventDefault()}
            onClick={() => choose(i)}
          >
            {title(v)}
          </li>
        ))}
      </ul>
    </div>
  );
}
