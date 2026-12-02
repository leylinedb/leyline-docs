'use client';

import type { ReactNode } from 'react';
import { PlateList } from '@/components/ui/plate-list';

export function ReferenceList({ children }: { children: ReactNode }) {
  return <div className="not-prose @container mt-3 rounded-lg border bg-card p-1">
    <PlateList label="Reference entries"><ul className="divide-y divide-border/60">{children}</ul></PlateList>
  </div>;
}
