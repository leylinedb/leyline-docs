"use client"

import * as React from "react"

import { HoverHighlight } from "@/components/ui/hover-highlight"
import { cn } from "@/lib/utils"

/**
 * Body rows take the plate, except a row that is one spanning cell (an empty
 * state, a "show more" line) or one marked `data-plate-skip`.
 */
const PLATE_ROWS = "tbody > tr:not([data-plate-skip])"
/** Where the plate rests when the pointer is elsewhere: the chosen row, if any. */
const PLATE_REST = ':is([data-state="selected"],[aria-current="page"],[aria-current="true"],[data-current])'

/**
 * A table on the console's one plate (docs/DESIGN.md §5, the `leyline-design`
 * skill), in a black well: in dark themes the frame sinks below the page on
 * `--chrome`, so names and figures get the most contrast the theme has (light
 * mode keeps a white sheet, where `--chrome` is a muddy grey), and a
 * hairline rules each row from the next (chosen in Studies/Tables, October
 * 2026). No row fill; the plate glides to the row under the pointer or
 * keyboard focus and rests on the chosen one. It sits in its own rounded frame, so callers do
 * not wrap it in a card.
 *
 * `frame={false}` for a table inside a frame it does not own (a scrolling
 * result pane). `plate={false}` for tables that can run to thousands of
 * rows, where watching every row is not worth the glide. `scroll={false}`
 * when the frame around it scrolls both ways: a scroller of its own would
 * put the sideways scrollbar under the last row instead of in view.
 */
function Table({ className, frame = true, plate = true, scroll = true, ...props }: React.ComponentProps<"table"> & { frame?: boolean; plate?: boolean; scroll?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null)
  return (
    <div
      ref={ref}
      data-slot="table-container"
      className={cn("relative isolate w-full", scroll && "overflow-x-auto", frame && "rounded-xl border bg-card p-1")}
    >
      {plate && <HoverHighlight containerRef={ref} itemSelector={PLATE_ROWS} activeSelector={PLATE_REST} slot="table-plate" />}
      <table
        data-slot="table"
        className={cn("w-full caption-bottom text-sm", className)}
        {...props}
      />
    </div>
  )
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
  return (
    <thead
      data-slot="table-header"
      className={cn(className)}
      {...props}
    />
  )
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
  return (
    <tbody
      data-slot="table-body"
      className={cn("[&>tr+tr>td]:border-t [&>tr+tr>td]:border-border/60", className)}
      {...props}
    />
  )
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-t font-medium",
        className
      )}
      {...props}
    />
  )
}

function TableRow({ className, children, ...props }: React.ComponentProps<"tr">) {
  // A row that is one cell across the table (an empty state, a "show more"
  // line) is not a row of data, so the plate passes it by. Marked here rather
  // than matched with `:has()`, which the plate would re-run on every change.
  const cells = React.Children.toArray(children)
  const spanning = cells.length === 1 && React.isValidElement<{ colSpan?: number }>(cells[0]) && (cells[0].props.colSpan ?? 1) > 1
  return (
    <tr
      data-slot="table-row"
      data-plate-skip={spanning ? "" : undefined}
      // Only a selected row rounds its ends, for its yellow inner edge; a
      // rounded cell would bend the rule between rows at both ends.
      className={cn("data-[state=selected]:[&>td:first-child]:rounded-l-md data-[state=selected]:[&>td:last-child]:rounded-r-md", className)}
      {...props}
    >
      {children}
    </tr>
  )
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "h-9 px-3 text-left align-middle text-xs font-normal whitespace-nowrap text-muted-foreground [&:has([role=checkbox])]:pr-0",
        className
      )}
      {...props}
    />
  )
}

/** A cell that says nothing was measured: dimmed, so the values that matter stand out. */
const NOTHING = /^(?:0+(?:\.0+)?(?: [A-Za-z/-]+)?|\$0\.00)$/

function TableCell({ className, children, ...props }: React.ComponentProps<"td">) {
  const quiet = (typeof children === "string" || typeof children === "number") && NOTHING.test(String(children).trim())
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "px-3 py-3 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        quiet && "text-muted-foreground/50",
        className
      )}
      {...props}
    >
      {children}
    </td>
  )
}

function TableCaption({
  className,
  ...props
}: React.ComponentProps<"caption">) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("mt-4 text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
}
