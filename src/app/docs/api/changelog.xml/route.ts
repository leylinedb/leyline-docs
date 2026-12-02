import { description } from '@/lib/api/describe';
import { feed } from '@/lib/api/changelog';

// Written once at build time: `output: 'export'` has no server to answer it.
export const revalidate = false;

export function GET() {
  return new Response(feed(description()), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
