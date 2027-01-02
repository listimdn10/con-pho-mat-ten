import { pinyin } from "pinyin-pro";
import { describe, expect, it } from "vitest";
import map from "../src/data/map.json";
import { CHAPTERS, CODE, EARLY, LINES, WORDS, line, nearWords, setPtKind, word, wordText, wrongLines, wrongWords } from "../src/systems/content";
import { grade } from "../src/systems/grade";
import { MAX_KHO, RAIN, fresh, khoAdd, khoAnswer, parse, pickRain, review, today } from "../src/systems/store";

import { STOCK } from "../src/world/cabinet";
import { GOWNS, PANTS, WEAR, noDress, putOn, takeOff, worn } from "../src/actors/clothes";
import { rankVoices } from "../src/systems/voice";
import { goods } from "../src/world/goods";

const known = (id: string) => WORDS.has(id);
const ids = [...WORDS.keys()];
const py = (s: string) => pinyin(s, { toneType: "none", nonZh: "consecutive" });

describe("kho từ", () => {
  it("không nhận từ thứ 11, kể cả sau khi tải lại", () => {
    const s = fresh();
    ids.slice(0, MAX_KHO).forEach((k) => expect(khoAdd(s.learn.pt, k)).toBe("ok"));
    expect(khoAdd(s.learn.pt, ids[10])).toBe("full");
    const again = parse(JSON.stringify(s), known);
    expect(again.learn.pt.kho.items).toHaveLength(MAX_KHO);
    expect(khoAdd(again.learn.pt, ids[10])).toBe("full");
  });
  it("kho Bồ đầy vẫn lưu được vào kho Trung", () => {
    const s = fresh();
    ids.slice(0, MAX_KHO).forEach((k) => khoAdd(s.learn.pt, k));
    expect(khoAdd(s.learn.zh, ids[10])).toBe("ok");
  });
  it("đúng 3 lần thì thuộc, sai thì bớt một chấm nhưng không dưới 0", () => {
    const l = fresh().learn.pt;
    khoAdd(l, "dog");
    expect(khoAnswer(l, "dog", false).ok).toBe(0);
    khoAnswer(l, "dog", true);
    khoAnswer(l, "dog", true);
    expect(khoAnswer(l, "dog", false).ok).toBe(1);
    khoAnswer(l, "dog", true);
    expect(khoAnswer(l, "dog", true).learnt).toBe(true);
    expect(l.kho).toEqual({ items: [], done: ["dog"] });
    expect(l.words.dog.box).toBe(1);
  });
});

describe("lưu tiến độ", () => {
  it("giữ nguyên khi lưu rồi đọc lại", () => {
    const s = fresh();
    s.learning = "zh";
    s.player.name = "An";
    s.story = { chapter: 1, step: 4, colored: ["tree", "bench"] };
    khoAdd(s.learn.zh, "cat");
    khoAnswer(s.learn.zh, "cat", true);
    review(s.learn.pt, "tree", true);
    expect(parse(JSON.stringify(s), known)).toEqual(s);
  });
  it("đọc được bản lưu cũ có mic kiểu true/false", () => {
    for (const [old, now] of [[true, "on"], [false, "ask"], ["off", "off"]]) expect(parse(JSON.stringify({ ...fresh(), mic: old }), known).mic).toBe(now);
  });
  it("từ chối file lạ", () => {
    for (const bad of ["", "[]", "{}", '{"version":2}', '{"version":1,"player":{},"story":{},"learn":{"pt":{}}}']) expect(() => parse(bad, known)).toThrow();
  });
  it("bỏ giá trị vượt giới hạn trong file bị sửa tay", () => {
    const s = fresh() as any;
    s.player.coins = -5;
    s.learn.pt.kho.items = [...ids.slice(0, 12), ids[0], "khong-co"].map((k) => ({ k, ok: 99 }));
    const p = parse(JSON.stringify(s), known);
    expect(p.player.coins).toBe(0);
    expect(p.learn.pt.kho.items).toHaveLength(MAX_KHO);
    expect(p.learn.pt.kho.items.every((x) => x.ok === 2)).toBe(true);
  });
  it("ngày tính theo giờ trên máy và qua được cuối tháng", () => {
    expect(today(1, new Date(2026, 11, 31, 23, 59))).toBe("2027-01-01");
  });
  it("lịch ôn: 1, 3, 7 ngày; sai thì về hộp 1", () => {
    const l = fresh().learn.pt, d = new Date(2026, 0, 1);
    const seen = [true, true, true, true, false].map((g) => { review(l, "dog", g, d); return [l.words.dog.box, l.words.dog.next]; });
    expect(seen).toEqual([[1, "2026-01-02"], [2, "2026-01-04"], [3, "2026-01-08"], [3, "2026-01-08"], [1, "2026-01-02"]]);
  });
});

