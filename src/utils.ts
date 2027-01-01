export const normalizeSpace = (value: string): string => value.replace(/\s+/g, ' ').trim();

const DEPRECATED_MARKER = '[deprecated] ';

// The extractor prepends this marker to deprecated signatures; strip it so
// signature comparison ignores deprecation status.
export const stripDeprecatedMarker = (signature: string): string =>
  signature.startsWith(DEPRECATED_MARKER) ? signature.slice(DEPRECATED_MARKER.length) : signature;

const FENCE_OPEN = /^(?:[ \t>]|[-*+][ \t]|\d+[.)][ \t])*(`{3,}(?=[^`]*$)|~{3,})/;
const FENCE_CLOSE = /^[ \t>]*(`{3,}|~{3,})\s*$/;
const CODE_SPAN = /(?<![`\\])(`+)(?!`)(.*?[^`\n])\1(?!`)/g;

const trimParagraph = (lines: string[]): string[] => {
  // A leftover backtick means a span wraps lines or is unclosed, so pairing is
  // ambiguous and trimming could eat prose. Leave the whole paragraph alone.
  if (lines.some((line) => line.replace(CODE_SPAN, '').includes('`'))) return lines;
  return lines.map((line) =>
    line.replace(CODE_SPAN, (span, ticks: string, code: string) =>
      ticks.length > 1 || code.includes('`') || !code.trim() ? span : `\`${code.trim()}\``,
    ),
  );
};

// Trims padding inside single-line `code` spans; fenced blocks stay untouched.
// shortcut: indented (4-space) code blocks are treated as prose, use a Markdown parser if that matters.
export const trimInlineCode = (markdown: string): string => {
  const out: string[] = [];
  let paragraph: string[] = [];
  let fence = '';
  const flush = () => {
    out.push(...trimParagraph(paragraph));
    paragraph = [];
  };

  for (const line of markdown.split('\n')) {
    if (fence) {
      out.push(line);
      if (line.match(FENCE_CLOSE)?.[1].startsWith(fence)) fence = '';
      continue;
    }
    fence = line.match(FENCE_OPEN)?.[1] ?? '';
    if (fence || !line.trim()) {
      flush();
      out.push(line);
    } else {
      paragraph.push(line);
    }
  }
  flush();
  return out.join('\n');
};
