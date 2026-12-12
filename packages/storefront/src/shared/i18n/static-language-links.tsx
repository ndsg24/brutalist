'use client';

import { usePathname } from 'next/navigation';

import names from '../locales/language-names.json';
import { documentLanguages, languages } from './resources';
import { languageRoot, storefrontZone } from './static-language';

export function StaticLanguageLinks({ label }: { label: string }) {
  const path = usePathname() || '/';

  return (
    <noscript>
      <nav aria-label={label} className="static-languages">
        {languages.map((language) => (
          <a
            key={language}
            href={languageRoot(language) + storefrontZone + path}
            hrefLang={documentLanguages[language]}
            lang={documentLanguages[language]}
          >
            {names[language]}
          </a>
        ))}
      </nav>
    </noscript>
  );
}
