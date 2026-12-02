import { description, sdks } from './api/describe';

/**
 * Values a handwritten guide takes from the API reference, so a release
 * that moves an SDK's version moves the guide's install step with it and
 * nobody edits a pin by hand.
 *
 * A guide writes a value as `{{name}}` inside inline code or a code block:
 *
 *   {{api.version}}          the API release the reference describes
 *   {{sdk.ts.version}}       an SDK's release, by its name in the reference
 *                            (`ts`, `python`, `rust`)
 *
 * It is replaced before the page is compiled, so the page, its Markdown and
 * the search index all carry the value. A name the reference does not have
 * fails the build rather than publishing the braces.
 */
const VALUE = /\{\{([a-z0-9.]+)\}\}/g;

function value(name: string): string {
  if (name === 'api.version') return description().service.version;
  const sdk = name.match(/^sdk\.([a-z0-9]+)\.version$/);
  const version = sdk ? sdks().sdks[sdk[1]]?.guide.version : undefined;
  if (!version) throw new Error(`{{${name}}} names no value in the API reference`);
  return version;
}

type Node = { type: string; value?: string; children?: Node[] };

function replace(node: Node): void {
  if ((node.type === 'code' || node.type === 'inlineCode') && node.value?.includes('{{')) {
    node.value = node.value.replace(VALUE, (_, name: string) => value(name));
  }
  node.children?.forEach(replace);
}

/** A remark plugin: fills `{{name}}` in a guide's code from the API reference. */
export function remarkReferenceValues() {
  return (tree: Node): void => replace(tree);
}
