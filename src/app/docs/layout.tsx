import type { ReactNode } from 'react';
import { DocsWorkbench } from '@/components/docs-workbench';
import { LanguageParam } from '@/components/language-param';
import { sdks } from '@/lib/api/describe';
import { exampleLanguages } from '@/lib/api/reference';
import { source } from '@/lib/source';

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsWorkbench tree={source.getPageTree()}>
      <LanguageParam languages={exampleLanguages(sdks())} />
      {children}
    </DocsWorkbench>
  );
}
