'use client';

import { useState, type ReactNode } from 'react';
import { ChevronRightIcon } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

/**
 * A field's own fields, folded under it: "Show 2 fields". The panel stays in
 * the page while folded (hidden until found), so find-in-page reaches a
 * nested field and opens it.
 */
export function NestedFields({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="mt-2">
      <CollapsibleTrigger className="group/nested inline-flex min-h-10 items-center gap-1.5 rounded-md py-1 text-[0.8125rem] font-medium text-muted-foreground hover:text-foreground">
        <ChevronRightIcon className="size-3.5 transition-transform duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)] group-data-[panel-open]/nested:rotate-90 motion-reduce:transition-none" />
        {open ? 'Hide' : 'Show'} {label}
      </CollapsibleTrigger>
      <CollapsibleContent hiddenUntilFound>
        <div className="api-nested-fields @container">{children}</div>
      </CollapsibleContent>
    </Collapsible>
  );
}
