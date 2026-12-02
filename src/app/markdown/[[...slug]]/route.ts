import { MARKDOWN_HEADERS, markdownParams, pageForMarkdownSlug, renderPageMarkdown } from '@/lib/page-markdown';

// One file per docs page. `output: 'export'` writes it under /markdown; the
// build then moves it to the page's own `.md` path. A rewrite does the same
// during `next dev`. This route stays off `app/docs` because that tree is
// already an optional catch-all for the HTML pages.
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return markdownParams();
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug?: string[] }> }) {
  const page = pageForMarkdownSlug((await params).slug);
  if (!page) return new Response('Not found', { status: 404 });
  return new Response(await renderPageMarkdown(page), { headers: MARKDOWN_HEADERS });
}
