import { defineConfig, defineDocs } from 'fumadocs-mdx/config';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { remarkReferenceValues } from './src/lib/reference-values';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    // The guide pages are compiled to React. Keeping the processed Markdown
    // is what lets each one be served again at its own `.md` path.
    postprocess: { includeProcessedMarkdown: true },
  },
  meta: { schema: metaSchema },
});

export default defineConfig({
  mdxOptions: {
    // First, so the search index and the processed Markdown are built from
    // the values rather than their names.
    remarkPlugins: (plugins) => [remarkReferenceValues, ...plugins],
  },
});
