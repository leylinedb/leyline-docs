'use client';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Button } from './ui/button';

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useSyncExternalStore(subscribe, clientReady, serverReady);
  const light = hydrated && resolvedTheme === 'light';
  const label = light ? 'Switch to dark theme' : 'Switch to light theme';
  return <Button variant="ghost" size="icon" aria-label={label} title={label} onClick={() => setTheme(light ? 'dark' : 'light')}>
    <SunIcon className="hidden dark:block" /><MoonIcon className="dark:hidden" />
  </Button>;
}
