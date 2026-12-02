import { Callout } from 'fumadocs-ui/components/callout';
import { type Description, type HttpGuide, type Sdk } from '@/lib/api/describe';
import { HTTP_REFERENCE_URL, installable, sdkReferenceUrl, unavailable } from '@/lib/sdk/reference';
import { Chip, Code, LinkList, LinkRow, SectionTitle, SMALL_PROSE } from '@/components/api/parts';
import { GuideHtml } from './html';

/**
 * How to add the package, from the SDK's release channel. Only a release a
 * reader can fetch has steps worth copying: a development build's version
 * is on no registry, and a private release would refuse them.
 */
function Install({ sdk }: { sdk: Sdk }) {
  const { install } = sdk.guide;
  if (!installable(sdk)) {
    const reason = unavailable(sdk);
    return (
      <Callout title={reason}>
        The {sdk.guide.language} SDK is {reason.toLowerCase()}. Install steps will appear here when it is. The rest
        of this page describes the SDK as it is generated today, so the calls below are what you will write.
      </Callout>
    );
  }
  return (
    <div className="not-prose flex flex-col gap-3">
      {install.commands.length ? <Code code={install.commands.join('\n')} lang="bash" /> : null}
      {install.manifest ? <Code code={install.manifest.text} lang={install.manifest.fence} /> : null}
      {install.noteHtml ? <div className={SMALL_PROSE} dangerouslySetInnerHTML={{ __html: install.noteHtml }} /> : null}
    </div>
  );
}

/**
 * An SDK's generated guide: what differs between SDKs. The operations do
 * not, so the page ends at the API reference, with this SDK's example
 * chosen there.
 */
export function SdkGuideView({ d, sdk }: { d: Description; sdk: Sdk }) {
  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>{sdk.package.name}</Chip>
        {installable(sdk) && sdk.guide.version ? (
          <Chip>Version {sdk.guide.version}</Chip>
        ) : (
          <Chip tone="cool">{unavailable(sdk)}</Chip>
        )}
        <Chip>API version {d.service.version}</Chip>
      </div>

      <SectionTitle id="install">Install</SectionTitle>
      <Install sdk={sdk} />

      {sdk.guide.sections.map((section) => (
        <section key={section.id}>
          <SectionTitle id={section.id}>{section.title}</SectionTitle>
          <GuideHtml html={section.html} />
        </section>
      ))}

      <SectionTitle id="reference">Every operation</SectionTitle>
      <p>
        What each operation does is the same in every SDK, so the operations are documented once, in the API
        reference: the request, the response and the errors, with a complete {sdk.guide.language} program on each
        page.
      </p>
      <LinkList>
        <LinkRow href={sdkReferenceUrl(sdk)} name="API reference" note={`Every operation, with its ${sdk.guide.language} example selected.`} />
      </LinkList>
    </div>
  );
}

/**
 * Calling the API without an SDK: Crucible's guide for the raw request,
 * drawn like an SDK's. There is nothing to install, so it opens on the
 * request itself.
 */
export function HttpGuideView({ d, guide }: { d: Description; guide: HttpGuide }) {
  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>No SDK needed</Chip>
        <Chip>API version {d.service.version}</Chip>
      </div>

      {guide.sections.map((section) => (
        <section key={section.id}>
          <SectionTitle id={section.id}>{section.title}</SectionTitle>
          <GuideHtml html={section.html} />
        </section>
      ))}

      <SectionTitle id="reference">Every operation</SectionTitle>
      <p>
        Each operation has one page in the API reference: its request, its response and its errors, with a command
        that sends it and the JSON it sends.
      </p>
      <LinkList>
        <LinkRow href={HTTP_REFERENCE_URL} name="API reference" note="Every operation, with its HTTP example selected." />
      </LinkList>
    </div>
  );
}
