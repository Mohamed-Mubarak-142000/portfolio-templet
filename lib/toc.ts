import type { ArticleBlock } from "@/types/article";

export function slugForHeading(index: number): string {
  return `section-${index}`;
}

function stripTags(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

export interface TocItem {
  id: string;
  label: string;
}

export function getToc(blocks: ArticleBlock[]): TocItem[] {
  return blocks
    .map((block, index) => ({ block, index }))
    .filter(({ block }) => block.type === "heading" && block.level === 2)
    .map(({ block, index }) => ({
      id: slugForHeading(index),
      label: stripTags((block as { html: string }).html),
    }));
}
