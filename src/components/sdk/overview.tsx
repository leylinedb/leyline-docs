import { sdks, type Description } from '@/lib/api/describe';
import { API_BASE, sdkList } from '@/lib/api/reference';
import { HTTP_URL, packageLabel, sdkUrl } from '@/lib/sdk/reference';
import { Chip, LinkList, LinkRow } from '@/components/api/parts';

/** Every SDK, each linked to its guide. */
export function SdkOverviewView({ d }: { d: Description }) {
  const all = sdkList(sdks());
  return (
    <div>
      <div className="not-prose flex flex-wrap gap-1.5">
        <Chip>API version {d.service.version}</Chip>
        <Chip>
          {all.length} {all.length === 1 ? 'SDK' : 'SDKs'}
        </Chip>
      </div>
      <p className="mt-5">
        Start here to set up a way of calling the API: over HTTP from anything that can send a request, or with an
        SDK in your language. Each page says how to authenticate, make a first call, how values are typed, and how
        pages, errors and retries work. The SDKs are generated from the same model as the{' '}
        <a href={`${API_BASE}/`}>API reference</a> and released with it. What each operation does is the same
        whichever you use, so every operation has one page there, with its example in each SDK and over HTTP.
      </p>
      <LinkList>
        <LinkRow href={HTTP_URL} name="HTTP" note="No SDK needed: any language that can send a request." />
        {all.map((sdk) => (
          <LinkRow key={sdk.name} href={sdkUrl(sdk)} name={sdk.guide.language} note={packageLabel(sdk)} />
        ))}
      </LinkList>
    </div>
  );
}
