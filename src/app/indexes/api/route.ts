import { LLMS_HEADERS, apiLlmsTxt } from '@/lib/llms-index';

// Written once at build time and copied over Crucible's file at
// /docs/api/llms.txt. The public file remains the input. A beforeFiles
// rewrite wins over it during `next dev`.
export const revalidate = false;

export function GET() {
  return new Response(apiLlmsTxt(), { headers: LLMS_HEADERS });
}