it("sai rồi mới đúng thì vẫn ở hộp 1", () => {
  const l = fresh().learn.pt;
  review(l, "tree", true);
  review(l, "tree", true, new Date(), 2);
  expect(l.words.tree).toMatchObject({ box: 1, ok: 2, wrong: 2 });
});

describe("đêm mưa", () => {
  it("ưu tiên từ hay sai, đủ 12 và không trùng", () => {
    const s = fresh(), l = s.learn.pt;
    ids.slice(0, 20).forEach((k) => review(l, k, true));
    review(l, ids[15], true, new Date(), 3);
    review(l, ids[7], true, new Date(), 1);
    const got = pickRain(l, ids.slice(5, 30));
    expect(got.slice(0, 2)).toEqual([ids[15], ids[7]]);
    expect(new Set(got).size).toBe(RAIN);
    s.rain = got;
    expect(parse(JSON.stringify(s), known).rain).toEqual(got);
  });
  it("vừa đổi tiếng, chưa học từ nào, thì lấy từ đã gặp trong truyện", () => {
    expect(pickRain(fresh().learn.zh, ids.slice(0, 20))).toEqual(ids.slice(0, RAIN));
  });
  it("không sai lần nào thì vẫn hỏi chủ yếu từ của chương 4 đến 6", () => {
    const l = fresh().learn.pt, story = CHAPTERS.filter((c) => c.chapter < 7).flatMap((c) => c.steps.flatMap((s) => (s.type === "name" ? [s.object === "shoe_left" ? "shoe" : s.object] : [])));
    story.forEach((k) => review(l, k, true));
    const got = pickRain(l, story, EARLY, (k) => wordText(word(k), "pt").length);
    expect(new Set(got).size).toBe(RAIN);
    expect(got.filter((k) => EARLY.has(k))).toHaveLength(3);
    review(l, "tree", false);
    expect(pickRain(l, [...story, "umbrella"], EARLY)[0]).toBe("tree");
    expect(pickRain(l, ["umbrella"])).not.toContain("umbrella");
  });
  it("đáp án sai trong đêm mưa khác chữ, khác nghĩa và cùng nhóm với từ đúng", () => {
    for (const l of ["pt", "zh"] as const) for (const k of ids) for (let i = 0; i < 20; i++) {
      const all = [word(k), ...nearWords(k, l, 3)];
      expect(all, k).toHaveLength(4);
      expect(new Set(all.map((w) => wordText(w, l))).size, k).toBe(4);
      expect(new Set(all.map((w) => w.vi)).size, k).toBe(4);
    }
    const home = ["lamp", "rug", "bed", "wardrobe", "photo", "dog_bed", "table", "chair", "window", "mirror"];
    for (let i = 0; i < 30; i++) for (const w of nearWords("blanket", "pt", 3)) expect(home).toContain(w.id);
  });
  it("bản lưu cũ chưa có 12 từ vẫn đọc được", () => {
    const { rain: _, ...old } = fresh();
    expect(parse(JSON.stringify(old), known).rain).toEqual([]);
  });
  it("mỗi ngọn đèn có đúng một bước", () => {
    const n = CHAPTERS.find((c) => c.chapter === 7)!.steps.flatMap((s) => (s.type === "lamp" ? [s.n] : []));
    expect(n).toEqual(map.rain.lamps.map((_, i) => i));
    expect(n).toHaveLength(RAIN);
  });
});

describe("chấm giọng nói", () => {
  it("tiếng Bồ: gần đúng thì nhận, thiếu mạo từ thì nhắc", () => {
    expect(grade(["A Árvore."], ["a árvore"], "pt")).toEqual({ good: true, missingArticle: false });
    expect(grade(["árvore"], ["a árvore"], "pt")).toEqual({ good: true, missingArticle: true });
    expect(grade(["o banco"], ["a árvore"], "pt").good).toBe(false);
    expect(grade(["este cachorro é da senhora"], ["Este cachorro é da senhora?"], "pt").good).toBe(true);
  });
  it("từ dưới 5 chữ cái phải đúng hẳn", () => {
    expect(grade(["pau"], ["pão"], "pt").good).toBe(false);
  });
  it("tiếng Trung: so theo pinyin nên chữ đồng âm vẫn đúng", () => {
    expect(grade(["数"], ["树"], "zh", py).good).toBe(true);
    expect(grade(["过来"], ["过来!"], "zh", py).good).toBe(true);
    expect(grade(["长椅"], ["树"], "zh", py).good).toBe(false);
  });
});

