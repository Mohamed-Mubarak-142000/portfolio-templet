import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { articles, getArticle } from "@/data/articles";
import ArticleBlocks from "@/components/articles/ArticleBlocks";
import ArticleToc from "@/components/articles/ArticleToc";
import DownloadArticlePdfButton from "@/components/articles/DownloadArticlePdfButton";
import { getToc } from "@/lib/toc";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: `${article.arabicTitle} — Mohamed Mubarak`,
    description: article.description,
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  const otherArticles = articles.filter((a) => a.slug !== article.slug);
  const toc = getToc(article.blocks);

  return (
    <div className="mx-auto max-w-6xl px-6 pb-24">
      <Link
        href="/articles"
        className="mb-8 inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-accent-light"
      >
        <ArrowLeft size={15} />
        كل المقالات
      </Link>

      <div className="flex gap-12">
        {/* Sidebar TOC — desktop only */}
        <aside className="hidden w-56 flex-none lg:block">
          <div className="sticky top-32">
            <ArticleToc items={toc} />
          </div>
        </aside>

        {/* Content */}
        <div className="min-w-0 flex-1" dir="rtl">
          <div id="article-pdf-content">
            <span className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-3xl">
              {article.emoji}
            </span>
            <h1 className="mb-3 font-display text-3xl font-extrabold text-white md:text-4xl">
              {article.arabicTitle}
            </h1>
            <p className="mb-8 max-w-xl text-base leading-relaxed text-text-secondary">
              {article.description}
            </p>

            <div data-pdf-exclude>
              <DownloadArticlePdfButton
                targetId="article-pdf-content"
                fileName={`${article.title}.pdf`}
              />
            </div>

            {/* Mobile TOC fallback */}
            {toc.length > 0 && (
              <details
                data-pdf-exclude
                className="mb-10 rounded-xl border border-border bg-surface-2 p-4 lg:hidden"
              >
                <summary className="cursor-pointer text-sm font-semibold text-text-primary">
                  محتويات المقال
                </summary>
                <ul className="mt-3 space-y-2 border-t border-border pt-3">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="text-[13px] text-text-secondary hover:text-accent-light"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <ArticleBlocks blocks={article.blocks} />
          </div>

          <div className="mt-16 border-t border-border pt-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-text-muted">
              مقالات أخرى
            </p>
            <div className="flex flex-wrap gap-3">
              {otherArticles.map((a) => (
                <Link
                  key={a.slug}
                  href={`/articles/${a.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm text-text-secondary transition-colors hover:border-accent/40 hover:text-accent-light"
                >
                  <span>{a.emoji}</span>
                  {a.arabicTitle}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
