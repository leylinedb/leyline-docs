"use client"

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"
import { useRef } from "react"
import { HoverHighlight } from "./hover-highlight"
import { cn } from "@/lib/utils"

function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex min-w-0 flex-col", className)} {...props} />
}

// The console's plate follows hover without changing the chosen language.
function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  const ref = useRef<HTMLDivElement>(null)
  return (
    <TabsPrimitive.List ref={ref} data-slot="tabs-list" activateOnFocus className={cn("relative isolate flex flex-wrap gap-1 p-1", className)} {...props}>
      <HoverHighlight containerRef={ref} itemSelector='[role="tab"]' activeSelector="[data-active]" slot="tabs-indicator" />
      {children}
    </TabsPrimitive.List>
  )
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return <TabsPrimitive.Tab data-slot="tabs-trigger" className={cn("inline-flex min-h-9 items-center justify-center rounded-md border border-transparent px-3 py-1.5 text-xs font-medium whitespace-nowrap text-muted-foreground outline-none transition-colors duration-100 hover:text-foreground focus-visible:text-foreground data-active:text-on data-disabled:pointer-events-none data-disabled:opacity-50 motion-reduce:transition-none", className)} {...props} />
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("min-w-0 flex-1 text-sm outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
