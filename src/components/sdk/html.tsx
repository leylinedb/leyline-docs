import type { ReactNode } from 'react';
import { Code, SMALL_PROSE } from '@/components/api/parts';
import { cn } from '@/lib/utils';

/**
 * A guide's tables (which type is which, which header goes where), on the
 * card ground every table and code block here has: a full-width card with
 * quiet rules and the header row in the foreground. The prose around one
 * scrolls sideways before a table can widen the page.
 */
const TABLES = cn(
  'overflow-x-auto',
  '[&_table]:my-2 [&_table]:w-full [&_table]:border-separate [&_table]:border-spacing-0 [&_table]:overflow-hidden [&_table]:rounded-xl [&_table]:border [&_table]:text-sm',
  '[&_th]:border-b [&_th]:px-3.5 [&_th]:py-2 [&_th]:text-left [&_th]:font-medium [&_th]:text-foreground',
  '[&_td]:border-b [&_td]:border-border/60 [&_td]:px-3.5 [&_td]:py-2 [&_td]:align-top [&_tr:last-child_td]:border-b-0',
  // The first column is a name (a header, a type): never broken mid-name.
  '[&_td:first-child]:whitespace-nowrap',
);

const BLOCK = /<pre><code(?: class="language-([^"]*)")?>([\s\S]*?)<\/code><\/pre>/g;

/** The text of a code block Crucible escaped into HTML. */
function unescape(html: string): string {
  return html
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, '&');
}

/**
 * A guide section's HTML, which Crucible rendered and sanitized: its prose
 * as it is, and each code block on this site's own card, highlighted and
 * with a copy button, like every other block of code here.
 */
export function GuideHtml({ html, className }: { html: string; className?: string }) {
  const parts: ReactNode[] = [];
  let at = 0;
  for (const match of html.matchAll(BLOCK)) {
    const before = html.slice(at, match.index).trim();
    if (before) parts.push(<div key={`p${at}`} className={cn(SMALL_PROSE, TABLES)} dangerouslySetInnerHTML={{ __html: before }} />);
    parts.push(<Code key={`c${match.index}`} code={unescape(match[2]).trimEnd()} lang={match[1] || 'text'} />);
    at = match.index + match[0].length;
  }
  const rest = html.slice(at).trim();
  if (rest) parts.push(<div key={`p${at}`} className={cn(SMALL_PROSE, TABLES)} dangerouslySetInnerHTML={{ __html: rest }} />);
  return <div className={cn('not-prose flex flex-col gap-3', className)}>{parts}</div>;
}
