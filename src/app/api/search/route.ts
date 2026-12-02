import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

// `staticGET` emits a prebuilt index as a static file, which is the only
// form of search that works with `output: 'export'` - there is no server to
// answer a query at runtime. src/components/search.tsx searches it in the
// browser.
export const revalidate = false;

export const { staticGET: GET } = createFromSource(source, {
  language: 'english',
  // One index for every section, tagged by which one a page is in so the
  // dialog can narrow to it.
  async buildIndex(page) {
    const data = page.data as { structuredData?: unknown; load?: () => Promise<{ structuredData: unknown }> };
    const structuredData = (data.structuredData ?? (await data.load?.())?.structuredData) as never;
    return {
      id: page.url,
      url: page.url,
      title: page.data.title ?? '',
      description: page.data.description,
      structuredData,
      tag: page.type === 'api' ? 'api' : page.type === 'sdk' ? 'sdk' : 'guides',
    };
  },
});
