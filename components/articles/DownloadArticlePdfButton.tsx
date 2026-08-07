"use client";

import { useState } from "react";
import { Download, Loader2 } from "lucide-react";

export default function DownloadArticlePdfButton({
  targetId,
  fileName,
}: {
  targetId: string;
  fileName: string;
}) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    if (loading) return;
    const el = document.getElementById(targetId);
    if (!el) return;

    setLoading(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      await html2pdf()
        .set({
          margin: 10,
          filename: fileName,
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: {
            scale: 2,
            backgroundColor: "#0a0a0f",
            useCORS: true,
            onclone: (doc: Document) => {
              doc
                .querySelectorAll("[data-pdf-exclude]")
                .forEach((node) => node.remove());
            },
          },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["avoid-all", "css", "legacy"] },
        })
        .from(el)
        .save();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      disabled={loading}
      className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-accent/50 px-7 py-3.5 text-sm font-semibold tracking-wide text-accent transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? (
        <Loader2 size={15} className="animate-spin" />
      ) : (
        <Download size={15} />
      )}
      {loading ? "جاري التحميل..." : "تحميل PDF"}
    </button>
  );
}
