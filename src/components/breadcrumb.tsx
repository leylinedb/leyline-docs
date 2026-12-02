'use client';

import { Fragment, useMemo } from 'react';
import Link from 'fumadocs-core/link';
import { getBreadcrumbItemsFromPath } from 'fumadocs-core/breadcrumb';
import { useTreeContext, useTreePath } from 'fumadocs-ui/contexts/tree';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

/**
 * Where the page sits in the tree, as shadcn's breadcrumb. It takes the
 * place of Fumadocs' own (DocsPage's breadcrumb slot), which painted the
 * last item in the accent: on these pages yellow marks only what is on,
 * and the breadcrumb is where the page sits.
 */
export function PageBreadcrumb({ includePage = false }: { includePage?: boolean }) {
  const path = useTreePath();
  const { root } = useTreeContext();
  const items = useMemo(() => getBreadcrumbItemsFromPath(root, path.map((item) => {
    if (item.type !== 'folder' || item.index) return item;
    // Resource pages remain explicit sidebar children rather than folder links.
    const index = item.children.find((child) => child.type === 'page' && child.$ref?.endsWith('/index.mdx'));
    return index?.type === 'page' ? { ...item, index } : item;
  }), { includePage }), [root, path, includePage]);
  if (items.length === 0) return null;
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, i) => (
          <Fragment key={i}>
            {i ? <BreadcrumbSeparator /> : null}
            <BreadcrumbItem>
              {includePage && i === items.length - 1 ? (
                <span aria-current="page" className="text-foreground">{item.name}</span>
              ) : item.url ? (
                <BreadcrumbLink render={<Link href={item.url} />} className="rounded-md px-2 py-1.5 outline-none transition-colors duration-100 hover:text-foreground focus-visible:text-foreground motion-reduce:transition-none">{item.name}</BreadcrumbLink>
              ) : (
                <span className="text-muted-foreground">{item.name}</span>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
