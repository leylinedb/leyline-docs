'use client';

import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
import { ArrowUpRightIcon, CheckIcon, ChevronDownIcon, CopyIcon, DownloadIcon, LinkIcon, ListIcon, MessageSquareTextIcon, SparklesIcon } from 'lucide-react';
import { ChatGptIcon, ClaudeIcon, MarkdownIcon } from '@/components/brand-icons';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { PLATE_ITEM, PlateList } from '@/components/ui/plate-list';

/** Text on the clipboard; false when the browser refuses it. */
async function copy(text: string | Promise<string>): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(await text);
    return true;
  } catch {
    return false;
  }
}

/** A site path as an address an agent elsewhere can fetch. */
const absolute = (path: string) => new URL(path, window.location.origin).toString();

export interface PageActionTarget {
  title: string;
  markdown?: string;
  /** The llms.txt that covers this page. API pages have their own. */
  index?: string;
}

const PageActionsContext = createContext<{
  target: PageActionTarget | null;
  setTarget: (target: PageActionTarget | null) => void;
} | null>(null);

export function PageActionsProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<PageActionTarget | null>(null);
  return <PageActionsContext.Provider value={{ target, setTarget }}>{children}</PageActionsContext.Provider>;
}

/** Registers the current page's title and Markdown twin for the header's Use with AI menu. */
export function PageActionsMeta({ title, markdown, index }: PageActionTarget) {
  const ctx = useContext(PageActionsContext);
  const setTarget = ctx?.setTarget;
  useLayoutEffect(() => {
    setTarget?.({ title, markdown, index });
    return () => setTarget?.(null);
  }, [title, markdown, index, setTarget]);
  return null;
}

/**
 * Sticky header action menu for working with the current page in an AI
 * assistant, copying its Markdown twin, or grabbing the whole API index /
 * OpenAPI specification.
 */
export function PageActions({ index, openapi }: { index: string; openapi?: string }) {
  const ctx = useContext(PageActionsContext);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const flash = (what: string, ok: boolean) => {
    if (!ok) return;
    setDone(what);
    setTimeout(() => setDone((current) => (current === what ? null : current)), 1500);
  };
  const title = ctx?.target?.title ?? (typeof document !== 'undefined' ? document.title : 'Leyline documentation');
  const markdown = ctx?.target?.markdown;
  const listed = ctx?.target?.index ?? index;
  const prompt = () => {
    const source = markdown
      ? `Read ${absolute(markdown)}. It is the Leyline documentation for ${title}, as Markdown.`
      : `Read ${window.location.origin}${window.location.pathname}. It is the Leyline documentation for ${title}.`;
    return `${source} The documentation is indexed for agents at ${absolute(listed)}. Use them to answer my questions about ${title}.`;
  };
  const ask = (base: string, key: string) => `${base}?${new URLSearchParams({ [key]: prompt() })}`;
  // The assistants' addresses carry the prompt, which names this page's
  // own address: known in the browser, so they are made when the menu opens.
  const [assistants, setAssistants] = useState<{ chatgpt: string; claude: string } | null>(null);
  const toggle = (next: boolean) => {
    if (next) setAssistants({ chatgpt: ask('https://chatgpt.com/', 'prompt'), claude: ask('https://claude.ai/new', 'q') });
    setOpen(next);
  };
  const row = (what: string, icon: ReactNode, label: string, run: () => Promise<boolean>) => (
    <button type="button" data-plate-item className={PLATE_ITEM} onClick={async () => flash(what, await run())}>
      {done === what ? <CheckIcon /> : icon}
      <span className="flex-1">{done === what ? 'Copied' : label}</span>
    </button>
  );
  const divider = <div role="separator" className="mx-2 my-1 h-px bg-border/60" />;
  return (
    <div className="flex items-center" data-page-actions>
      <Popover open={open} onOpenChange={toggle}>
        <PopoverTrigger
          render={
            <Button variant="ghost" size="sm" aria-label="Use with AI">
              <SparklesIcon />
              <span className="hidden sm:inline">Use with AI</span>
              <ChevronDownIcon className="text-muted-foreground" />
            </Button>
          }
        />
        <PopoverContent align="end" className="w-72 p-1">
          {/* Every row leads with what it is or where it goes, so the menu
              reads at a glance: the Markdown mark, each assistant's own
              mark, and an arrow on the rows that leave the site. */}
          <PlateList label="Use this page with AI">
            {markdown ? (
              <>
                {row('page', <CopyIcon />, 'Copy as Markdown', () =>
                  copy(fetch(markdown).then((response) => (response.ok ? response.text() : Promise.reject(new Error(response.statusText))))),
                )}
                <a href={markdown} data-plate-item className={PLATE_ITEM}>
                  <MarkdownIcon />
                  <span className="flex-1">View as Markdown</span>
                </a>
                {row('link', <LinkIcon />, 'Copy Markdown link', () => copy(absolute(markdown)))}
                {divider}
              </>
            ) : null}
            {row('prompt', <MessageSquareTextIcon />, 'Copy prompt', () => copy(prompt()))}
            <a href={assistants?.chatgpt} data-plate-item className={PLATE_ITEM} target="_blank" rel="noreferrer">
              <ChatGptIcon />
              <span className="flex-1">Open in ChatGPT</span>
              <ArrowUpRightIcon className="text-faint" />
            </a>
            <a href={assistants?.claude} data-plate-item className={PLATE_ITEM} target="_blank" rel="noreferrer">
              <ClaudeIcon />
              <span className="flex-1">Open in Claude</span>
              <ArrowUpRightIcon className="text-faint" />
            </a>
            {divider}
            <a href={listed} data-plate-item className={PLATE_ITEM}>
              <ListIcon />
              <span className="flex-1">llms.txt index</span>
            </a>
            {openapi ? (
              <a href={openapi} download data-plate-item className={PLATE_ITEM}>
                <DownloadIcon />
                <span className="flex-1">Download OpenAPI</span>
              </a>
            ) : null}
          </PlateList>
        </PopoverContent>
      </Popover>
    </div>
  );
}
