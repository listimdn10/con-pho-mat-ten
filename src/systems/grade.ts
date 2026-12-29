import type { Learn } from "./types";

export const clean = (s: string) =>
  s.toLowerCase().normalize("NFC").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();

export function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    row = next;
  }
  return row[b.length];
}

function close(heard: string, want: string) {
  if (!heard || !want) return false;
  if (want.replace(/\s/g, "").length < 5) return heard === want;
  return 1 - distance(heard, want) / Math.max(heard.length, want.length) >= 0.8;
}

export interface Verdict { good: boolean; missingArticle: boolean }

/** Chấm những gì mic nghe được so với các câu đúng. Tiếng Trung so bằng pinyin không dấu. */
export function grade(heard: string[], wants: string[], l: Learn, toPinyin?: (s: string) => string): Verdict {
  const form = (s: string) => (l === "zh" && toPinyin ? clean(toPinyin(s)).replace(/\s/g, "") : clean(s));
  const hs = heard.map(form);
  if (wants.some((w) => hs.some((h) => close(h, form(w))))) return { good: true, missingArticle: false };
  if (l === "pt") {
    const bare = wants.map((w) => clean(w)).filter((w) => /^(o|a|os|as) /.test(w)).map((w) => w.replace(/^\S+ /, ""));
    if (bare.some((w) => hs.some((h) => close(h, w)))) return { good: true, missingArticle: true };
  }
  return { good: false, missingArticle: false };
}
