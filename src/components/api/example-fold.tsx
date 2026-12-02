'use client';

import { useState, type ReactNode } from 'react';
import { ChevronRightIcon } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

/**
 * A collapsible scenario card in an operation's Examples section.
 * Keeps folded examples searchable via `hiddenUntilFound`.
 */
export function ExampleFold({
  defaultOpen = false,
  header,
  children,
}: {
  defaultOpen?: boolean;
  header: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="@container rounded-xl border bg-card/35">
      <CollapsibleTrigger className="group/example flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-left transition-colors hover:bg-plate/40 data-[panel-open]:rounded-b-none">
        <ChevronRightIcon className="size-4 shrink-0 text-faint transition-transform duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)] group-data-[panel-open]/example:rotate-90 motion-reduce:transition-none" />
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2">{header}</span>
      </CollapsibleTrigger>
      <CollapsibleContent hiddenUntilFound>
        <div className="flex flex-col gap-3 border-t px-4 pt-3 pb-4">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
