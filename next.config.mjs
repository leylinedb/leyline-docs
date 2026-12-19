import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

/** @type {import('next').NextConfig} */
const config = {
  // Static export: this app is uploaded to S3 alongside the Astro build,
  // and there is no server anywhere in the deployment to run it.
  // Left unset in dev. With it on, a rewrite is checked against the
  // browser's URL, so /docs/cypher/algorithms.md can never reach the
  // handler that renders it.
  ...(process.env.NODE_ENV === 'production' ? { output: 'export' } : {}),
  reactStrictMode: true,
  // Never emit client-side source maps into the public static export.
  productionBrowserSourceMaps: false,

  // No basePath. The routes live at /docs inside this app already, and its
  // hashed assets stay at /_next - which is what the combined site's
  // CloudFront behaviours are cut for. A basePath would move them to
  // /docs/_next and quietly drop them out of the immutable cache rule.

  // Emit `dir/index.html` so /docs/storage resolves to a real file. The
  // Astro build uses the same convention, and the CloudFront function
  // rewrites onto it.
  trailingSlash: true,

  // No Image Optimization server exists in a static export.
  images: { unoptimized: true },

  // The site that assembles this build checks this repository out inside its
  // own, which has a lockfile too. Keep Turbopack scoped to this app rather
  // than inferring a root above it.
  turbopack: { root: process.cwd() },

  // The Markdown for a page is rendered at /markdown, because /docs is already
  // the HTML catch-all. After public files and the HTML routes miss, this
  // serves it at the page's own path. The static export does not apply
  // rewrites, so the build copies the files onto those paths itself.
  async rewrites() {
    return {
      // Before public files, so the generated API index replaces Crucible's
      // copy at the same path during dev. The build overwrites the file.
      beforeFiles: [{ source: '/docs/api/llms.txt', destination: '/indexes/api' }],
      afterFiles: [
        { source: '/docs.md', destination: '/markdown/page' },
        { source: '/docs/:path*.md', destination: '/markdown/:path*/page' },
        { source: '/docs/llms.txt', destination: '/indexes/docs' },
      ],
    };
  },
};

export default withMDX(config);
