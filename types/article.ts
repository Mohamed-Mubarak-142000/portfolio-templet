export type CodeLang = "html" | "css" | "js";

export type ArticleBlock =
  | { type: "heading"; level: 2 | 3; html: string }
  | { type: "p"; html: string; muted?: boolean }
  | { type: "code"; lang: CodeLang; code: string; filename?: string }
  | {
      type: "codegroup";
      files: { lang: CodeLang; code: string; filename?: string }[];
    }
  | { type: "note"; title: string; html?: string; items?: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "chips"; groupTitle?: string; items: string[] }
  | { type: "diagram"; text: string }
  | { type: "qa"; items: { q: string; a: string }[] }
  | {
      type: "mcq";
      items: { q: string; options: string[]; answer: string }[];
    }
  | { type: "tf"; items: { statement: string; answer: boolean }[] }
  | { type: "exercises"; items: string[] };

export interface Article {
  slug: string;
  title: string;
  arabicTitle: string;
  description: string;
  emoji: string;
  accent: "purple" | "blue" | "amber";
  blocks: ArticleBlock[];
}
