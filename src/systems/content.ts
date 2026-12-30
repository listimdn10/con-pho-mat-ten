import linesJson from "../data/lines.json";
import questsJson from "../data/quests.json";
import wordsJson from "../data/words.json";
import type { Chapter, Lang, Learn, Line, Word } from "./types";

export const WORDS = new Map((wordsJson as unknown as Word[]).map((w) => [w.id, w]));
export const LINES = new Map((linesJson as Line[]).map((l) => [l.id, l]));
export const CHAPTERS = questsJson as Chapter[];
export const CODE: Record<Lang, string> = { vi: "vi-VN", pt: "pt-BR", zh: "zh-CN" };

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
