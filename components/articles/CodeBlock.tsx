"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";
import { buildPreviewDoc, isHeadOnlyFragment } from "@/lib/preview";
import type { CodeLang } from "@/types/article";

export default function CodeBlock({
  lang,
  code,
  filename,
}: {
  lang: CodeLang;
  code: string;
  filename?: string;
}) {
  const [tab, setTab] = useState<"code" | "output">("code");
  const canPreview = lang === "html" && !isHeadOnlyFragment(code);

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-border bg-surface-3">
      <div
        dir="ltr"
        className="flex items-center justify-between gap-3 border-b border-border px-3 py-2"
      >
        <div className="flex items-center gap-2 min-w-0">
          {filename && (
            <span className="truncate font-mono text-xs text-text-muted">
              {filename}
            </span>
          )}
          {canPreview && (
            <div className="flex flex-none gap-0.5 rounded-md bg-surface-4 p-0.5">
              <button
                type="button"
                onClick={() => setTab("code")}
                className={cn(
                  "rounded-[5px] px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  tab === "code"
                    ? "bg-accent text-white"
                    : "text-text-muted hover:text-text-secondary",
                )}
              >
                Code
              </button>
              <button
                type="button"
                onClick={() => setTab("output")}
                className={cn(
                  "rounded-[5px] px-2.5 py-1 text-[11px] font-semibold transition-colors",
                  tab === "output"
                    ? "bg-accent text-white"
                    : "text-text-muted hover:text-text-secondary",
                )}
              >
                Output
              </button>
            </div>
          )}
        </div>
        <span className="flex-none rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-accent-light">
          {lang.toUpperCase()}
        </span>
      </div>

      {tab === "code" ? (
        <pre dir="ltr" className="overflow-x-auto px-4 py-3">
          <code
            className="font-mono text-[13px] leading-relaxed text-text-primary"
            dangerouslySetInnerHTML={{ __html: highlight(code, lang) }}
          />
        </pre>
      ) : (
        <iframe
          title={filename ?? "Live output"}
          srcDoc={buildPreviewDoc([{ lang, code }])}
          sandbox="allow-scripts"
          className="h-64 w-full bg-white"
        />
      )}
    </div>
  );
}
