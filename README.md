# Leyline documentation

The source of [leylinedb.com/docs](https://leylinedb.com/docs/): the guides,
the SDK pages and the API reference for [Leyline](https://leylinedb.com), a
serverless graph database.

It is one [Fumadocs](https://fumadocs.dev) app on Next.js, exported as static
files. Three sections share one sidebar, one search index and one URL space
under `/docs`:

| Section | Source | Written by |
|---|---|---|
| Guides | `content/docs/(guides)/*.mdx` | People, in pull requests here |
| SDKs (`/docs/sdk/`) | `api/sdks.json` | Each Leyline release |
| API reference (`/docs/api/`) | `api/describe.json` | Each Leyline release |

## Run it

Node.js 22.12 or later.

```sh
npm ci
npm run dev      # http://localhost:3000/docs
```

```sh
npm run build    # static export -> out/
npm start        # serves out/
```

The build needs the API reference (`api/` and `public/docs/api/`, see below).
A checkout without it can install and typecheck, and the build says what is
missing.

Before opening a pull request:

```sh
npm run check:public      # nothing tracked names a private organization or registry
npm run check:reference   # the API reference is whole and agrees with itself
npm run types:check
npm run build
```

CI runs the same four.

## Writing a guide

A guide is an MDX file under `content/docs/(guides)/`. Its folder's
`meta.json` sets its place in the sidebar. Link to other pages by their site
path, with the trailing slash: `/docs/operations/access/`.

A guide never states a version by hand. Inside inline code or a code block,
write the value's name and the build fills it in from the API reference:

| Write | Becomes |
|---|---|
| `{{api.version}}` | The API release the reference describes |
| `{{sdk.ts.version}}` | The TypeScript SDK's release (`@leylinedb/client` on npm) |
| `{{sdk.python.version}}` | The Python SDK's release (`leylinedb` on PyPI) |
| `{{sdk.rust.version}}` | The Rust SDK's release (`leylinedb` on crates.io) |

A name the reference does not have fails the build. The page, its Markdown
and the search index all carry the value, so a release that moves an SDK's
version moves every install step with it.

## The API reference

The reference and the SDK pages are generated from the model of the Leyline
API. Nothing in them is written here: not a field's description, a sample,
an install step or an SDK's name.

**Do not edit these files.** Each Leyline release opens a pull request from
the `release/api-reference-sync` branch that replaces them as a set, once
the SDKs it describes are published:

```
api/reference-version.json     {"packageVersion": "..."} - which release this is
api/describe.json              the reference as data (crucible.describe/1)
api/sdks.json                  each SDK's guide, names and snippets (crucible.sdks/1)
api/changes.json               the API's release chain (crucible.changes/1)
api/openapi.json               the same API as an OpenAPI 3.1 document
api/.crucible                  the list of files the release owns

public/docs/api/               the same four data files, served as downloads,
                               with llms.txt, llms-full.txt and src/ (the
                               reference as Markdown)
```

The site reads `api/` and serves `public/docs/api/` at `/docs/api/`.
`api/.crucible` lists every file of the set. The next release replaces
exactly those files, removes the ones it no longer writes and refuses to
overwrite a file the list does not name, so a reference copied in by hand
blocks the release after it. `npm run check:reference` fails on a set that
is incomplete, mismatched between the two directories or out of step with
its list.

To change what the reference says, change the API's model; the release that
ships the change brings the new text. To report a mistake in it, open an
issue here.

### SDKs

`api/sdks.json` describes each SDK: its guide, its install steps and a
complete program for every operation.

| SDK | Package | Repository |
|---|---|---|
| TypeScript | [`@leylinedb/client`](https://www.npmjs.com/package/@leylinedb/client) on npm | [leylinedb/leyline-ts](https://github.com/leylinedb/leyline-ts) |
| Python | [`leylinedb`](https://pypi.org/project/leylinedb/) on PyPI | [leylinedb/leyline-python](https://github.com/leylinedb/leyline-python) |
| Rust | [`leylinedb`](https://crates.io/crates/leylinedb) on crates.io | [leylinedb/leyline-rust](https://github.com/leylinedb/leyline-rust) |

An SDK added to the reference gets its page at `/docs/sdk/<language>/` and
its tab on every operation's example with no change here. A guide shows an
SDK's install steps when the reference marks it both `public` and
`released`; otherwise the page says the SDK is not available yet and still
describes its calls.

## What the site serves

Every page is also Markdown at its own path with `.md` added:
`/docs/quickstart.md` beside `/docs/quickstart/`, and `/docs.md` for the docs
index.

| Path | Holds |
|---|---|
| `/docs/llms.txt` | The guides and SDK pages, as links to their Markdown |
| `/docs/api/llms.txt` | Every operation and type, as links to their Markdown |
| `/docs/api/llms-full.txt` | The whole reference in one file |
| `/docs/api/describe.json`, `sdks.json`, `changes.json`, `openapi.json` | The reference as data |
| `/docs/api/changelog.xml` | The API's releases as a feed |
| `/api/search` | The static search index |

## How it is published

`npm run build` writes a static export to `out/`. The site at leylinedb.com
builds this repository's `main` and places the export under its landing
page. It takes these paths from `out/`, so a change that moves one changes
the published site:

```
out/docs/          the pages, their Markdown and the reference downloads
out/docs.md        the docs index as Markdown
out/_next/         hashed assets
out/api/search     the search index
out/__next.*.txt   the router's prefetch data
```

The app has no `basePath`: its routes are under `/docs` already and its
assets stay at `/_next`.

## Layout

```
content/docs/(guides)/   the handwritten guides
api/                     the API reference the site reads (generated)
public/docs/api/         the API reference the site serves (generated)
src/lib/api/             the reference as pages: URLs, grouping, search text
src/lib/sdk/             the SDK guides as pages
src/components/api/      how a reference page is drawn
src/components/sdk/      how an SDK page is drawn
src/lib/page-markdown.ts each page as Markdown
src/lib/llms-index.ts    the two llms.txt indexes
scripts/                 the checks, and the step that places Markdown in out/
```

## License

[Apache-2.0](LICENSE).
