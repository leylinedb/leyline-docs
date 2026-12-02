import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * The `crucible.describe/1` contract, as Crucible's docs generator writes it
 * (crucible/docs/docs.md, "The crucible.describe/1 contract"). Only the
 * fields this site reads are typed; the contract promises additive fields may
 * appear, so nothing here should treat an unknown key as an error.
 */

export interface Documentation {
  markdown: string;
  /** Sanitized by Crucible at build time - the only markup we insert raw. */
  html: string;
  text: string;
}

export interface Notes {
  deprecated: { message: string | null; since: string | null } | null;
  since: string | null;
  unstable: boolean;
  externalDocs: Record<string, string>;
}

export interface Constraints {
  length: { min: number | null; max: number | null } | null;
  range: { min: number | string | null; max: number | string | null } | null;
  pattern: string | null;
  uniqueItems: boolean;
}

export interface Member {
  name: string;
  wireName: string;
  target: string;
  targetName: string;
  targetType: string;
  required: boolean;
  nullable: boolean;
  sensitive: boolean;
  internal: boolean;
  default: unknown;
  constraints: Constraints;
  timestampFormat: string;
  documentation: Documentation;
  notes: Notes;
  history?: History;
}

export interface Binding {
  labels: string[];
  body: string[];
  query: { member: string; name: string }[];
  headers: { member: string; name: string }[];
  payload: { member: string; kind: string; mediaType: string | null } | null;
}

/** When an element joined the API and which releases changed it. */
export interface History {
  /** The release since which every release has it; null when the oldest supported one does. */
  added: string | null;
  changed: string[];
  missing: string[];
}

/** A request or response as it travels, in an example or a generated sample. */
export interface WireMessage {
  method?: string;
  uri?: string;
  labels?: Record<string, string>;
  query?: { name: string; value: string }[];
  headers: Record<string, string>;
  body: unknown;
  payload?: unknown;
}

export interface Fallback {
  path: string;
  shape: string;
  pattern: string | null;
  reason: string;
}

/**
 * A request and response generated from the model alone, present on every
 * operation; shown only where the model declares no example.
 */
export interface GeneratedSample {
  generated: true;
  input: WireMessage | null;
  minimalInput: WireMessage | null;
  output: WireMessage | null;
  fallbacks: Fallback[];
}

export interface ErrorInfo {
  shape: string;
  wireCode: string;
  status: number;
  fault: 'client' | 'server';
  retryable: { throttling: boolean } | null;
  sample?: { generated: true; message: WireMessage | null; fallbacks: Fallback[] };
}

export interface EnumValue {
  name: string;
  value: string | number;
  internal: boolean;
  documentation: Documentation;
  notes: Notes;
  history?: History;
}

export interface Shape {
  id: string;
  name: string;
  /** The first sentence of its documentation, as plain text. */
  summary: string;
  kind: string;
  internal: boolean;
  sensitive: boolean;
  documentation: Documentation;
  notes: Notes;
  members: Member[];
  constraints?: Constraints;
  error?: ErrorInfo | null;
  values?: EnumValue[];
  sparse?: boolean;
  history?: History;
}

export interface Pagination {
  inputToken: string;
  outputToken: string;
  items: string | null;
  pageSize: string | null;
}

export interface Example {
  title: string;
  documentation: Documentation;
  input: WireMessage | null;
  output: WireMessage | null;
  /** The error the example ends in: its shape, its status, and the response as it travels. */
  error: { message: WireMessage; shape: string; status: number; wireCode: string } | null;
}

/** Who calls an operation that a third party signs, and where the signature travels. */
export interface Sender {
  name: string;
  member: string;
  header: string;
}

export interface Operation {
  id: string;
  name: string;
  /** The first sentence of its documentation, as plain text. */
  summary: string;
  internal: boolean;
  documentation: Documentation;
  notes: Notes;
  resources: string[];
  protocol: string;
  method: string;
  uri: string;
  status: number;
  request: Binding;
  response: Binding;
  input: string | null;
  output: string | null;
  errors: string[];
  /** Effective auth scheme ids. */
  auth: string[];
  /** Present when a third party calls the operation and signs each request. */
  sender?: Sender;
  readonly: boolean;
  idempotent: boolean;
  idempotencyToken: string | null;
  pagination: Pagination | null;
  examples: Example[];
  sample?: GeneratedSample;
  requirementSentences?: string[];
  requirementDocumentation?: Documentation[];
  history?: History;
}

