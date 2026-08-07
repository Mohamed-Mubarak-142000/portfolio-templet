import type { Article } from "@/types/article";
import html from "./html";
import css from "./css";
import javascript from "./javascript";

export const articles: Article[] = [html, css, javascript];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
