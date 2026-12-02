import type { TableOfContents } from 'fumadocs-core/toc';
import { sdks, type Sdk, type Sdks } from '@/lib/api/describe';
import { API_BASE, HTTP_LABEL } from '@/lib/api/reference';

/**
 * Where each SDK's guide lives. An SDK has one page here: how to install
 * it, create a client, page, handle errors and retry, which is what
 * differs between SDKs, and no list of operations, which does not. What an operation does is the same in every one,
 * so each operation has one page, in the API reference, with its example
 * in every SDK. Nothing here is written by hand: a new SDK in the
 * reference gets its guide with the release that adds it.
 */
export const SDK_BASE = '/docs/sdk';

/** `TypeScript` -> `typescript`, `C#` -> `c-sharp`, `C++` -> `c-plus-plus`. */
function languageSlug(language: string): string {
  return language
    .replace(/#/g, ' sharp')
    .replace(/\+/g, ' plus')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/** The page for calling the API without an SDK, beside the SDKs' pages. */
export const HTTP_SLUG = 'http';
export const HTTP_URL = `${SDK_BASE}/${HTTP_SLUG}/`;
/** The HTTP guide as Markdown, at the same path as its page. */
export const HTTP_MARKDOWN_URL = `${SDK_BASE}/${HTTP_SLUG}.md`;
/** The API reference with the raw request's example chosen: its tab is named for the command. */
export const HTTP_REFERENCE_URL = `${API_BASE}/?lang=${encodeURIComponent(HTTP_LABEL)}`;

/**
 * An SDK's URL segment: its language, or its name in the SDK file when two
 * SDKs share a language or the language's segment is the HTTP page's.
 */
export function sdkSlug(sdk: Sdk, all: Sdks = sdks()): string {
  const slug = languageSlug(sdk.guide.language);
  const shared = Object.values(all.sdks).filter((other) => languageSlug(other.guide.language) === slug).length > 1;
  return shared || !slug || slug === HTTP_SLUG ? sdk.name : slug;
}

export function sdkUrl(sdk: Sdk): string {
  return `${SDK_BASE}/${sdkSlug(sdk)}/`;
}

/** An SDK's guide as Markdown, at the same path as its page. */
export function sdkMarkdownUrl(sdk: Sdk): string {
  return `${SDK_BASE}/${sdkSlug(sdk)}.md`;
}

/**
 * The API reference, with this SDK's example chosen on every operation:
 * where a reader goes from an SDK's guide to what each operation does.
 */
export function sdkReferenceUrl(sdk: Sdk): string {
  return `${API_BASE}/?lang=${encodeURIComponent(sdk.guide.language)}`;
}

/**
 * Whether this site shows how to install the SDK: its release channel is
 * public and the reference names a release on it. Both are the reference's
 * own words (`public` and `released` in `sdks.json`), so an SDK's install
 * steps appear with the release that publishes it and nothing is listed
 * here. A reference from before Crucible 0.10 says nothing about `public`,
 * and is read as describing no public SDK.
 */
export function installable(sdk: Sdk): boolean {
  return sdk.public === true && sdk.released;
}

/** Why an SDK has no install steps, in the words its guide uses. */
export function unavailable(sdk: Sdk): string {
  return sdk.public === true ? 'Not released yet' : 'Not publicly available yet';
}

/**
 * The package and, where a reader can install it, its version:
 * `@scope/client 1.4.0`. One they cannot says so, where they would look.
 */
export function packageLabel(sdk: Sdk): string {
  return installable(sdk) && sdk.guide.version
    ? `${sdk.package.name} ${sdk.guide.version}`
    : `${sdk.package.name}, ${unavailable(sdk).toLowerCase()}`;
}

export type SdkPageRef = { kind: 'overview' } | { kind: 'http' } | { kind: 'guide'; sdk: string };

/** The headings an SDK page draws, as its outline. */
export function sdkOutline(ref: SdkPageRef): TableOfContents {
  if (ref.kind === 'overview') return [];
  const item = (id: string, title: string) => ({ title, url: `#${id}`, depth: 2 });
  if (ref.kind === 'http') {
    return [...sdks().http.guide.sections.map((section) => item(section.id, section.title)), item('reference', 'Every operation')];
  }
  return [
    item('install', 'Install'),
    ...sdks().sdks[ref.sdk].guide.sections.map((section) => item(section.id, section.title)),
    item('reference', 'Every operation'),
  ];
}