export interface Lifecycle {
  create: string | null;
  put: string | null;
  read: string | null;
  update: string | null;
  delete: string | null;
  list: string | null;
}

export interface Resource {
  id: string;
  name: string;
  /** The first sentence of its documentation, as plain text. */
  summary: string;
  internal: boolean;
  documentation: Documentation;
  notes: Notes;
  /** Entry name to target shape id; the target may be absent from `shapes`. */
  identifiers: Record<string, string>;
  properties: Record<string, string>;
  /** Child resource ids. */
  resources: string[];
  operations: string[];
  lifecycle: Lifecycle;
}

export interface Change {
  kind: string;
  subjects: string[];
  documentation: Documentation;
  shape?: string;
  member?: string;
  operation?: string;
  value?: string;
  error?: string;
  method?: string | null;
  uri?: string | null;
  older: Record<string, unknown> | null;
}

export interface Release {
  name: string;
  current: boolean;
  from: string | null;
  documentation: Documentation;
  sunset: string | null;
  sunsetDocumentation: Documentation;
  retired: string[];
  changes: Change[];
}

export interface Versions {
  current: string;
  carrier: { kind: string; name: string };
  releases: Release[];
}

/**
 * One group of the order Crucible lists the API in: a resource (null for
 * the operations on none), how many parents it has in the model's tree,
 * and its operations, lifecycle first.
 */
export interface NavigationGroup {
  resource: string | null;
  level: number;
  operations: string[];
}

export interface Description {
  format: 'crucible.describe/1';
  service: {
    id: string;
    name: string;
    title: string;
    version: string;
    /** The first sentence of its documentation, as plain text. */
    summary: string;
    documentation: Documentation;
    errors: string[];
    resourceRoots: string[];
  };
  resources: Record<string, Resource>;
  operations: Record<string, Operation>;
  shapes: Record<string, Shape>;
  /** The order the API is listed in, settled by Crucible for every renderer. */
  navigation: NavigationGroup[];
  /** Null for a service without an API version. */
  versions: Versions | null;
}

/**
 * Crucible's docs output for the public API. Each Leyline release opens a
 * pull request here that replaces it as a whole, so nothing below is edited
 * by hand: change the model in the Leyline service and the next release
 * carries it.
 *
 *   api/reference-version.json   which reference release this is
 *   api/describe.json            crucible.describe/1 - the reference itself
 *   api/sdks.json                crucible.sdks/1 - each SDK's guide and snippets
 *   api/changes.json             crucible.changes/1 - the release chain alone
 *   api/openapi.json             the same API as an OpenAPI 3.1 document
 *
 * These are the site's inputs. The same four data files, with llms.txt,
 * llms-full.txt and the Markdown pages (src/), are under public/docs/api/,
 * where the site serves them as generated at /docs/api/.
 */
export const REFERENCE = process.env.LEYLINE_API_REFERENCE ?? join(/* turbopackIgnore: true */ process.cwd(), 'api');

// The files are named one by one. Ignored for tracing, so the build does not
// take every file in the project for a dependency of these reads.
function referencePath(file: string): string {
  return join(/* turbopackIgnore: true */ REFERENCE, file);
}

function read(file: string): unknown {
  const path = referencePath(file);
  try {
    return JSON.parse(readFileSync(path, 'utf8'));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
    throw new Error(`${path} is missing: the API reference has not been added to this checkout. See "The API reference" in README.md.`);
  }
}

function load<T>(file: string, format: string): T {
  const parsed = read(file) as { format?: unknown };
  // The contracts ask consumers to refuse versions they do not know rather
  // than guess at them.
  if (parsed.format !== format) {
    throw new Error(`${referencePath(file)}: unsupported format ${String(parsed.format)}, expected ${format}`);
  }
  return parsed as T;
}

let cachedVersion: string | undefined;

/** The release of the API reference this checkout holds, as its release pull request wrote it. */
export function referenceVersion(): string {
  if (!cachedVersion) {
    const { packageVersion } = read('reference-version.json') as { packageVersion?: unknown };
    if (typeof packageVersion !== 'string' || !packageVersion) {
      throw new Error(`${referencePath('reference-version.json')} names no packageVersion`);
    }
    cachedVersion = packageVersion;
  }
  return cachedVersion;
}

let cached: Description | undefined;

