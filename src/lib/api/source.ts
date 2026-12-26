import type { StaticSource, VirtualFile } from 'fumadocs-core/source';
import type { StructuredData } from 'fumadocs-core/mdx-plugins';
import { description, sdks, type Description, type Operation, type Resource, type Shape } from './describe';
import { groups, hasPage, isEnumShape, kebab, type Group } from './reference';

/**
 * The API reference as Fumadocs pages. There is no MDX behind them: each
 * page carries the id of the operation or shape it renders, and the docs
 * route draws it from the description. Being ordinary loader pages is what
 * puts them in the same sidebar, search index and URL space as the
 * handwritten guides.
 */

export type ApiPageData = {
  title: string;
  description?: string;
  structuredData: StructuredData;
  api:
    | { kind: 'overview' }
    | { kind: 'changelog' }
    | { kind: 'operation'; id: string; method: string }
    | { kind: 'shape'; id: string }
    | { kind: 'resource'; id: string };
};

type ApiMetaData = {
  title?: string;
  root?: boolean;
  pages?: string[];
  defaultOpen?: boolean;
};

// The index is downloaded whole on the first search, so a page contributes
// its prose and the names of its fields, not every field's documentation:
// that is one click away.
function names(shape: Shape | undefined): string {
  return (shape?.members ?? []).map((m) => m.name).join(' ');
}

function operationIndex(op: Operation, d: Description): StructuredData {
  const contents: StructuredData['contents'] = [
    { heading: undefined, content: `${op.method} ${op.uri}` },
    { heading: undefined, content: op.documentation.text },
    // What each SDK calls it, so `list_graphs` finds ListGraphs.
    { heading: undefined, content: Object.values(sdks().sdks).map((sdk) => sdk.operations[op.id]?.method).filter(Boolean).join(' ') },
    { heading: 'request', content: names(op.input ? d.shapes[op.input] : undefined) },
    { heading: 'response', content: names(op.output ? d.shapes[op.output] : undefined) },
  ];
  return {
    headings: [
      { id: 'request', content: 'Request' },
      { id: 'response', content: 'Response' },
      { id: 'errors', content: 'Errors' },
    ],
    contents: contents.filter((c) => c.content),
  };
}

function resourceIndex(resource: Resource): StructuredData {
  return {
    headings: [],
    contents: [
      { heading: undefined, content: resource.documentation.text },
      { heading: undefined, content: [...Object.keys(resource.identifiers), ...Object.keys(resource.properties)].join(' ') },
    ].filter((c) => c.content),
  };
}

function shapeIndex(shape: Shape): StructuredData {
  const isEnum = isEnumShape(shape);
  const values = (shape.values ?? []).map((v) => String(v.value)).join(' ');
  return {
    headings: [{ id: isEnum ? 'values' : 'members', content: isEnum ? 'Values' : 'Members' }],
    contents: [
      { heading: undefined, content: shape.documentation.text },
      { heading: isEnum ? 'values' : 'members', content: isEnum ? values : names(shape) },
    ].filter((c) => c.content),
  };
}

// Group folders are prefixed so a resource can never share a name with a
// page beside it - Leyline has a resource called Index, and `api/index` is
// the overview. URLs come from `slugs`, so the folder name never shows.
function folder(slug: string): string {
  return `_${slug}`;
}

type ApiFile = VirtualFile<{ pageData: ApiPageData; metaData: ApiMetaData }>;

/** A group's folder: its resource's page as the folder index, its operations, then its child resources. */
function groupFiles(d: Description, group: Group, dir: string): ApiFile[] {
  const path = `${dir}/${folder(group.slug)}`;
  const files: ApiFile[] = [
    {
      type: 'meta',
      path: `${path}/meta.json`,
      data: {
        title: group.title,
        // The resource's page is listed as the folder's first entry rather
        // than left as its index, so the folder heading only opens and
        // closes the folder.
        pages: [
          ...(group.resource ? ['index'] : []),
          ...group.operations.map((op) => kebab(op.name)),
          ...group.children.map((c) => folder(c.slug)),
        ],
      },
    },
  ];
  if (group.resource) {
    files.push({
      type: 'page',
      path: `${path}/index.mdx`,
      slugs: ['api', 'resources', kebab(group.resource.name)],
      data: {
        title: group.title,
        description: group.resource.summary || undefined,
        structuredData: resourceIndex(group.resource),
        api: { kind: 'resource', id: group.resource.id },
      },
    });
  }
  for (const op of group.operations) {
    files.push({
      type: 'page',
      path: `${path}/${kebab(op.name)}.mdx`,
      // Flat URLs, independent of the group: an operation's address
      // should not move when the model regroups it.
      slugs: ['api', kebab(op.name)],
      data: {
        title: op.name,
        description: op.summary,
        structuredData: operationIndex(op, d),
        api: { kind: 'operation', id: op.id, method: op.method },
      },
    });
  }
  return [...files, ...group.children.flatMap((child) => groupFiles(d, child, path))];
}

export function apiFiles(d: Description = description()): ApiFile[] {
  const files: ApiFile[] = [];
  const grouped = groups(d);

  files.push({
    type: 'meta',
    path: 'api/meta.json',
    data: {
      title: 'API Reference',
      root: true,
      // Types last and folded: there are hundreds, and they are mostly
      // reached from the field lists that use them. They are in the tree at
      // all so a type page keeps the API tab and its breadcrumb.
      pages: ['index', 'changelog', ...grouped.map((g) => folder(g.slug)), 'types'],
    },
  });
  files.push({
    type: 'page',
    path: 'api/index.mdx',
    slugs: ['api'],
    data: {
      title: 'Overview',
      description: d.service.summary,
      structuredData: { headings: [], contents: [{ heading: undefined, content: d.service.documentation.text }] },
      api: { kind: 'overview' },
    },
  });
  files.push({
    type: 'page',
    path: 'api/changelog.mdx',
    slugs: ['api', 'changelog'],
    data: {
      title: 'Changelog',
      description: 'Every release of the API, what changed in it, and what older clients see instead.',
      structuredData: {
        headings: [],
        contents: (d.versions?.releases ?? []).map((r) => ({ heading: undefined, content: `${r.name} ${r.documentation.text}` })),
      },
      api: { kind: 'changelog' },
    },
  });

  for (const group of grouped) files.push(...groupFiles(d, group, 'api'));

  const shapes = Object.values(d.shapes)
    .filter((shape) => hasPage(d, shape))
    .sort((a, b) => a.name.localeCompare(b.name));
  files.push({
    type: 'meta',
    path: 'api/types/meta.json',
    data: { title: 'Types', defaultOpen: false, pages: shapes.map((shape) => kebab(shape.name)) },
  });
  for (const shape of shapes) {
    files.push({
      type: 'page',
      path: `api/types/${kebab(shape.name)}.mdx`,
      slugs: ['api', 'types', kebab(shape.name)],
      data: {
        title: shape.name,
        description: shape.summary || undefined,
        structuredData: shapeIndex(shape),
        api: { kind: 'shape', id: shape.id },
      },
    });
  }
  return files;
}

export function apiSource(): StaticSource<{ pageData: ApiPageData; metaData: ApiMetaData }> {
  return { files: apiFiles() };
}