describe("nội dung", () => {
  it("mọi mã trong nhiệm vụ đều tồn tại", () => {
    const things = [...map.things.map((t) => t.id), "shoe_left", "soup", "pencil", "window", "lipstick", "earring", "bow", "lights", "lamp", "rug", "blanket", "dog_bed", "bed", "wardrobe", "photo", "umbrella", ...map.school.items.map((s) => s.id), ...map.market.stalls.map((s) => s.id)], npcs = [...map.npcs.map((n) => n.id), "teacher", "seller_home"];
    for (const c of CHAPTERS) for (const s of c.steps) {
      if (s.type === "say" || s.type === "talk") s.lines.forEach(line);
      if (s.type === "speak") line(s.line);
      if (s.type === "buy") {
        [s.line, ...s.reply, ...(s.bargain ? [s.bargain.line, ...s.bargain.reply] : [])].forEach(line);
        expect([...map.market.stalls.map((x) => x.id), "lamp", "rug", "blanket", "dog_bed"]).toContain(s.stall);
      }
      if (s.type === "talk") expect(npcs).toContain(s.npc);
      if (s.type === "name") { expect(things).toContain(s.object); word(s.object === "shoe_left" ? "shoe" : s.object); }
      if (s.type === "follow") expect(Object.keys(map.trails)).toContain(s.trail);
    }
  });
  it("mọi từ và câu có đủ ba thứ tiếng", () => {
    for (const w of WORDS.values()) for (const l of ["vi", "pt", "zh"] as const) expect(wordText(w, l), w.id).toBeTruthy();
    for (const x of LINES.values()) expect([x.vi, x.pt, x.zh, x.py].every(Boolean), x.id).toBe(true);
  });
  it("đáp án sai luôn có hai món và khác đáp án đúng", () => {
    for (let round = 0; round < 100; round++) for (const l of ["pt", "zh"] as const) {
      for (const k of ids) {
        const texts = [word(k), ...wrongWords(k, l)].map((w) => wordText(w, l));
        expect(new Set(texts).size, k).toBe(3);
      }
      for (const x of [...LINES.values()].filter((x) => x.mode === "speak")) {
        const texts = [x, ...wrongLines(x.id, l)].map((y) => y[l]);
        expect(new Set(texts).size, x.id).toBe(3);
      }
    }
  });
  it("món nào trên kệ hàng cũng có từ và có mô hình, không món nào bày hai lần", () => {
    for (const [shop, shelves] of Object.entries(STOCK)) {
      const all = shelves.flatMap((x) => x.ids);
      expect(new Set(all).size, shop).toBe(all.length);
      for (const id of all) { word(id); expect(goods(id).length, id).toBeGreaterThan(0); }
    }
  });
});

describe("quần áo mặc thử", () => {
  it("món nào thử được cũng có từ, có trên kệ dì Hoa và có mô hình", () => {
    const shelf = STOCK.shop_hoa.flatMap((s) => s.ids) as string[];
    for (const [id, w] of Object.entries(WEAR)) {
      expect(WORDS.has(id), id).toBe(true);
      expect(shelf, id).toContain(id);
      if (w.kind === "dress") expect(GOWNS[id], id).toBeDefined();
      if (w.kind === "bottom") expect(PANTS[id], id).toBeDefined();
    }
  });
  it("váy và quần thay nhau, giày và áo giữ nguyên", () => {
    let o = putOn(putOn(["shirt_blue_s", "lip_red"], "boots"), "jeans");
    expect([worn(o, "bottom"), worn(o, "feet")]).toEqual(["jeans", "boots"]);
    o = putOn(o, "dress");
    expect([worn(o, "dress"), worn(o, "bottom"), worn(o, "feet")]).toEqual(["dress", undefined, "boots"]);
    const all = ["scarf", "belt", "knapsack", "handbag"].reduce(putOn, o);
    expect((["dress", "feet", "neck", "waist", "back", "hand"] as const).map((k) => worn(all, k))).toEqual(["dress", "boots", "scarf", "belt", "knapsack", "handbag"]);
    expect([worn(putOn(all, "tie"), "neck"), worn(putOn(all, "wallet"), "hand")]).toEqual(["tie", "wallet"]);
    expect(noDress(o)).toEqual(["shirt_blue_s", "lip_red", "wear_boots"]);
    expect(takeOff(o, "boots")).toEqual(["shirt_blue_s", "lip_red", "wear_dress"]);
  });
  it("bản lưu cũ chưa có tủ quần áo vẫn đọc được", () => {
    const old = fresh() as unknown as { player: { closet?: string[] } };
    delete old.player.closet;
    expect(parse(JSON.stringify(old), (id) => WORDS.has(id)).player.closet).toEqual([]);
  });
});

