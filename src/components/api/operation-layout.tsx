'use client';

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

export type ApiSection = 'request' | 'response' | 'errors' | 'examples' | 'code';
const SECTIONS: ApiSection[] = ['request', 'response', 'errors', 'examples', 'code'];
const SECTION_LABELS: Record<ApiSection, string> = {
  request: 'Request',
  response: 'Response',
  errors: 'Errors',
  examples: 'Examples',
  code: 'Code',
};

function sectionForHash(hash: string): ApiSection | undefined {
  return SECTIONS.find((section) => hash === `#${section}` || hash.startsWith(`#${section}-`));
}

const OperationView = createContext<{ section: ApiSection; selectSection: (section: ApiSection) => void } | null>(null);
export const useOperationView = () => useContext(OperationView);

/** Hidden sections remain searchable through the browser's beforematch event. */
export function OperationSection({ id, children, className }: { id: ApiSection; children: ReactNode; className?: string }) {
  const view = useOperationView();
  const ref = useRef<HTMLDivElement>(null);
  const select = view?.selectSection;
  const inactive = view != null && view.section !== id;
  useLayoutEffect(() => {
    // React treats hidden as a boolean; the DOM attribute has a searchable mode.
    if (inactive) ref.current?.setAttribute('hidden', 'until-found');
    else ref.current?.removeAttribute('hidden');
  }, [inactive]);
  useEffect(() => {
    const node = ref.current;
    const reveal = () => select?.(id);
    node?.addEventListener('beforematch', reveal);
    return () => node?.removeEventListener('beforematch', reveal);
  }, [id, select]);
  return (
    <div
      ref={ref}
      id={`api-panel-${id}`}
      role="region"
      aria-labelledby={id}
      data-api-section={id}
      data-active={view?.section === id}
      className={className}
    >
      {children}
    </div>
  );
}

/** Operation pages show Request, Response, Errors, Examples, and Code as switched sections. */
export function OperationLayout({ intro, main, side, code }: { intro: ReactNode; main: ReactNode; side?: ReactNode; code?: ReactNode }) {
  const [section, setSection] = useState<ApiSection>('request');
  const pathname = usePathname();
  const visibleSections = SECTIONS.filter((id) => (id === 'examples' ? !!side : id === 'code' ? !!code : true));
  const selectSection = useCallback((next: ApiSection) => {
    setSection(next);
    document.documentElement.dataset.docsSection = next;
  }, []);
  useLayoutEffect(() => {
    document.documentElement.dataset.docsLayoutReady = 'true';
    return () => {
      delete document.documentElement.dataset.docsLayoutReady;
    };
  }, []);
  useEffect(() => {
    const reveal = (event?: Event) => {
      const hash = event instanceof CustomEvent ? (event.detail as string) : location.hash;
      const next = sectionForHash(hash);
      if (!next) return;
      selectSection(next);
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }));
    };
    selectSection(sectionForHash(location.hash) ?? 'request');
    reveal();
    window.addEventListener('hashchange', reveal);
    window.addEventListener('leyline:reveal-section', reveal);
    return () => {
      window.removeEventListener('hashchange', reveal);
      window.removeEventListener('leyline:reveal-section', reveal);
    };
  }, [pathname, selectSection]);

  return (
    <OperationView.Provider value={{ section, selectSection }}>
      <div id="overview" className="scroll-mt-28">
        {intro}
      </div>
      <div className="api-section-controls not-prose" role="group" aria-label="API sections">
        {visibleSections.map((id) => (
          <button
            key={id}
            type="button"
            aria-controls={`api-panel-${id}`}
            aria-pressed={section === id}
            onClick={() => selectSection(id)}
          >
            {SECTION_LABELS[id]}
          </button>
        ))}
      </div>
      <div className="api-operation">
        <div className="api-reference-sections min-w-0">{main}</div>
        {side || code ? (
          <aside className="api-examples not-prose">
            {side ? (
              <OperationSection id="examples" className="api-example-content">
                {side}
              </OperationSection>
            ) : null}
            {code ? (
              <OperationSection id="code" className="api-example-content">
                {code}
              </OperationSection>
            ) : null}
          </aside>
        ) : null}
      </div>
    </OperationView.Provider>
  );
}
