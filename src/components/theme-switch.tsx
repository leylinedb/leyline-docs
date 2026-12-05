'use client';

import { MonitorIcon, MoonIcon, SunIcon } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

const OPTIONS = [
  { id: 'system', label: 'Use system theme', icon: MonitorIcon },
  { id: 'light', label: 'Switch to light theme', icon: SunIcon },
  { id: 'dark', label: 'Switch to dark theme', icon: MoonIcon },
] as const;

export function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, clientReady, serverReady);
  const current = hydrated ? (theme ?? 'dark') : 'dark';

  const select = (next: 'system' | 'light' | 'dark') => {
    setTheme(next);
    // Mirror choice to the public site's storage key so /, /pricing/, /product/,
    // and /docs/ stay visually aligned when moving between apps.
    try {
      if (next === 'system') localStorage.removeItem('leyline-theme');
      else localStorage.setItem('leyline-theme', next);
    } catch {
      /* Storage can be blocked in private or embedded sessions. */
    }
  };

  return (
    <div
      role="group"
      aria-label="Color theme"
      className="inline-flex shrink-0 items-center gap-0.5 rounded-[7px] border border-border bg-card p-0.5"
    >
      {OPTIONS.map(({ id, label, icon: Icon }) => {
        const active = current === id;
        return (
          <button
            key={id}
            type="button"
            aria-label={label}
            aria-pressed={active}
            title={label}
            onClick={() => select(id)}
            className={`grid size-6 place-items-center rounded-[5px] border transition-colors ${
              active
                ? 'border-(--ley-line-hi) bg-secondary text-foreground'
                : 'border-transparent text-faint hover:text-foreground'
            }`}
          >
            <Icon className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}
