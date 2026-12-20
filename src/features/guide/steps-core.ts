// A card's text as steps, one thing at a time, for a phone standing half open on a table (ui/GuideSteps.tsx). Nothing
// is dropped or reworded: every paragraph and every point of a list is a step of its own. The line that opens a list
// ("After every 30 compressions:") and the headings travel with what they introduce, as its lead.
import { parseMarkdown, type Block, type Inline } from '../assistant/markdown.ts';

/** `lead`: the headings and the opening lines above it, one per line. */
export type GuideStep = { lead: Inline[][]; text: Inline[] };

export function plain(nodes: Inline[]): string {
  return nodes.map((n) => ('children' in n ? plain(n.children) : n.type === 'cite' ? `[${n.n}]` : n.text)).join('');
}

export function cardSteps(body: string): GuideStep[] {
  const steps: GuideStep[] = [];
  walk(parseMarkdown(body), [], steps);
  return steps;
}

function walk(blocks: Block[], above: Inline[][], steps: GuideStep[]) {
  let lead = above;
  blocks.forEach((b, i) => {
    if (b.type === 'heading') lead = blocks[i - 1]?.type === 'heading' ? [...lead, b.children] : [...above, b.children];
    else if (b.type === 'list') {
      const before = blocks[i - 1];
      const opened = before?.type === 'paragraph' && opensList(before.children) ? [...lead, before.children] : lead;
      for (const item of b.items) {
        // "If they are awake:" and its sub-points: the point is their opening line.
        if (!item.nested.length || !opensList(item.children)) steps.push({ lead: opened, text: item.children });
        walk(item.nested, [...opened, item.children], steps);
      }
    } else if (b.type === 'paragraph' || b.type === 'quote') {
      if (b.type === 'paragraph' && blocks[i + 1]?.type === 'list' && opensList(b.children)) return;
      steps.push({ lead, text: b.children });
    } else if (b.type === 'code') steps.push({ lead, text: [{ type: 'text', text: b.text }] });
  });
}

/** Ends in a colon, in any of the app's scripts. */
function opensList(nodes: Inline[]): boolean {
  return /[:：]$/.test(plain(nodes).trim());
}
