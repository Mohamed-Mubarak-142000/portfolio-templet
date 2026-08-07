import { cn } from "@/lib/utils";
import { slugForHeading } from "@/lib/toc";
import CodeBlock from "@/components/articles/CodeBlock";
import CodeGroup from "@/components/articles/CodeGroup";
import type { ArticleBlock } from "@/types/article";

function Html({
  html,
  className,
}: {
  html: string;
  className?: string;
}) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function ArticleBlocks({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="space-y-1">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return block.level === 2 ? (
              <h2
                key={i}
                id={slugForHeading(i)}
                className="mb-4 mt-14 scroll-mt-28 flex items-center gap-3 font-display text-2xl font-bold text-text-primary first:mt-0"
              >
                <span className="h-1.5 w-1.5 flex-none rounded-full bg-accent" />
                <Html html={block.html} />
              </h2>
            ) : (
              <h3
                key={i}
                className="mb-2 mt-7 text-lg font-semibold text-text-primary"
              >
                <Html html={block.html} />
              </h3>
            );

          case "p":
            return (
              <p
                key={i}
                className={cn(
                  "mb-4 leading-relaxed",
                  block.muted
                    ? "text-sm text-text-muted"
                    : "text-[15px] text-text-secondary",
                )}
              >
                <Html html={block.html} />
              </p>
            );

          case "code":
            return (
              <CodeBlock
                key={i}
                lang={block.lang}
                code={block.code}
                filename={block.filename}
              />
            );

          case "codegroup":
            return <CodeGroup key={i} files={block.files} />;

          case "note":
            return (
              <div
                key={i}
                className="my-5 rounded-xl border border-border bg-surface-2 p-4 text-sm"
                style={{ borderInlineStart: "2px solid #7C3AED" }}
              >
                <p className="mb-1.5 font-semibold text-accent-light">
                  {block.title}
                </p>
                {block.html && (
                  <p className="text-text-secondary">
                    <Html html={block.html} />
                  </p>
                )}
                {block.items && (
                  <ul className="ms-5 list-disc space-y-1.5 text-text-secondary">
                    {block.items.map((item, j) => (
                      <li key={j}>
                        <Html html={item} />
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );

          case "table":
            return (
              <div
                key={i}
                className="my-5 overflow-x-auto rounded-xl border border-border"
              >
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-surface-2">
                      {block.headers.map((h, j) => (
                        <th
                          key={j}
                          className="px-4 py-2.5 text-start font-semibold text-text-primary"
                        >
                          <Html html={h} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr
                        key={j}
                        className="border-t border-border even:bg-surface-2/40"
                      >
                        {row.map((cell, k) => (
                          <td key={k} className="px-4 py-2.5 text-text-secondary">
                            <Html html={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case "chips":
            return (
              <div key={i} className="my-4">
                {block.groupTitle && (
                  <h4 className="mb-2 text-xs font-semibold text-text-muted">
                    {block.groupTitle}
                  </h4>
                )}
                <div className="flex flex-wrap gap-2" dir="ltr">
                  {block.items.map((chip, j) => (
                    <span
                      key={j}
                      className="rounded-md border border-border bg-surface-3 px-2.5 py-1 font-mono text-xs text-accent-light"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            );

          case "diagram":
            return (
              <pre
                key={i}
                dir="ltr"
                className="my-5 overflow-x-auto rounded-xl border border-border bg-surface-3 p-4 font-mono text-xs leading-relaxed text-text-secondary"
              >
                {block.text}
              </pre>
            );

          case "qa":
            return (
              <div key={i} className="my-5 space-y-3">
                {block.items.map((item, j) => (
                  <div
                    key={j}
                    className="rounded-xl border border-border bg-surface-2 p-4"
                  >
                    <p className="mb-1.5 font-semibold text-text-primary">
                      <Html html={item.q} />
                    </p>
                    <p className="text-sm text-text-secondary">
                      <Html html={item.a} />
                    </p>
                  </div>
                ))}
              </div>
            );

          case "mcq":
            return (
              <div key={i} className="my-5 space-y-3">
                {block.items.map((item, j) => (
                  <div
                    key={j}
                    className="rounded-xl border border-border bg-surface-2 p-4"
                  >
                    <p className="mb-2 font-semibold text-text-primary">
                      <Html html={item.q} />
                    </p>
                    <ul className="mb-2 space-y-1 text-sm text-text-secondary">
                      {item.options.map((opt, k) => (
                        <li key={k}>
                          <Html html={opt} />
                        </li>
                      ))}
                    </ul>
                    <p className="text-sm font-semibold text-accent-light">
                      الإجابة: <Html html={item.answer} />
                    </p>
                  </div>
                ))}
              </div>
            );

          case "tf":
            return (
              <div key={i} className="my-5 space-y-2.5">
                {block.items.map((item, j) => (
                  <div
                    key={j}
                    className="flex items-start gap-3 rounded-xl border border-border bg-surface-2 p-3.5"
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex-none rounded-full px-2.5 py-0.5 text-xs font-bold",
                        item.answer
                          ? "bg-accent/15 text-accent-light"
                          : "bg-rose-500/15 text-rose-400",
                      )}
                    >
                      {item.answer ? "صح" : "خطأ"}
                    </span>
                    <p className="text-sm text-text-secondary">
                      <Html html={item.statement} />
                    </p>
                  </div>
                ))}
              </div>
            );

          case "exercises":
            return (
              <ol key={i} className="my-5 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full border border-border bg-surface-2 text-xs font-bold text-accent-light">
                      {j + 1}
                    </span>
                    <p className="pt-0.5 text-sm text-text-secondary">
                      <Html html={item} />
                    </p>
                  </li>
                ))}
              </ol>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
