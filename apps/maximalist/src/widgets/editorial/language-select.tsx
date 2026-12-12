import { useEffect, useRef, type KeyboardEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { usePreferences } from '@conce/storefront/features/preferences';
import languageNames from '@conce/storefront/shared/locales/language-names.json';
import { languages } from '@conce/storefront/shared/i18n/resources';
import './language-select.css';

export function LanguageSelect({ onSelect }: { onSelect: () => void }) {
  const { t } = useTranslation('navigation');
  const { language, choose } = usePreferences();
  const current = language;
  const selected = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    selected.current?.focus({ preventScroll: true });
  }, []);

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const options = Array.from(event.currentTarget.querySelectorAll('button'));
    const index = options.indexOf(event.target as HTMLButtonElement);

    if (index < 0) {
      return;
    }

    let next: number;

    switch (event.key) {
      case 'ArrowDown':
        next = (index + 1) % options.length;
        break;
      case 'ArrowUp':
        next = (index + options.length - 1) % options.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = options.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    options[next].focus();
  }

  return (
    <section className="language-sheet" lang={current} aria-labelledby="language-heading">
      <h2 id="language-heading">{t('language')}</h2>
      <div onKeyDown={move}>
        {languages.map((code) => (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={code === current}
            ref={code === current ? selected : undefined}
            onClick={() => {
              choose(code);
              onSelect();
            }}
          >
            <small aria-hidden="true">{code.toUpperCase()}</small>
            <span>{languageNames[code]}</span>
            {current === code && <b aria-hidden="true">✓</b>}
          </button>
        ))}
      </div>
    </section>
  );
}
