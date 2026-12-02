'use client';

import type { ReactNode } from 'react';
import { OperationSection, type ApiSection } from './operation-layout';

/**
 * A switched operation section (`request`, `response`, `errors`). Keeps an
 * accessible heading anchor (`#request`, etc.) without repeating the active
 * tab label visibly below the tab bar.
 */
export function Fold({
  id,
  title,
  meta,
  children,
}: {
  id: ApiSection;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <OperationSection id={id} className="pb-6">
      <h2 id={id} className="sr-only scroll-mt-28">
        {title}
      </h2>
      {meta ? <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-faint">{meta}</div> : null}
      {children}
    </OperationSection>
  );
}
