import { redirect } from 'next/navigation';

// This app owns /docs and nothing else - the Astro build supplies the real
// root, and scripts/assemble-site.sh overlays it on top of this. The page
// exists so the export has a root route at all; it is discarded during
// assembly and never reaches the bucket.
export default function Root() {
  redirect('/docs');
}
