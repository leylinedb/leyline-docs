import { createElement, type ReactNode } from 'react';
import { BoxIcon } from 'lucide-react';
import { MethodBadge } from '@/components/api/badges';
import { docs } from 'collections/server';
import { loader, type LoaderPlugin } from 'fumadocs-core/source';
import { apiSource, type ApiPageData } from '@/lib/api/source';
import { sdkSource } from '@/lib/sdk/source';

// A sidebar row: a fixed mark column (the method, or a resource's box), then
// the name, so every name in a folder starts on one line.
function navRow(mark: ReactNode, name: ReactNode) {
  return createElement(
    'span',
    { className: 'flex min-w-0 items-center gap-2', key: 'ley-nav' },
    mark,
    createElement('span', { className: 'min-w-0 wrap-anywhere' }, name),
  );
}

/**
 * Sidebar entries for operations carry their HTTP method, as the page
 * header does, so the list scans by verb as well as by name.
 */
const methodBadges: LoaderPlugin = {
  name: 'leyline:method-badges',
  transformPageTree: {
    file(node, filePath) {
      if (!filePath) return node;
      const file = this.storage.read(filePath);
      const api = file?.format === 'page' ? (file.data as Partial<ApiPageData>).api : undefined;
      // A resource's page leads its own folder: its model name, spelled as
      // the operations under it are, with a resource mark where they carry
      // their method.
      if (api?.kind === 'resource') {
        node.name = navRow(
          createElement(
            'span',
            { className: 'flex w-[2.4rem] shrink-0 justify-end text-cool', 'aria-hidden': true },
            createElement(BoxIcon, { className: 'size-3.5' }),
          ),
          api.id.split('#')[1] ?? api.id,
        );
        return node;
      }
      if (api?.kind !== 'operation') return node;
      node.name = navRow(createElement(MethodBadge, { method: api.method, plain: true }), node.name);
      return node;
    },
  },
};

// Routes live under /docs inside this app - there is no basePath, so this
// prefix is the real one and the assemble script copies `out/docs` straight
// across.
//
// Three sources, one tree: the handwritten guides from content/docs, and
// the API reference and the SDK pages, both generated from Crucible's
// output for the model. Each is a root folder, which Fumadocs draws as a
// tab at the top of the sidebar.
export const source = loader({
  baseUrl: '/docs',
  source: {
    docs: docs.toFumadocsSource(),
    api: apiSource(),
    sdk: sdkSource(),
  },
  plugins: [methodBadges],
});
