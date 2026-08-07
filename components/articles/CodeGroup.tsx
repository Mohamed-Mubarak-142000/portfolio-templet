"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { highlight } from "@/lib/highlight";
import { buildPreviewDoc, isHeadOnlyFragment } from "@/lib/preview";
import type { CodeLang } from "@/types/article";

interface FileEntry {
  lang: CodeLang;
  code: string;
  filename?: string;
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-[5px] px-2.5 py-1 text-[11px] font-semibold transition-colors",
        active
          ? "bg-accent text-white"
          : "text-text-muted hover:text-text-secondary",
      )}
    >
      {children}
    </button>
  );
}

export default function CodeGroup({ files }: { files: FileEntry[] }) {
  const htmlFile = files.find((f) => f.lang === "html");
  const canPreview = !!htmlFile && !isHeadOnlyFragment(htmlFile.code);

  const [tab, setTab] = useState<number | "output">(0);
  const active = tab === "output" ? null : files[tab];

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-border bg-surface-3">
      <div
        dir="ltr"
        className="flex items-center justify-between gap-3 border-b border-border px-3 py-2"
      >
        <div className="flex flex-wrap gap-1 rounded-md bg-surface-4 p-0.5">
          {files.map((file, i) => (
            <TabButton key={i} active={tab === i} onClick={() => setTab(i)}>
              {(file.filename ?? file.lang).toUpperCase()}
            </TabButton>
          ))}
          {canPreview && (
            <TabButton
              active={tab === "output"}
              onClick={() => setTab("output")}
            >
              Output
            </TabButton>
          )}
        </div>
      </div>

      {active ? (
        <pre dir="ltr" className="overflow-x-auto px-4 py-3">
          <code
            className="font-mono text-[13px] leading-relaxed text-text-primary"
            dangerouslySetInnerHTML={{
              __html: highlight(active.code, active.lang),
            }}
          />
        </pre>
      ) : (
        <iframe
          title="Live output"
          srcDoc={buildPreviewDoc(files)}
          sandbox="allow-scripts"
          className="h-72 w-full bg-white"
        />
      )}
    </div>
  );
}
