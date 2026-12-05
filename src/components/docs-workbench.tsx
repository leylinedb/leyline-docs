'use client';

import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Node, Folder, Root } from 'fumadocs-core/page-tree';
import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { useTreeContext, useTreePath } from 'fumadocs-ui/contexts/tree';
import { ArrowUpRightIcon, BookOpenIcon, CheckIcon, ChevronRightIcon, ChevronsUpDownIcon } from 'lucide-react';
import { baseOptions } from '@/lib/layout.shared';
import { LLMS_INDEX, OPENAPI_URL } from '@/lib/api/reference';
import { Mark } from './mark';
import { ExplorerResize } from './explorer-resize';
import { PageActions, PageActionsProvider } from './page-actions';
import { ThemeSwitch } from './theme-switch';
import { PageBreadcrumb } from './breadcrumb';
import { Button } from './ui/button';
import { HoverHighlight } from './ui/hover-highlight';
import { PlateList, PLATE_ITEM } from './ui/plate-list';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger, useSidebar } from './ui/sidebar';

const KEY = 'leyline.docs.explorer';
const EmptySlot = () => null;

function WorkbenchProvider({ children }: { children?: ReactNode }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    try { setOpen(localStorage.getItem(KEY) !== 'closed'); } catch { /* The explorer still works without storage. */ }
  }, []);
  const change = (next: boolean) => {
    if (!next && document.activeElement?.closest('[data-slot="sidebar-container"]')) {
      document.querySelector<HTMLButtonElement>('[data-docs-header] [data-sidebar="trigger"]')?.focus();
    }
    setOpen(next);
    document.documentElement.dataset.docsExplorer = next ? 'open' : 'closed';
    try { localStorage.setItem(KEY, next ? 'open' : 'closed'); } catch { /* Per-visit state remains available. */ }
  };
  return <SidebarProvider open={open} onOpenChange={change} style={{ '--sidebar': 'var(--chrome)', '--sidebar-width': 'clamp(240px, var(--docs-sidebar-width, 288px), min(480px, 42vw))' } as React.CSSProperties}>{children}</SidebarProvider>;
}

function useDocsSidebar() {
  const { state, openMobile, setOpenMobile } = useSidebar();
  return { collapsed: state === 'collapsed', open: openMobile, setOpen: setOpenMobile };
}

/** Fumadocs still owns page trees, routing, search and TOCs; the console owns the furniture. */
export function DocsWorkbench({ tree, children }: { tree: Root; children: ReactNode }) {
  return (
    <PageActionsProvider>
      <DocsLayout tree={tree} {...baseOptions()} slots={{
        container: Workbench,
        header: EmptySlot,
        sidebar: { provider: WorkbenchProvider, root: EmptySlot, trigger: SidebarTrigger, useSidebar: useDocsSidebar },
      }}>{children}</DocsLayout>
    </PageActionsProvider>
  );
}

const SECTIONS = [
  ['Guides', '/docs/'],
  ['SDKs', '/docs/sdk/'],
  ['API Reference', '/docs/api/'],
] as const;

function currentSection(pathname: string) {
  return [...SECTIONS].sort((a, b) => b[1].length - a[1].length).find(([, href]) => pathname.startsWith(href)) ?? SECTIONS[0];
}

