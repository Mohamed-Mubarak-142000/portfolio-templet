import type { CodeLang } from "@/types/article";

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Minimal regex-based highlighter for html/css/js snippets that are all
 * authored in this codebase (never user input) — safe to render with
 * dangerouslySetInnerHTML since the only markup it ever introduces is the
 * <span class="tok-*"> wrappers below.
 */
export function highlight(src: string, lang: CodeLang): string {
  let s = escapeHtml(src);

  if (lang === "html") {
    s = s.replace(
      /(&lt;!--[\s\S]*?--&gt;)/g,
      '<span class="tok-comment">$1</span>',
    );
    s = s.replace(
      /(&lt;\/?)([a-zA-Z][a-zA-Z0-9]*)((?:\s+[a-zA-Z-]+(?:=(?:"[^"]*"|'[^']*'))?)*)(\s*\/?&gt;)/g,
      (_m, open, tag, attrs, close) => {
        const a = attrs.replace(
          /([a-zA-Z-]+)(=)("[^"]*"|'[^']*')/g,
          '<span class="tok-attr">$1</span><span class="tok-punc">$2</span><span class="tok-str">$3</span>',
        );
        return (
          `<span class="tok-punc">${open}</span>` +
          `<span class="tok-tag">${tag}</span>${a}` +
          `<span class="tok-punc">${close}</span>`
        );
      },
    );
  } else if (lang === "css") {
    s = s.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tok-comment">$1</span>');
    s = s.replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
      '<span class="tok-str">$1</span>',
    );
    s = s.replace(
      /(^[ \t]*)([a-zA-Z-]+)(\s*:\s*)(?!.*\{)/gm,
      '$1<span class="tok-prop">$2</span>$3',
    );
  } else if (lang === "js") {
    s = s.replace(/(\/\/.*)/g, '<span class="tok-comment">$1</span>');
    s = s.replace(
      /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')/g,
      '<span class="tok-str">$1</span>',
    );
    s = s.replace(
      /\b(const|let|var|function|return|if|else|for|while|switch|case|break|default|true|false|null|undefined|new|typeof|this)\b/g,
      '<span class="tok-kw">$1</span>',
    );
  }

  return s;
}
