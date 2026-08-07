import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { articles } from "@/data/articles";

export const metadata: Metadata = {
  title: "المقالات — Mohamed Mubarak",
  description:
    "دليل شامل بالعربية لتعلّم HTML وCSS وJavaScript من الصفر، بأمثلة عملية وأسئلة مراجعة.",
};

export default function ArticlesPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 pb-24">
      <p className="text-accent text-xs font-semibold tracking-[0.4em] uppercase mb-4">
        Articles
      </p>
      <h1 className="font-display font-extrabold text-4xl md:text-5xl text-white leading-tight mb-4">
        المقالات
      </h1>
      <p className="text-text-secondary text-base max-w-xl mb-14" dir="rtl">
        دليل شامل بالعربية لتعلّم الويب من الصفر — كل مقال مكتفٍ بذاته، بشرح مبسّط وأمثلة عملية وأسئلة مراجعة.
      </p>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <Link
            key={article.slug}
            href={`/articles/${article.slug}`}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface-2 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:glow-sm"
          >
            <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-2xl">
              {article.emoji}
            </span>
            <h2 className="mb-2 font-display text-xl font-bold text-white" dir="rtl">
              {article.arabicTitle}
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-text-secondary" dir="rtl">
              {article.description}
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-light">
              اقرأ المقال
              <ArrowLeft
                size={15}
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
