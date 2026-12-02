'use client';

import { useMemo, useRef, useState } from 'react';
import { SearchIcon, LoaderCircleIcon } from 'lucide-react';
import { HoverHighlight } from './ui/hover-highlight';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { oramaStaticClient } from 'fumadocs-core/search/client/orama-static';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  TagsList,
  TagsListItem,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';

/**
 * The search index is a static file - the export has no server to answer a
 * query - so the dialog downloads it once and searches in the browser.
 * The default dialog asks /api/search for results instead, which a static
 * host answers with the whole index.
 *
 * The tags narrow a search to one half of the docs; with none chosen it
 * covers both, which is the point of keeping them in one index.
 */
export default function LeylineSearch(props: SharedProps) {
  const [tag, setTag] = useState<string | undefined>();
  const results = useRef<HTMLDivElement>(null);
  const filters = useRef<HTMLDivElement>(null);
  const client = useMemo(() => oramaStaticClient({ tag }), [tag]);
  const { search, setSearch, query } = useDocsSearch({ client }, [tag]);

  return (
    <SearchDialog search={search} onSearchChange={setSearch} isLoading={query.isLoading} {...props}>
      <SearchDialogOverlay className="data-[state=open]:animate-none data-[state=closed]:animate-none" />
      <SearchDialogContent className="data-[state=open]:animate-none data-[state=closed]:animate-none">
        <SearchDialogHeader>
          {query.isLoading ? <LoaderCircleIcon aria-label="Searching" className="size-4 animate-spin text-muted-foreground motion-reduce:animate-none" /> : <SearchIcon className="size-4 text-muted-foreground" />}
          <SearchDialogInput />
          <SearchDialogClose />
        </SearchDialogHeader>
        <div ref={results} className="relative isolate">
          <HoverHighlight containerRef={results} itemSelector="button[aria-selected]" activeSelector='[aria-selected="true"]' transient slot="search-indicator" />
          <SearchDialogList items={query.data !== 'empty' ? query.data : null} className="duration-[260ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none" Item={(props) => <SearchDialogListItem {...props} className="bg-transparent text-muted-foreground outline-none transition-colors duration-100 aria-selected:text-foreground hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none" />} />
        </div>
        <SearchDialogFooter>
          <div ref={filters} className="relative isolate">
            <HoverHighlight containerRef={filters} itemSelector="button" activeSelector='[data-active="true"]' slot="search-filter-indicator" />
            <TagsList tag={tag} onTagChange={setTag} allowClear>
              <TagsListItem value="guides" className="border-transparent bg-transparent px-3 py-1.5 text-muted-foreground data-[active=true]:text-on transition-colors duration-100 motion-reduce:transition-none">Guides</TagsListItem>
              <TagsListItem value="sdk" className="border-transparent bg-transparent px-3 py-1.5 text-muted-foreground data-[active=true]:text-on transition-colors duration-100 motion-reduce:transition-none">SDKs</TagsListItem>
              <TagsListItem value="api" className="border-transparent bg-transparent px-3 py-1.5 text-muted-foreground data-[active=true]:text-on transition-colors duration-100 motion-reduce:transition-none">API Reference</TagsListItem>
            </TagsList>
          </div>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
