import type { TableOfContents } from 'fumadocs-core/toc';
import type { ApiPageData } from './source';
import { sdks, type Description } from './describe';
import { releasesNewestFirst } from './changelog';
import { flatGroups, groups, isEnumShape, releaseAnchor, sdkList, usedBy } from './reference';

/** Stable anchors for the headings in Crucible's sanitized documentation. */
export function documentSections(html: string) {
  const toc: TableOfContents = [];
  const seen = new Map<string, number>();
  const content = html.replace(/<h([2-6])(?:\s[^>]*)?>([\s\S]*?)<\/h\1>/g, (_, level: string, body: string) => {
    const title = body.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section';
    const count = (seen.get(slug) ?? 0) + 1;
    seen.set(slug, count);
    const id = `details-${slug}${count > 1 ? `-${count}` : ''}`;
    toc.push({ title, url: `#${id}`, depth: Number(level) });
    return `<h${level} id="${id}">${body}</h${level}>`;
  });
  return { html: content, toc };
}

/** The outline and rendered sections derive from the same model data. */
export function apiOutline(ref: ApiPageData['api'], d: Description): TableOfContents {
  const item = (id: string, title: string, depth = 2) => ({ title, url: `#${id}`, depth });
  if (ref.kind === 'changelog') return releasesNewestFirst(d).map((r) => item(releaseAnchor(r.name), r.name));
  const entity = ref.kind === 'operation' ? d.operations[ref.id] : ref.kind === 'shape' ? d.shapes[ref.id] : ref.kind === 'resource' ? d.resources[ref.id] : d.service;
  const prose = documentSections(entity.documentation.html).toc;
  if (ref.kind === 'overview') return [
    ...prose,
    ...(sdkList(sdks()).some((s) => s.endpoint) ? [item('endpoint', 'Endpoint')] : []),
    item('sdks', 'SDKs'), item('idempotency', 'Retries and idempotency'),
    item('agents', 'For agents'), item('errors', 'Common errors'), item('operations', 'Operations'),
    ...flatGroups(groups(d)).map(({ group }) => item(`group-${group.slug}`, group.title, 3)),
  ];
  if (ref.kind === 'operation') return prose;
  if (ref.kind === 'shape') {
    const shape = d.shapes[ref.id];
    return [
      ...prose,
      isEnumShape(shape) ? item('values', 'Values') : item('members', 'Members'),
      ...(shape.error?.sample?.message?.body != null ? [item('response', 'Response')] : []),
      ...(usedBy(d, shape).length ? [item('used-by', 'Used by')] : []),
    ];
  }
  const resource = d.resources[ref.id];
  const lifecycleIds = new Set(
    Object.values(resource.lifecycle).filter((id): id is string => Boolean(id && d.operations[id])),
  );
  const hasOtherOps = resource.operations.some((id) => Boolean(d.operations[id]) && !lifecycleIds.has(id));
  const hasChildResources = resource.resources.some((id) => Boolean(d.resources[id]));
  return [...prose,
    ...(Object.keys(resource.identifiers).length ? [item('identifiers', 'Identifiers')] : []),
    ...(Object.keys(resource.properties).length ? [item('properties', 'Properties')] : []),
    ...(lifecycleIds.size ? [item('lifecycle', 'Lifecycle')] : []),
    ...(hasOtherOps ? [item('operations', 'Other operations')] : []),
    ...(hasChildResources ? [item('resources', 'Resources inside')] : []),
  ];
}
