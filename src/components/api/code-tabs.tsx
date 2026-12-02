'use client';

import { useSyncExternalStore, type ReactNode } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CopyButton } from './copy-button';

const KEY = 'leyline-sdk';
const EVENT = 'leyline-sdk-change';
let snapshot: string | null = null;
let memoryOnly = false;

// The reader's language, in localStorage (a per-reader convenience) and
// broadcast to every set of tabs on the page. Storage can be missing or
// refuse access; the tabs then simply start on the first language.
function read(): string | null {
  if (memoryOnly) return snapshot;
  try {
    snapshot = localStorage.getItem(KEY);
    return snapshot;
  } catch {
    return snapshot;
  }
}
/** Choose the language every set of example tabs shows, as a reader's click does. */
export function selectLanguage(value: string) {
  write(value);
}

function write(value: string) {
  snapshot = value;
  try {
    localStorage.setItem(KEY, value);
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }));
}
function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export function CodeTabsClient({
  panels,
}: {
  panels: { label: string; code: string; content: ReactNode }[];
}) {
  const stored = useSyncExternalStore(subscribe, read, () => null);
  const value = panels.some((p) => p.label === stored) ? stored! : panels[0].label;
  const current = panels.find((p) => p.label === value)!;
  return (
    <Tabs value={value} onValueChange={(v) => write(String(v))} className="not-fumadocs-codeblock min-w-0 flex-col gap-0 overflow-hidden rounded-xl border bg-card">
      <div className="flex flex-wrap items-center justify-between gap-1 border-b p-1.5">
        <TabsList>
          {panels.map((p) => (
            <TabsTrigger key={p.label} value={p.label} className="px-2">
              {p.label}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex items-center">
          <CopyButton text={current.code} />
        </div>
      </div>
      {panels.map((p) => (
        <TabsContent key={p.label} value={p.label} className="min-w-0">
          {p.content}
        </TabsContent>
      ))}
    </Tabs>
  );
}
