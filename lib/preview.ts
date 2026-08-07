import type { CodeLang } from "@/types/article";

interface PreviewFile {
  lang: CodeLang;
  code: string;
}

const BASE_STYLE = `*{box-sizing:border-box;}body{margin:0;min-height:100vh;padding:28px;color:#1a1a2e;background:#ffffff;font-family:'Segoe UI',Tahoma,Arial,sans-serif;line-height:1.65;font-size:15px;}a{color:#7C3AED;}table{border-collapse:collapse;}td,th{border:1px solid #ddd;padding:6px 10px;}img{max-width:100%;}`;

export function isHeadOnlyFragment(code: string): boolean {
  return /^\s*<head[\s>]/i.test(code) && !/<body[\s>]/i.test(code);
}

/**
 * Builds a single self-contained HTML document out of an html/css/js trio so
 * they can be rendered together in a sandboxed preview iframe — exactly the
 * way the browser would resolve a real <link rel="stylesheet"> / <script src>.
 */
export function buildPreviewDoc(files: PreviewFile[]): string {
  const htmlFile = files.find((f) => f.lang === "html");
  if (!htmlFile) return "";

  const cssFile = files.find((f) => f.lang === "css");
  const jsFile = files.find((f) => f.lang === "js");

  let doc = htmlFile.code;
  const isFullDoc =
    /<html[\s>]/i.test(doc) ||
    /^\s*<!doctype/i.test(doc) ||
    (/<head[\s>]/i.test(doc) && /<body[\s>]/i.test(doc));
  const isArabic = /[؀-ۿ]/.test(
    doc + (cssFile?.code ?? "") + (jsFile?.code ?? ""),
  );

  if (!isFullDoc) {
    doc = `<!doctype html>
<html lang="${isArabic ? "ar" : "en"}" dir="${isArabic ? "rtl" : "ltr"}">
<head><meta charset="UTF-8"><style>${BASE_STYLE}</style></head>
<body>
${doc}
</body>
</html>`;
  }

  if (cssFile) {
    const styleTag = `<style>\n${cssFile.code}\n</style>`;
    if (/<\/head>/i.test(doc)) {
      doc = doc.replace(/<\/head>/i, `${styleTag}\n</head>`);
    } else if (/<head[^>]*>/i.test(doc)) {
      doc = doc.replace(/(<head[^>]*>)/i, `$1\n${styleTag}`);
    } else if (/<html[^>]*>/i.test(doc)) {
      doc = doc.replace(/(<html[^>]*>)/i, `$1\n<head>${styleTag}</head>`);
    } else {
      doc = `${styleTag}\n${doc}`;
    }
  }

  if (jsFile) {
    const scriptTag = `<script>\n${jsFile.code}\n</script>`;
    doc = /<\/body>/i.test(doc)
      ? doc.replace(/<\/body>/i, `${scriptTag}\n</body>`)
      : doc + scriptTag;
  }

  return doc;
}