export function description(): Description {
  if (!cached) {
    cached = load<Description>('describe.json', 'crucible.describe/1');
    // Additive fields this site depends on: an older Crucible wrote neither.
    if (!Array.isArray(cached.navigation) || typeof cached.service.summary !== 'string') {
      throw new Error(`${referencePath('describe.json')} has no navigation or summaries: regenerate it with a Crucible that writes them`);
    }
  }
  return cached;
}

// ── crucible.sdks/1 ─────────────────────────────────────────────────────

export interface SdkMember {
  member: string;
  name: string;
  type: string;
  optional: boolean;
}

export interface SdkValue {
  type: string;
  style: string;
  fallible: boolean;
  members: SdkMember[];
}

export interface SdkOperation {
  method: string;
  asyncMethod: string | null;
  optionsMethod: string | null;
  paginators: string[] | null;
  input: SdkValue | null;
  output: SdkValue | null;
  /** A complete program calling the operation. */
  snippet: string;
  /** The same program paging through the results, for a paginated operation. */
  paginatedSnippet: string | null;
}

/** How a package is added to a project, as its release channel allows. */
export interface InstallSteps {
  /** Shell lines, version included. */
  commands: string[];
  /** A manifest entry to add instead of, or beside, the commands. */
  manifest: { fence: string; text: string } | null;
  note: string | null;
  /** `note` as HTML Crucible sanitized. */
  noteHtml: string | null;
}

/** One section of a package's generated guide: `client`, `call`, `pagination`, `errors`, `retries`, `links`. */
export interface GuideSection {
  id: string;
  title: string;
  markdown: string;
  /** Sanitized by Crucible at build time; code blocks are `<pre><code class="language-..">`. */
  html: string;
}

/** A package's generated README as data: what this site shows as the SDK's guide. */
export interface Guide {
  /** The language as a reader names it: `TypeScript`. */
  language: string;
  /** The code-fence language of its snippets: `ts`. */
  fence: string;
  version: string | null;
  refersTo: string;
  install: InstallSteps;
  sections: GuideSection[];
}

export interface Sdk {
  name: string;
  language: string;
  audience: string;
  /**
   * Whether the SDK's release channel is one anyone can install from: a
   * public registry, a public repository. Written since Crucible 0.10; a
   * reference without it describes no public SDK.
   */
  public?: boolean;
  /** Whether a released version was named: only then do the install steps fetch a release. */
  released: boolean;
  guide: Guide;
  package: { ecosystem: string; name: string; import: string; imports: string[]; qualifier: string };
  client: { name: string; construct: string; statements: boolean; fallible: boolean };
  endpoint: string | null;
  endpointEnv: string | null;
  middleware: { name: string; headers: string[] }[];
  /** Absent for an operation the SDK does not expose, such as a sender-signed one. */
  operations: Record<string, SdkOperation>;
}

export interface HttpRequest {
  method: string;
  uri: string;
  headers: { name: string; value: string }[];
  body: string | null;
  bodyEncoding: 'utf-8' | 'base64' | null;
  example: string | null;
  omitted: { name: string; reason: string }[];
  /** A curl command sending the request. */
  snippet: string;
}

export interface Sdks {
  format: 'crucible.sdks/1';
  service: string;
  /** Keyed by the SDK file's `[sdk.<name>]`. */
  sdks: Record<string, Sdk>;
  http: { endpointEnv: string; tokenEnv: string | null; operations: Record<string, HttpRequest>; guide: HttpGuide };
}

/**
 * How to call the API without an SDK, in sections of the shape an SDK's
 * guide has: Crucible writes it from the model, like theirs.
 */
export interface HttpGuide {
  /** `HTTP`. */
  language: string;
  /** The code-fence language of its commands: `sh`. */
  fence: string;
  sections: GuideSection[];
}

let cachedSdks: Sdks | undefined;

export function sdks(): Sdks {
  if (!cachedSdks) {
    cachedSdks = load<Sdks>('sdks.json', 'crucible.sdks/1');
    const without = Object.values(cachedSdks.sdks).find((sdk) => !sdk.guide);
    if (without) {
      throw new Error(`${referencePath('sdks.json')}: sdk.${without.name} has no guide: regenerate it with a Crucible that writes one`);
    }
    if (!cachedSdks.http.guide) {
      throw new Error(`${referencePath('sdks.json')}: http has no guide: regenerate it with a Crucible that writes one`);
    }
  }
  return cachedSdks;
}
