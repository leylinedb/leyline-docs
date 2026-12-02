import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Fragment } from 'react';
import type { TableOfContents } from 'fumadocs-core/toc';
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from 'fumadocs-ui/layouts/docs/page';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { source } from '@/lib/source';
import { description } from '@/lib/api/describe';
import { OperationView } from '@/components/api/operation';
import { ShapeView } from '@/components/api/shape';
import { OverviewView } from '@/components/api/overview';
import { ResourceView } from '@/components/api/resource';
import { ChangelogView } from '@/components/api/changelog';
import { DocsTOC, DocsTOCPopover, DocsTOCProvider } from '@/components/docs-toc';
import { apiOutline } from '@/lib/api/outline';
import { sdks } from '@/lib/api/describe';
import { sdkOutline } from '@/lib/sdk/reference';
import { llmsIndexFor } from '@/lib/llms-index';
import { pageMarkdownUrl } from '@/lib/page-markdown';
import { PageActionsMeta } from '@/components/page-actions';
import { SdkOverviewView } from '@/components/sdk/overview';
import { HttpGuideView, SdkGuideView } from '@/components/sdk/guide';

// Reference names stay verbatim, with wrap opportunities between words.
const TITLE = 'text-2xl font-semibold tracking-tight text-balance';
const CODE_TITLE = 'text-3xl font-semibold tracking-tight';
function Identifier({ value }: { value: string }) {
  return value.split(/(?<=[a-z0-9])(?=[A-Z])|(?<=[A-Z])(?=[A-Z][a-z])/).map((part, i) => <Fragment key={i}>{i ? <wbr /> : null}{part}</Fragment>);
}
const slots = { toc: { provider: DocsTOCProvider, main: DocsTOC, popover: DocsTOCPopover } };

/** Prepend the page's top heading when a page has an outline, so the first entry reaches the top. */
function withTop(title: string, toc: TableOfContents): TableOfContents {
  if (!toc.length) return toc;
  const depth = Math.min(2, ...toc.map((item) => item.depth));
  return [{ title, url: '#top', depth }, ...toc];
}

type ApiPage = Extract<ReturnType<typeof source.getPages>[number], { type: 'api' }>;
type SdkPage = Extract<ReturnType<typeof source.getPages>[number], { type: 'sdk' }>;

/** An SDK page has no MDX either: it names what it draws from `sdks.json`. */
function SdkBody({ page }: { page: SdkPage }) {
  const d = description();
  const ref = page.data.sdk;
  if (ref.kind === 'overview') return <SdkOverviewView d={d} />;
  if (ref.kind === 'http') return <HttpGuideView d={d} guide={sdks().http.guide} />;
  return <SdkGuideView d={d} sdk={sdks().sdks[ref.sdk]} />;
}

/**
 * A reference page has no MDX: its data names an operation or shape, drawn
 * from the description. The title and description come from the same
 * Fumadocs components a guide uses, so the two halves share one page frame.
 */
function ApiBody({ page }: { page: ApiPage }) {
  const d = description();
  const ref = page.data.api;
  if (ref.kind === 'overview') return <OverviewView d={d} />;
  if (ref.kind === 'changelog') return <ChangelogView d={d} />;
  if (ref.kind === 'operation') return <OperationView d={d} op={d.operations[ref.id]} />;
  if (ref.kind === 'resource') return <ResourceView d={d} resource={d.resources[ref.id]} />;
  return <ShapeView d={d} shape={d.shapes[ref.id]} />;
}

export default async function Page(props: { params: Promise<{ slug?: string[] }> }) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();
  const markdown = pageMarkdownUrl(page.url);
  const index = llmsIndexFor(page.url);

  if (page.type === 'api') {
    const operation = page.data.api.kind === 'operation';
    const apiTitle = page.data.api.kind === 'overview' ? 'API Reference' : page.data.title;
    return (
      <DocsPage
        full={operation}
        toc={withTop(apiTitle, apiOutline(page.data.api, description()))}
        tableOfContent={{ enabled: true }}
        breadcrumb={{ enabled: false }}
        slots={slots}
        className="api-page"
      >
        <DocsTitle id="top" className={`${['operation', 'shape'].includes(page.data.api.kind) ? CODE_TITLE : TITLE} scroll-mt-28`}>
          {page.data.api.kind === 'overview' ? 'API Reference' : <Identifier value={page.data.title} />}
        </DocsTitle>
        <DocsDescription className="mb-2 text-sm leading-relaxed">{page.data.description}</DocsDescription>
        <PageActionsMeta title={page.data.title} markdown={markdown} index={index} />
        <DocsBody className="text-sm">
          <ApiBody page={page} />
        </DocsBody>
      </DocsPage>
    );
  }

  if (page.type === 'sdk') {
    const sdkTitle = page.data.sdk.kind === 'overview' ? 'SDKs' : page.data.sdk.kind === 'http' ? 'HTTP' : `${page.data.title} SDK`;
    return (
      <DocsPage
        toc={withTop(sdkTitle, sdkOutline(page.data.sdk))}
        tableOfContent={{ enabled: true }}
        breadcrumb={{ enabled: false }}
        slots={slots}
        className="api-page"
      >
        <DocsTitle id="top" className={`${TITLE} scroll-mt-28`}>{sdkTitle}</DocsTitle>
        <DocsDescription className="mb-2 text-sm leading-relaxed">{page.data.description}</DocsDescription>
        <PageActionsMeta
          title={page.data.sdk.kind === 'guide' ? `the ${page.data.title} SDK` : page.data.sdk.kind === 'http' ? 'calling the API over HTTP' : 'the SDKs'}
          markdown={markdown}
          index={index}
        />
        <DocsBody className="text-sm">
          <SdkBody page={page} />
        </DocsBody>
      </DocsPage>
    );
  }

  const MDX = page.data.body;

  return (
    <DocsPage toc={withTop(page.data.title, page.data.toc)} full={page.data.full} breadcrumb={{ enabled: false }} slots={slots}>
      <DocsTitle id="top" className={`${TITLE} scroll-mt-28`}>{page.data.title}</DocsTitle>
      <DocsDescription className="mb-2 text-sm leading-relaxed">{page.data.description}</DocsDescription>
      <PageActionsMeta title={page.data.title} markdown={markdown} index={index} />
      <DocsBody className="text-sm">
        <MDX
          components={{
            ...defaultMdxComponents,
            // Lets a page link to a sibling by file path rather than URL.
            a: createRelativeLink(source, page),
          }}
        />
      </DocsBody>
    </DocsPage>
  );
}

// Required by `output: 'export'` - every page has to be enumerable at build
// time, because nothing is rendering on demand later.
export function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const section =
    page.type === 'api' && page.data.api.kind !== 'overview'
      ? ' — Leyline API'
      : page.type === 'sdk' && page.data.sdk.kind === 'guide'
        ? ' SDK — Leyline'
        : ' — Leyline';
  return {
    title: `${page.data.title}${section}`,
    description: page.data.description,
  };
}
