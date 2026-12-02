import { LLMS_HEADERS, docsLlmsTxt } from '@/lib/llms-index';

// Written once at build time. The place step moves this to /docs/llms.txt.
// A rewrite serves that path during `next dev`.
export const revalidate = false;

export function GET() {
  return new Response(docsLlmsTxt(), { headers: LLMS_HEADERS });
}
