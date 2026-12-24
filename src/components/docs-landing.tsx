import Link from 'next/link';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  Code2Icon,
  DatabaseIcon,
  DownloadIcon,
  GaugeIcon,
  HistoryIcon,
  NetworkIcon,
  PlayIcon,
  PlugIcon,
  ShieldCheckIcon,
  TerminalIcon,
  UploadIcon,
} from 'lucide-react';

const START_CARDS = [
  {
    eyebrow: '01 / Start',
    title: 'Quickstart',
    description: 'Create a disposable graph, write nodes and relationships, and query them back in minutes.',
    href: '/docs/quickstart/',
    tone: 'hot',
    icon: PlayIcon,
  },
  {
    eyebrow: '02 / Query',
    title: 'Cypher reference',
    description: 'Supported openCypher patterns, clauses, expressions, writes, full-text search, and query bounds.',
    href: '/docs/cypher/',
    tone: 'cool',
    icon: Code2Icon,
  },
  {
    eyebrow: '03 / Analytics',
    title: 'Graph algorithms',
    description: 'Run PageRank, WCC, SCC, label propagation, Louvain, BFS, k-core, and local clustering as background jobs.',
    href: '/docs/cypher/algorithms/',
    tone: 'live',
    icon: NetworkIcon,
  },
] as const;

const OPERATE_CARDS = [
  {
    title: 'Import data',
    description: 'Load JSONL or CSV from direct uploads or an S3 bucket prefix.',
    href: '/docs/operations/imports/',
    icon: UploadIcon,
  },
  {
    title: 'Queries & jobs',
    description: 'Bounded synchronous reads, keyset paging, queued writes, and background jobs.',
    href: '/docs/operations/queries/',
    icon: TerminalIcon,
  },
  {
    title: 'Backups & recovery',
    description: 'Restore from backups or query retained commit history at any point in time.',
    href: '/docs/operations/recovery/',
    icon: HistoryIcon,
  },
  {
    title: 'Whole-graph export',
    description: 'Export complete graph snapshots back to an S3 prefix in your AWS account.',
    href: '/docs/operations/export/',
    icon: DownloadIcon,
  },
  {
    title: 'Manage access',
    description: 'Organizations, member invitations, scoped RBAC roles, MFA, and expiring API keys.',
    href: '/docs/operations/access/',
    icon: ShieldCheckIcon,
  },
  {
    title: 'Limits & usage',
    description: 'Safe retries, throttling quotas, spend caps, and metered organization billing.',
    href: '/docs/operations/limits-and-usage/',
    icon: GaugeIcon,
  },
] as const;

const SDK_CARDS = [
  { name: 'TypeScript', pkg: '@leylinedb/client', href: '/docs/sdk/typescript/' },
  { name: 'Python', pkg: 'leylinedb', href: '/docs/sdk/python/' },
  { name: 'Rust', pkg: 'leylinedb', href: '/docs/sdk/rust/' },
  { name: 'HTTP & OpenAPI', pkg: 'REST / JSON', href: '/docs/sdk/http/' },
] as const;

const TONE_CLASS = {
  hot: 'border-(--ley-hot)/35 bg-(--ley-hot)/10 text-(--ley-hot)',
  cool: 'border-(--ley-cool)/35 bg-(--ley-cool)/10 text-(--ley-cool)',
  live: 'border-(--ley-live)/35 bg-(--ley-live)/10 text-(--ley-live)',
} as const;

export function DocsLanding() {
  return (
    <div className="not-prose flex flex-col gap-10">
      {/* Primary actions */}
      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/docs/quickstart/"
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-(--ley-hot) px-4 text-sm font-medium text-[#1a0410] transition-opacity hover:opacity-90"
        >
          <span>Start the quickstart</span>
          <ArrowRightIcon className="size-4" />
        </Link>
        <Link
          href="/docs/api/"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-(--ley-line-hi) bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <BookOpenIcon className="size-4 text-muted-foreground" />
          <span>API reference</span>
        </Link>
        <Link
          href="/docs/mcp/"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-(--ley-line-hi) bg-card px-4 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
        >
          <PlugIcon className="size-4 text-muted-foreground" />
          <span>Connect an MCP client</span>
        </Link>
      </div>

      {/* 3-card Start Here row */}
      <section aria-labelledby="docs-start-heading" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="docs-start-heading" className="scroll-mt-28 font-brand text-lg font-semibold tracking-[-0.02em] text-foreground">
            Start building
          </h2>
          <span className="font-mono text-xs text-faint">Core guides</span>
        </div>
        <div className="grid gap-3.5 md:grid-cols-3">
          {START_CARDS.map(({ eyebrow, title, description, href, tone, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-3 rounded-[10px] border border-(--ley-line-hi) bg-card p-5 shadow-[var(--card-shadow),var(--top-catch)] transition-colors hover:border-(--ley-hot)/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`grid size-8 place-items-center rounded-[7px] border ${TONE_CLASS[tone]}`}>
                  <Icon className="size-4" />
                </span>
                <span className="font-mono text-[11px] text-faint">{eyebrow}</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-brand text-base font-semibold tracking-[-0.015em] text-foreground">{title}</h3>
                <p className="text-[13px] leading-relaxed text-muted-foreground">{description}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-xs font-medium text-foreground">
                <span>Read guide</span>
                <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2x3 Hairline Operations grid */}
      <section aria-labelledby="operate-a-graph" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="operate-a-graph" className="scroll-mt-28 font-brand text-lg font-semibold tracking-[-0.02em] text-foreground">
            Operate a graph
          </h2>
          <span className="font-mono text-xs text-faint">Production workflows</span>
        </div>
        <div className="grid overflow-hidden rounded-[10px] border border-(--ley-line-hi) bg-border gap-px sm:grid-cols-2 lg:grid-cols-3">
          {OPERATE_CARDS.map(({ title, description, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-2.5 bg-card p-4 transition-colors hover:bg-secondary/60"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-brand text-sm font-semibold text-foreground">
                  <Icon className="size-4 text-faint transition-colors group-hover:text-(--ley-hot)" />
                  <span>{title}</span>
                </span>
                <ArrowRightIcon className="size-3.5 text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* SDKs & API strip */}
      <section aria-labelledby="docs-sdks-heading" className="flex flex-col gap-4">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="docs-sdks-heading" className="scroll-mt-28 font-brand text-lg font-semibold tracking-[-0.02em] text-foreground">
            SDKs &amp; API reference
          </h2>
          <Link href="/docs/sdk/" className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">
            <span>All SDKs</span>
            <ArrowUpRightIcon className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SDK_CARDS.map(({ name, pkg, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex flex-col gap-1 rounded-[8px] border border-border bg-card px-3.5 py-3 transition-colors hover:border-(--ley-line-hi) hover:bg-secondary/50"
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="font-brand text-sm font-semibold text-foreground">{name}</strong>
                <DatabaseIcon className="size-3.5 text-faint transition-colors group-hover:text-(--ley-hot)" />
              </div>
              <code className="font-mono text-[11px] text-faint">{pkg}</code>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
