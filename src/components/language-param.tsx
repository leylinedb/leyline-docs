'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { selectLanguage } from '@/components/api/code-tabs';

/** The query parameter that names the language a reader arrived for. */
export const LANGUAGE_PARAM = 'lang';

/**
 * A link can name a language (`?lang=Rust`): an SDK's guide sends its
 * reader to the API reference that way. The language is chosen as if the
 * reader had clicked its tab, so every operation they open from there
 * shows that SDK's example. Only a name some tab has is chosen: a mistyped
 * or stale link leaves the language the reader picked before as it was.
 */
export function LanguageParam({ languages }: { languages: string[] }) {
  const pathname = usePathname();
  // By value: a new array with the same names is not a reason to choose again.
  const known = languages.join('\n');
  useEffect(() => {
    const asked = new URLSearchParams(window.location.search).get(LANGUAGE_PARAM);
    if (asked && known.split('\n').includes(asked)) selectLanguage(asked);
  }, [pathname, known]);
  return null;
}
