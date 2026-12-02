import type { Description, HttpGuide, Sdk } from '@/lib/api/describe';
import { installable, unavailable } from './reference';

/**
 * An SDK's guide as Markdown, for an agent or a reader who wants the text:
 * the same install steps and sections the guide page draws, which are the
 * package's generated README. Nothing is added here but the headings.
 */
export function guideMarkdown(d: Description, sdk: Sdk): string {
  const { guide } = sdk;
  const version = installable(sdk) && guide.version ? ` ${guide.version}` : '';
  const out = [
    `# ${guide.language} SDK for the ${d.service.title} API`,
    `Package \`${sdk.package.name}\`${version}, for API version ${d.service.version}.`,
    '## Install',
  ];
  if (installable(sdk)) {
    if (guide.install.commands.length) out.push(['```sh', ...guide.install.commands, '```'].join('\n'));
    if (guide.install.manifest) out.push(['```' + guide.install.manifest.fence, guide.install.manifest.text.trimEnd(), '```'].join('\n'));
    if (guide.install.note) out.push(guide.install.note);
  } else {
    out.push(`The ${guide.language} SDK (\`${sdk.package.name}\`) is ${unavailable(sdk).toLowerCase()}, so there is no install step. The rest of this page describes the SDK as it is generated today.`);
  }
  for (const section of guide.sections) out.push(`## ${section.title}`, section.markdown);
  return `${out.join('\n\n')}\n`;
}

/** The guide for calling the API without an SDK, as Markdown. */
export function httpGuideMarkdown(d: Description, guide: HttpGuide): string {
  const out = [`# Calling the ${d.service.title} API over HTTP`, `No SDK needed. API version ${d.service.version}.`];
  for (const section of guide.sections) out.push(`## ${section.title}`, section.markdown);
  return `${out.join('\n\n')}\n`;
}
