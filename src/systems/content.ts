import linesJson from "../data/lines.json";
import europe from "../data/pt-pt.json";
import questsJson from "../data/quests.json";
import wordsJson from "../data/words.json";
import type { Chapter, Lang, Learn, Line, PtKind, Word } from "./types";

export const WORDS = new Map((wordsJson as unknown as Word[]).map((w) => [w.id, w]));
export const LINES = new Map((linesJson as Line[]).map((l) => [l.id, l]));
export const CHAPTERS = questsJson as Chapter[];
export const CODE: Record<Lang, string> = { vi: "vi-VN", pt: "pt-BR", zh: "zh-CN" };

/* ---------- tiếng Bồ: Brazil hay Bồ Đào Nha ---------- */

type Pairs = [string, string][];
const EU = europe as unknown as { words: Record<string, Word["pt"] & { example: Pairs }>; lines: Record<string, { pt: string; accept?: string[] }> };
const BR = {
  words: new Map([...WORDS].map(([id, w]) => [id, { pt: w.pt, example: w.example.pt }])),
  lines: new Map([...LINES].map(([id, x]) => [id, { pt: x.pt, accept: x.accept }])),
};
/** vài chữ nằm ngoài words.json và lines.json: màu son, bông tai */
const EU_MORE: Record<string, string> = { rosa: "cor-de-rosa", laranja: "cor de laranja", "o par menor": "o par mais pequeno" };
let kind: PtKind = "br";
export const ptKind = () => kind;
export const ptMore = (s: string) => (kind === "pt" ? EU_MORE[s] ?? s : s);

/** Đổi cả kho từ, câu thoại, giọng đọc và mic sang tiếng Bồ của nước đã chọn. Mã từ giữ nguyên nên tiến độ ôn không đổi. */
export function setPtKind(k: PtKind) {
  kind = k;
  CODE.pt = k === "pt" ? "pt-PT" : "pt-BR";
  for (const [id, w] of WORDS) {
    const { example, ...pt } = k === "pt" ? EU.words[id] : { ...BR.words.get(id)!.pt, example: BR.words.get(id)!.example };
    w.pt = pt;
    w.example.pt = example;
  }
  for (const [id, x] of LINES) {
    const br = BR.lines.get(id)!, eu = k === "pt" ? EU.lines[id] : undefined;
    x.pt = eu?.pt ?? br.pt;
    x.accept = eu?.accept ? { ...br.accept, pt: eu.accept } : br.accept;
  }
}

export const word = (id: string) => {
  const w = WORDS.get(id);
  if (!w) throw new Error(`Thiếu từ: ${id}`);
  return w;
};
export const line = (id: string) => {
  const l = LINES.get(id);
  if (!l) throw new Error(`Thiếu câu: ${id}`);
  return l;
};

export const wordText = (w: Word, l: Lang) => (l === "vi" ? w.vi : l === "pt" ? `${w.pt.article} ${w.pt.word}` : w.zh.word);
export const wordRead = (w: Word, l: Learn) => (l === "pt" ? w.pt.read : w.zh.py);
export const exampleText = (w: Word, l: Lang) =>
  l === "vi" ? w.example.vi : l === "pt" ? w.example.pt.map((t) => t[0]).join(" ") : w.example.zh.map((t) => t[0]).join("") + "。";

export function shuffle<T>(xs: T[], rand = Math.random): T[] {
  const a = [...xs];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Hai từ sai cho một câu hỏi, không trùng chữ hay trùng nghĩa với từ đúng. */
export function wrongWords(id: string, l: Learn, rand = Math.random): Word[] {
  const w = word(id);
  const pool = [...WORDS.values()].filter((x) => x.vi !== w.vi && wordText(x, l) !== wordText(w, l));
  // hai từ có thể viết giống nhau ("cặp sách" và "balo" đều là "a mochila"), nên lọc trùng theo chữ và theo nghĩa
  const mixed = shuffle(pool, rand), first = mixed[0];
  return [first, mixed.find((x) => x.vi !== first.vi && wordText(x, l) !== wordText(first, l))!];
}

/** Hai câu sai: lấy từ `wrong` nếu có, không thì từ các câu phải nói khác, ưu tiên cùng chương. */
export function wrongLines(id: string, l: Learn, rand = Math.random): Line[] {
  const me = line(id);
  if (me.wrong) return me.wrong.map(line);
  const chapter = id.split("_")[0];
  const pool = shuffle([...LINES.values()].filter((x) => x.mode === "speak" && x[l] !== me[l] && !x.vi.includes("{")), rand);
  const sorted = [...pool.filter((x) => x.id.startsWith(chapter + "_")), ...pool.filter((x) => !x.id.startsWith(chapter + "_"))];
  // một câu có thể xuất hiện ở nhiều chương ("Lại đây!"), nên lọc trùng theo chữ
  return sorted.filter((x, i) => sorted.findIndex((y) => y[l] === x[l]) === i).slice(0, 2);
}
