import type { Description } from '@/lib/api/describe';
import { changeSentence, localName, releasesNewestFirst } from '@/lib/api/changelog';
import { API_BASE, refUrl, releaseAnchor } from '@/lib/api/reference';
import { Chip, Prose } from './parts';

export function ChangelogView({ d }: { d: Description }) {
  const releases = releasesNewestFirst(d);
  const carrier = d.versions?.carrier.name ?? 'Crucible-Version';
  return (
    <div>
      <p>
        A client names the release it was written against in the <code>{carrier}</code> header, and the API answers it as
        that release until the release&apos;s sunset. Each change below says what a client of the release before it sees
        instead. Subscribe to <a href={`${API_BASE}/changelog.xml`}>the RSS feed</a> to hear of a release
        when it ships.
      </p>
      {releases.map((release) => (
        <section key={release.name}>
          <h2 id={releaseAnchor(release.name)} className="scroll-mt-20">
            {release.name}
          </h2>
          <div className="not-prose flex flex-wrap gap-1.5">
            {release.current ? <Chip tone="live">Current</Chip> : null}
            {release.from ? <Chip>From {release.from}</Chip> : <Chip>Oldest supported</Chip>}
            {release.sunset ? <Chip tone="failure">Sunsets after {release.sunset}</Chip> : null}
          </div>
          <Prose d={d} html={release.documentation.html} className="mt-4" />
          {release.sunset ? <Prose d={d} html={release.sunsetDocumentation.html} /> : null}
          {release.changes.length ? (
            <ul>
              {release.changes.map((change, i) => {
                const subject = change.subjects[0];
                const url = subject ? refUrl(d, subject) : undefined;
                return (
                  <li key={i}>
                    {url ? (
                      <a href={url}>
                        <code>{localName(subject)}</code>
                      </a>
                    ) : null}{' '}
                    {changeSentence(change)}
                    <Prose d={d} html={change.documentation.html} />
                  </li>
                );
              })}
            </ul>
          ) : release.from ? null : (
            <p className="text-faint">The first release this API supports: everything in the reference is in it.</p>
          )}
          {release.retired.length ? (
            <p>
              Retired with this release:{' '}
              {release.retired.map((id, i) => (
                <span key={id}>
                  {i ? ', ' : null}
                  <code>{localName(id)}</code>
                </span>
              ))}
              .
            </p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
