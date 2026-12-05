'use client';

import { useMemo, useRef, useState } from 'react';
import { TOCItem as PrimitiveTOCItem, type TOCItemType } from 'fumadocs-core/toc';
import { TOCProvider, TOCScrollArea, useTOCItems } from 'fumadocs-ui/components/toc';
import { ChevronDownIcon, ListIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { HoverHighlight } from './ui/hover-highlight';
import { PLATE_ITEM } from './ui/plate-list';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

export const DocsTOCProvider = TOCProvider;

interface OutlineNode {
  item: TOCItemType;
  children: OutlineNode[];
}

/** Group flat heading items by depth so nested headings sit inside tree hairlines. */
function buildOutlineTree(items: TOCItemType[]): OutlineNode[] {
  const roots: OutlineNode[] = [];
  const stack: OutlineNode[] = [];
  for (const item of items) {
    while (stack.length > 0 && stack[stack.length - 1].item.depth >= item.depth) {
      stack.pop();
    }
    const node: OutlineNode = { item, children: [] };
    if (stack.length === 0) roots.push(node);
    else stack[stack.length - 1].children.push(node);
    stack.push(node);
  }
  return roots;
}

function OutlineBranch({ node, level, onNavigate }: { node: OutlineNode; level: number; onNavigate?: () => void }) {
  return (
    <div className="flex flex-col gap-0.5">
      <PrimitiveTOCItem
        href={node.item.url}
        data-toc-item
        onClick={onNavigate}
        className={cn(
          PLATE_ITEM,
          'text-xs leading-snug wrap-anywhere data-[active=true]:font-medium data-[active=true]:text-on',
          level === 0 ? 'min-h-8 px-2.5 py-1.5 font-medium' : 'min-h-7 px-2 py-1 text-faint',
        )}
      >
        {node.item.title}
      </PrimitiveTOCItem>
      {node.children.length > 0 ? (
        <div className="ml-2.5 flex flex-col gap-0.5 border-l border-border/60 pl-2">
          {node.children.map((child) => (
            <OutlineBranch key={child.item.url} node={child} level={level + 1} onNavigate={onNavigate} />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Contents({ onNavigate }: { onNavigate?: () => void }) {
  const items = useTOCItems();
  const list = useRef<HTMLDivElement>(null);
  const tree = useMemo(() => buildOutlineTree(items), [items]);
  return (
    <TOCScrollArea>
      <div ref={list} className="relative isolate flex flex-col gap-0.5">
        <HoverHighlight containerRef={list} itemSelector="[data-toc-item]" activeSelector='[data-active="true"]' slot="toc-indicator" />
        {tree.map((node) => (
          <OutlineBranch key={node.item.url} node={node} level={0} onNavigate={onNavigate} />
        ))}
      </div>
    </TOCScrollArea>
  );
}

export function DocsTOC() {
  const items = useTOCItems();
  if (!items.length) return null;
  return (
    <nav
      id="nd-toc"
      aria-label="On this page"
      className="sticky top-[6.25rem] hidden h-[calc(100dvh-6.25rem)] flex-col gap-1.5 self-start border-l border-border px-4 pb-6 xl:flex"
      style={{ gridArea: 'toc' }}
    >
      <h2 className="px-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-faint">On this page</h2>
      <Contents />
    </nav>
  );
}

export function DocsTOCPopover() {
  const items = useTOCItems();
  const [open, setOpen] = useState(false);
  if (!items.length) return null;
  return (
    <div id="nd-toc-popover" className="sticky top-[6.25rem] z-10 border-b border-border bg-background px-4 py-1 xl:hidden" style={{ gridArea: 'toc-popover' }}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="ghost" size="sm" />}>
          <ListIcon />
          On this page
          <ChevronDownIcon />
        </PopoverTrigger>
        <PopoverContent align="start" className="flex max-h-[60dvh] flex-col p-2">
          <Contents onNavigate={() => setOpen(false)} />
        </PopoverContent>
      </Popover>
    </div>
  );
}
