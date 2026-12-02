"use client"

import * as React from "react";
import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from "react";
import { HoverHighlight } from "./hover-highlight";
import { rovingStep } from "@/lib/roving";
import { cn } from "@/lib/utils";

/**
 * A row in a PlateList. Mark it with `data-plate-item`, and `data-current`
 * for the one the list is about (the organization you are in).
 *
 * The row has no fill of its own: the list's shared plate marks hover,
 * keyboard focus and the current row; the text turns to ink under the
 * pointer and to the "on" ink when current, on the same 100ms beat as the
 * tabs and the explorer.
 */
export const PLATE_ITEM = "flex min-h-9 w-full min-w-0 items-center gap-2.5 rounded-md border border-transparent px-2.5 text-left text-sm text-muted-foreground outline-none transition-colors duration-100 hover:text-foreground focus-visible:text-foreground disabled:pointer-events-none disabled:opacity-50 data-current:font-medium data-current:text-on motion-reduce:transition-none [&_svg]:size-4 [&_svg]:shrink-0";

/**
 * A vertical list of choices in a popup, on the console's one moving plate.
 * Arrow keys, Home and End move between rows.
 */
export function PlateList({ label, role = "group", className, children }: { label: string; role?: string; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = (event: KeyboardEvent) => {
    const items = [...(ref.current?.querySelectorAll<HTMLElement>("[data-plate-item]:not(:disabled)") ?? [])];
    const next = rovingStep(event.key, items.indexOf(document.activeElement as HTMLElement), items.length);
    if (next === null) return;
    event.preventDefault();
    items[next].focus();
  };
  return (
    <div ref={ref} role={role} aria-label={label} onKeyDown={onKeyDown} className={cn("relative isolate flex flex-col gap-0.5", className)}>
      <HoverHighlight containerRef={ref} itemSelector="[data-plate-item]" activeSelector="[data-current]" slot="plate-indicator" />
      {children}
    </div>
  );
}

/**
 * A horizontal row of choices on the plate, for tab-like rows that are not
 * Base UI tabs (view switches held in page state or the URL). Mark each
 * button `data-plate-item` and the chosen one `data-current`, and give it
 * the row's own semantics (`role="tab"` + `aria-selected`, or `aria-current`).
 *
 * A `role="tablist"` row behaves as tabs: it is one Tab stop (the current
 * tab), and Left, Right, Home and End move to a tab and choose it, as
 * `TabsList` does.
 */
export function PlateRow({ className, children, onKeyDown, ...props }: React.ComponentProps<"div">) {
  const ref = useRef<HTMLDivElement>(null);
  const tabs = props.role === "tablist";
  const items = () => [...(ref.current?.querySelectorAll<HTMLElement>("[data-plate-item]:not(:disabled)") ?? [])];
  useLayoutEffect(() => {
    if (!tabs) return;
    const all = items();
    const stop = all.find(item => item.hasAttribute("data-current")) ?? all[0];
    for (const item of all) item.tabIndex = item === stop ? 0 : -1;
  });
  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!tabs || event.defaultPrevented || event.key === "ArrowUp" || event.key === "ArrowDown") return;
    const all = items();
    const next = rovingStep(event.key, all.indexOf(document.activeElement as HTMLElement), all.length);
    if (next === null) return;
    event.preventDefault();
    all[next].focus();
    all[next].click();
  };
  return (
    <div ref={ref} onKeyDown={move} className={cn("relative isolate flex flex-wrap items-center gap-1", className)} {...props}>
      <HoverHighlight containerRef={ref} itemSelector="[data-plate-item]" activeSelector="[data-current]" slot="plate-row-indicator" />
      {children}
    </div>
  );
}

/** A tab in a PlateRow: the tabs' size and type, no fill of its own. */
export const PLATE_TAB = "flex min-h-9 min-w-0 items-center gap-1.5 rounded-md border border-transparent px-3 text-sm whitespace-nowrap text-muted-foreground outline-none transition-colors duration-100 hover:text-foreground focus-visible:text-foreground disabled:pointer-events-none disabled:opacity-50 data-current:font-medium data-current:text-on motion-reduce:transition-none";

/**
 * Plate popups open and close on the spot (no scale, no fade) on their own
 * ground. Every popup primitive now does this by default; the constant stays
 * so call sites that state it keep reading as intended.
 */
export const POPUP_STILL = "bg-plate-popup data-open:animate-none data-closed:animate-none";
