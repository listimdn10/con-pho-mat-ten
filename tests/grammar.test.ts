import { describe, expect, it } from "vitest";
import grammar from "../src/data/grammar.json";
import lines from "../src/data/lines.json";
import europe from "../src/data/pt-pt.json";

type Part = { w: string[][]; n: string[]; s: string };
const G = grammar.lines as unknown as Record<string, Partial<Record<"br" | "pt" | "zh", Part>>>;
const EU = europe.lines as Record<string, { pt: string }>;
const flat = (s: string) => s.replace(/[\s,.!?;:,。!?…、'’-]/g, "").toLowerCase();
const words = (p: Part | undefined, i: number) => flat((p?.w ?? []).map((x) => x[i]).join(""));

describe("giải thích câu thoại", () => {
  it("tách đủ từng từ của mọi câu, ở cả ba bản", () => {
    for (const x of lines) {
      const g = G[x.id];
      expect(words(g?.br, 0), `${x.id} Brazil`).toBe(flat(x.pt));
      expect(words(g?.pt ?? g?.br, 0), `${x.id} Bồ Đào Nha`).toBe(flat(EU[x.id]?.pt ?? x.pt));
      expect(words(g?.zh, 0), `${x.id} Trung`).toBe(flat(x.zh));
      expect(words(g?.zh, 2), `${x.id} pinyin`).toBe(flat(x.py));
    }
  });
  it("mọi điểm ngữ pháp được nhắc tới đều có", () => {
    for (const g of Object.values(G)) for (const p of Object.values(g)) {
      expect(p.s).toBeTruthy();
      for (const n of p.n) expect(grammar.notes).toHaveProperty(n);
    }
  });
});
