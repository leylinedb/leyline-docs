import type { ComponentProps, ReactNode } from 'react';
import { highlight } from 'fumadocs-core/highlight';
import { cn } from '@/lib/utils';
import { CopyButton } from './copy-button';
import { CodeTabsClient } from './code-tabs';

/** Both palettes are emitted at build time; changing theme needs no rehighlight. */
export async function highlighted(code: string, lang: string): Promise<ReactNode> {
  return highlight(code, {
    lang,
    themes: { light: 'github-light-default', dark: 'github-dark-default' },
    defaultColor: false,
    // The light theme's comment grey is 4.2:1 on the card; this is the grey
    // GitHub itself moved to, 5.6:1.
    colorReplacements: { 'github-light-default': { '#6e7781': '#59636e' } },
    components: {
      pre: ({ className, style: _style, ...props }: ComponentProps<'pre'>) => (
        <pre {...props} className={cn(className, 'overflow-x-auto px-4 py-3.5 text-[0.8125rem] leading-relaxed')} />
      ),
    },
  });
}

/** A block of code on a card, with a copy button that shows on hover. */
export async function Code({ code, lang, className }: { code: string; lang: string; className?: string }) {
  return (
    // `not-fumadocs-codeblock` opts out of Fumadocs' own code styling: this
    // is our block, highlighted in one theme, padded by its <pre>.
    <div className={cn('group/code not-prose not-fumadocs-codeblock relative min-w-0 overflow-hidden rounded-xl border bg-card', className)}>
      {await highlighted(code, lang)}
      <CopyButton
        text={code}
        className="absolute top-2 right-2 bg-card"
      />
    </div>
  );
}

export interface Snippet {
  lang: string;
  label: string;
  code: string;
}

/**
 * One tab per way of calling the API, on one card. The choice is shared by
 * every set of tabs on the site and remembered, so a reader who picks Rust
 * once sees Rust everywhere after.
 */
export async function CodeTabs({ snippets }: { snippets: Snippet[] }) {
  if (snippets.length === 0) return null;
  const panels = await Promise.all(snippets.map(async (s) => ({ ...s, content: await highlighted(s.code, s.lang) })));
  return <CodeTabsClient panels={panels} />;
}