function DocsTopBar() {
  const pathname = usePathname();
  const [activeLabel] = currentSection(pathname);
  return (
    <header
      data-docs-topbar
      className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border bg-chrome/90 px-4 backdrop-blur-md md:px-6"
    >
      <div className="flex min-w-0 items-center gap-5">
        <a href="/" aria-label="Leyline, home" className="inline-flex shrink-0 items-center gap-2 text-foreground">
          <Mark size={24} />
          <span className="font-brand text-[1.05rem] font-semibold tracking-[-0.025em]">Leyline</span>
        </a>
        <span aria-hidden className="hidden h-4 w-px bg-border sm:block" />
        <nav aria-label="Documentation sections" className="hidden h-14 items-center gap-1 sm:flex">
          {SECTIONS.map(([label, href]) => {
            const active = label === activeLabel;
            return (
              <Link
                key={href}
                href={href}
                data-active={active || undefined}
                className={`relative inline-flex h-14 items-center px-2.5 text-[13px] font-medium transition-colors ${
                  active
                    ? 'text-foreground after:absolute after:inset-x-2 after:bottom-0 after:h-[2px] after:bg-(--ley-hot)'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2.5">
        <div className="hidden w-52 md:block">
          <FullSearchTrigger aria-label="Search documentation" className="h-8 w-full rounded-[7px] border-border bg-card text-xs" />
        </div>
        <SearchTrigger aria-label="Search documentation" className="md:hidden" />
        <nav aria-label="Site" className="hidden items-center gap-0.5 lg:flex">
          <a href="/product/" className="rounded-md px-2.5 py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-plate hover:text-foreground">Product</a>
          <a href="/pricing/" className="rounded-md px-2.5 py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-plate hover:text-foreground">Pricing</a>
          <a href="/blog/" className="rounded-md px-2.5 py-1 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-plate hover:text-foreground">Blog</a>
        </nav>
        <span aria-hidden className="hidden h-4 w-px bg-border lg:block" />
        <ThemeSwitch />
      </div>
    </header>
  );
}

function Workbench({ children }: ComponentProps<'div'>) {
  const trail = useRef<HTMLDivElement>(null);
  return (
    <div id="nd-docs-layout" className="docs-workbench contents">
      <DocsTopBar />
      <Explorer />
      <SidebarInset className="docs-work-panel min-w-0 bg-background pt-14">
        <div data-docs-header className="sticky top-14 z-20 flex h-11 shrink-0 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur-md md:px-6">
          <div ref={trail} className="relative isolate flex min-w-0 flex-1 items-center gap-2">
            <HoverHighlight containerRef={trail} itemSelector='[data-crumb],[data-slot="breadcrumb-link"]' activeSelector="[data-popup-open]" transient slot="trail-indicator" />
            <SidebarTrigger data-crumb aria-label="Toggle explorer" className="hover:bg-transparent focus-visible:ring-0 focus-visible:outline-none" />
            <div className="min-w-0 overflow-hidden"><PageBreadcrumb includePage /></div>
          </div>
          <PageActions index={LLMS_INDEX} openapi={OPENAPI_URL} />
        </div>
        <div className="docs-work-content min-w-0 flex-1">{children}</div>
      </SidebarInset>
    </div>
  );
}

/** The console's edge/focus peek, including protection while a portal popup is open. */
function usePeek() {
  const { state, isMobile } = useSidebar();
  const [peeking, setPeeking] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const collapsed = state === 'collapsed' && !isMobile;
  const cancel = () => clearTimeout(timer.current);
  const popupOpen = () => Boolean(panel.current?.querySelector('[data-popup-open]'));
  const schedule = (next: boolean, delay: number) => {
    cancel();
    timer.current = setTimeout(() => {
      if (!next && (popupOpen() || panel.current?.querySelector(':focus-visible'))) return;
      setPeeking(next);
    }, delay);
  };
  useEffect(() => { if (!collapsed) setPeeking(false); }, [collapsed]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!peeking) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || popupOpen()) return;
      document.querySelector<HTMLButtonElement>('[data-docs-header] [data-sidebar="trigger"]')?.focus();
      setPeeking(false);
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [peeking]);
  return {
    peeking: collapsed && peeking,
    edge: collapsed && !peeking ? <div aria-hidden data-docs-peek-edge className="fixed bottom-0 top-14 left-0 z-30 w-2" onPointerEnter={(e) => { if (e.pointerType !== 'touch') schedule(true, 80); }} onPointerLeave={cancel} /> : null,
    panel: { ref: panel, ...(collapsed ? {
      onPointerEnter: cancel,
      onPointerLeave: () => schedule(false, 200),
      onFocus: () => { cancel(); setPeeking(true); },
      onBlur: (e: React.FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget)) schedule(false, 0); },
    } : {}) },
  };
}

function Explorer() {
  const { root } = useTreeContext();
  const { setOpenMobile } = useSidebar();
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const peek = usePeek();
  useEffect(() => { setOpenMobile(false); }, [pathname, setOpenMobile]);
  return <>
    {peek.edge}
    <Sidebar
      id="docs-explorer"
      variant="sidebar"
      collapsible="offcanvas"
      peeking={peek.peeking}
      className="top-14! h-[calc(100svh-3.5rem)]! border-border"
      {...peek.panel}
    >
      <SidebarHeader className="h-12 justify-center border-b border-border px-3 py-0 md:hidden">
        <a href="/" aria-label="Leyline, home" className="inline-flex items-center gap-2 text-foreground">
          <Mark size={22} idPrefix="ley-mob" />
          <span className="font-brand text-base font-semibold tracking-[-0.025em]">Leyline</span>
        </a>
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Documentation" ref={menu} className="relative isolate px-3 py-4" onKeyDown={(event) => {
          if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
          const rows = [...menu.current!.querySelectorAll<HTMLElement>('[data-docs-nav]')].filter((el) => el.getClientRects().length);
          const index = rows.indexOf(document.activeElement as HTMLElement);
          if (index < 0) return;
          event.preventDefault();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? rows.length - 1 : (index + (event.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length;
          rows[next]?.focus();
        }}>
          <HoverHighlight containerRef={menu} itemSelector="[data-docs-nav]" activeSelector='[aria-current="page"]' slot="explorer-indicator" />
          <SidebarMenu>{root.children.map((node, i) => <TreeNode key={node.$id ?? i} node={node} />)}</SidebarMenu>
        </nav>
      </SidebarContent>
      <SidebarFooter className="border-t border-border p-2"><ScopeSwitcher /></SidebarFooter>
      <ExplorerResize />
    </Sidebar>
  </>;
}

function ScopeSwitcher() {
  const pathname = usePathname();
  const [current] = currentSection(pathname);
  const [open, setOpen] = useState(false);
  const scope = useRef<HTMLDivElement>(null);
  return <div ref={scope} className="relative isolate min-w-0">
    <HoverHighlight containerRef={scope} itemSelector="[data-scope-trigger]" activeSelector="[data-popup-open]" transient slot="scope-indicator" />
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger data-scope-trigger render={<Button variant="ghost" className="w-full min-w-0 justify-between hover:bg-transparent aria-expanded:bg-transparent" />}>
        <BookOpenIcon className="text-muted-foreground" />
        <span className="flex-1 truncate text-left">{current}</span>
        <ChevronsUpDownIcon className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent side="top" align="start" className="w-64 p-1">
        <PlateList label="Documentation section">
          {SECTIONS.map(([label, href]) => <Link key={href} href={href} data-plate-item data-current={label === current || undefined} className={PLATE_ITEM} onClick={() => setOpen(false)}>
            <BookOpenIcon /><span className="flex-1">{label}</span>{label === current ? <CheckIcon /> : null}
          </Link>)}
        </PlateList>
        <div role="separator" className="mx-2 my-1 h-px bg-border/60" />
        <PlateList label="Website">
          <a href="/" data-plate-item className={`${PLATE_ITEM} text-xs`} onClick={() => setOpen(false)}>
            <ArrowUpRightIcon /><span>Back to website</span>
          </a>
        </PlateList>
      </PopoverContent>
    </Popover>
  </div>;
}

function TreeNode({ node }: { node: Node }) {
  const pathname = usePathname().replace(/\/$/, '');
  if (node.type === 'separator') return <li className="px-2 pt-5 pb-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-faint">{node.name}</li>;
  if (node.type === 'folder') return <TreeFolder node={node} />;
  const current = pathname === node.url.replace(/\/$/, '');
  return <SidebarMenuItem><SidebarMenuButton render={<Link href={node.url} />} data-docs-nav isActive={current} aria-current={current ? 'page' : undefined} className="h-auto min-h-9 items-start [&>span:last-child]:whitespace-normal [&>span:last-child]:wrap-anywhere">
    {node.icon}<span>{node.name}</span>
  </SidebarMenuButton></SidebarMenuItem>;
}

function TreeFolder({ node }: { node: Folder }) {
  const path = useTreePath();
  const pathname = usePathname();
  const inPath = path.some((item) => item.$id === node.$id);
  const [open, setOpen] = useState(inPath || node.defaultOpen === true);
  useEffect(() => { if (inPath) setOpen(true); }, [inPath, pathname]);
  return <SidebarMenuItem>
    <SidebarMenuButton data-docs-nav aria-expanded={open} onClick={() => setOpen((value) => !value)} className="min-h-9">
      <span className="min-w-0 flex-1">{node.name}</span><ChevronRightIcon className={open ? 'rotate-90' : undefined} />
    </SidebarMenuButton>
    {open ? <SidebarMenu className="ml-3 w-auto border-l border-border/60 pl-2">
      {node.index ? <TreeNode node={node.index} /> : null}
      {node.children.map((child, i) => <TreeNode key={child.$id ?? i} node={child} />)}
    </SidebarMenu> : null}
  </SidebarMenuItem>;
}
