import type { StaticSource, VirtualFile } from 'fumadocs-core/source';
import type { StructuredData } from 'fumadocs-core/mdx-plugins';
import { description, sdks, type Description } from '@/lib/api/describe';
import { sdkList } from '@/lib/api/reference';
import { HTTP_SLUG, sdkSlug, type SdkPageRef } from './reference';

/**
 * The SDK section as Fumadocs pages, like the API reference beside it: no
 * MDX, each page names what it draws from Crucible's `sdks.json`. One page
 * per SDK, its guide; the operations themselves are the API reference's.
 */

export type SdkPageData = {
  title: string;
  description?: string;
  structuredData: StructuredData;
  sdk: SdkPageRef;
};

type SdkMetaData = { title?: string; root?: boolean; pages?: string[] };
type SdkFile = VirtualFile<{ pageData: SdkPageData; metaData: SdkMetaData }>;

export function sdkFiles(d: Description = description()): SdkFile[] {
  const all = sdkList(sdks());
  const http = sdks().http.guide;
  const files: SdkFile[] = [
    {
      type: 'meta',
      path: 'sdk/meta.json',
      data: {
        title: 'SDKs',
        root: true,
        // HTTP first: it is what every SDK sends, and a reader's
        // language may not have an SDK. Then the languages, A to Z.
        pages: ['index', HTTP_SLUG, ...all.map((sdk) => sdkSlug(sdk))],
      },
    },
    {
      type: 'page',
      path: 'sdk/index.mdx',
      slugs: ['sdk'],
      data: {
        title: 'Overview',
        description: `Ways to call the ${d.service.title} API: an SDK in your language, or HTTP.`,
        structuredData: {
          headings: [],
          contents: all.map((sdk) => ({ heading: undefined, content: `${sdk.guide.language} ${sdk.package.name}` })),
        },
        sdk: { kind: 'overview' },
      },
    },
    {
      type: 'page',
      path: `sdk/${HTTP_SLUG}.mdx`,
      slugs: ['sdk', HTTP_SLUG],
      data: {
        title: 'HTTP',
        description: 'Call the API without an SDK: the headers to send, a first request, how values are written in JSON, pagination, errors and retries.',
        structuredData: {
          headings: http.sections.map((section) => ({ id: section.id, content: section.title })),
          contents: http.sections.map((section) => ({ heading: section.id, content: section.markdown })),
        },
        sdk: { kind: 'http' },
      },
    },
  ];
  for (const sdk of all) {
    files.push({
      type: 'page',
      path: `sdk/${sdkSlug(sdk)}.mdx`,
      slugs: ['sdk', sdkSlug(sdk)],
      data: {
        title: sdk.guide.language,
        description: `Install ${sdk.package.name}, create a client, page, handle errors and retry.`,
        structuredData: {
          headings: sdk.guide.sections.map((section) => ({ id: section.id, content: section.title })),
          contents: sdk.guide.sections.map((section) => ({ heading: section.id, content: section.markdown })),
        },
        sdk: { kind: 'guide', sdk: sdk.name },
      },
    });
  }
  return files;
}

export function sdkSource(): StaticSource<{ pageData: SdkPageData; metaData: SdkMetaData }> {
  return { files: sdkFiles() };
}