describe("chọn giọng đọc", () => {
  const v = (name: string, lang: string, localService = true, voiceURI = name) => ({ name, lang, localService, voiceURI });
  const first = (vs: ReturnType<typeof v>[], l: "pt" | "zh", on = true) => rankVoices(vs, l, on)[0]?.name;
  it("iPhone: Luciana và Tingting trước giọng Eloquence", () => {
    const ios = [v("Eddy (Portuguese (Brazil))", "pt-BR"), v("Joana", "pt-PT"), v("Luciana", "pt-BR"), v("Flo (Chinese (China mainland))", "zh-CN"), v("Sinji", "zh-HK"), v("Tingting", "zh-CN")];
    expect([first(ios, "pt"), first(ios, "zh")]).toEqual(["Luciana", "Tingting"]);
    expect(rankVoices(ios, "pt").map((x) => x.name)).not.toContain("Joana");
  });
  it("Chrome: giọng Google khi có mạng, giọng trong máy khi mất mạng", () => {
    const pc = [v("Microsoft Maria", "pt-BR"), v("Google português do Brasil", "pt_BR", false)];
    expect([first(pc, "pt"), first(pc, "pt", false)]).toEqual(["Google português do Brasil", "Microsoft Maria"]);
  });
  it("bỏ biến thể eSpeak, và vẫn dùng giọng vùng khác nếu không còn gì", () => {
    expect(rankVoices([v("Portuguese (Brazil)+Annie", "pt-BR"), v("Portuguese (Brazil)", "pt-BR")], "pt").map((x) => x.name)).toEqual(["Portuguese (Brazil)"]);
    expect(first([v("Joana", "pt-PT")], "pt")).toBe("Joana");
    expect(first([v("Joana", "pt-PT")], "zh")).toBeUndefined();
  });
});

describe("tiếng Bồ của Bồ Đào Nha", () => {
  const snap = () => JSON.stringify([[...WORDS.values()], [...LINES.values()]]);
  it("đủ mọi từ, có cách đọc, đổi qua đổi lại không mất gì", () => {
    const before = snap();
    setPtKind("pt");
    try {
      expect([CODE.pt, wordText(word("fridge"), "pt"), line("c1_06").pt, line("c1_06").accept?.pt?.[0]]).toEqual(["pt-PT", "o frigorífico", "Anda cá!", "anda cá"]);
      for (const w of WORDS.values()) {
        expect(w.pt.article, w.id).toMatch(/^(o|a|os|as)$/);
        expect(w.pt.word && w.pt.read && w.example.pt.every(([a, r]) => a && r), w.id).toBeTruthy();
      }
      const all = [...[...WORDS.values()].map((w) => wordText(w, "pt") + w.example.pt.map((x) => x[0]).join(" ")), ...[...LINES.values()].map((x) => x.pt)].join("\n");
      expect(all).not.toMatch(/você|cachorr|geladeira|sorvete|xícara|xampu|cadê|luminária|gostos|\bOi\b|tênis/i);
      for (const x of LINES.values()) for (const k of ["{ten}", "{cun}"]) expect(x.pt.includes(k), x.id).toBe(x.zh.includes(k));
      for (let i = 0; i < 50; i++) for (const id of WORDS.keys()) expect(new Set([id, ...wrongWords(id, "pt").map((x) => x.id)].map((k) => wordText(word(k), "pt"))).size, id).toBe(3);
    } finally { setPtKind("br"); }
    expect(snap()).toBe(before);
  });
  it("ưu tiên giọng Bồ Đào Nha, không có thì dùng tạm giọng Brazil", () => {
    const v = (name: string, lang: string) => ({ name, lang, localService: true, voiceURI: name });
    expect(rankVoices([v("Luciana", "pt-BR"), v("Joana", "pt-PT")], "pt", true, "pt-PT")[0].name).toBe("Joana");
    expect(rankVoices([v("Luciana", "pt-BR")], "pt", true, "pt-PT")[0].name).toBe("Luciana");
    const linux = [v("Portuguese (Brazil)", "pt-BR"), v("Portuguese (Portugal)", "pt"), v("Portuguese (Portugal)+Annie", "pt")]; // Firefox trên Ubuntu
    expect(rankVoices(linux, "pt", true, "pt-PT").map((x) => x.name)).toEqual(["Portuguese (Portugal)"]);
    expect(rankVoices(linux, "pt", true, "pt-BR").map((x) => x.name)).toEqual(["Portuguese (Brazil)"]);
  });
});
