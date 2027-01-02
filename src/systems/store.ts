import type { Lang, Learn, PtKind } from "./types";

export const KEY = "conpho.save";
export const MAX_KHO = 10;
export const NEED = 3;
/** số ngọn đèn, cũng là số từ ôn trong đêm mưa */
export const RAIN = 12;

export interface Review { box: number; ok: number; wrong: number; next: string }
export interface LearnState {
  words: Record<string, Review>;
  kho: { items: { k: string; ok: number }[]; done: string[] };
}
export interface Save {
  version: 1;
  player: { name: string; outfit: string[]; coins: number; /** quần áo đã mua ở tiệm dì Hoa, theo mã từ */ closet: string[] };
  dogName: string | null;
  ui: Lang;
  learning: Learn | null;
  /** ask: chưa hỏi ý kiến về việc gửi giọng nói; on: đã đồng ý; off: người chơi tắt */
  mic: "ask" | "on" | "off";
  /** giọng đọc tự chọn (voiceURI); bỏ trống là để game chọn. Máy khác không có giọng này thì game tự chọn lại */
  voices: Partial<Record<Learn, string>>;
  ptKind: PtKind;
  story: { chapter: number; step: number; colored: string[] };
  learn: Record<Learn, LearnState>;
  room: { item: string; x: number; z: number; ry: number }[];
  /** 12 từ của đêm mưa (chương 7), chọn một lần rồi giữ nguyên */
  rain: string[];
}

const emptyLearn = (): LearnState => ({ words: {}, kho: { items: [], done: [] } });

export const fresh = (): Save => ({
  version: 1,
  player: { name: "", outfit: ["shirt_cream", "skirt_pink"], coins: 40, closet: [] },
  dogName: null,
  ui: "vi",
  learning: null,
  mic: "ask",
  voices: {},
  ptKind: "br",
  story: { chapter: 1, step: 0, colored: [] },
  learn: { pt: emptyLearn(), zh: emptyLearn() },
  room: [],
  rain: [],
});

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === "object" && x !== null && !Array.isArray(x);
const int = (x: unknown, min: number, max: number, or: number) =>
  typeof x === "number" && Number.isFinite(x) ? Math.max(min, Math.min(max, Math.floor(x))) : or;
const strings = (x: unknown) => (Array.isArray(x) ? [...new Set(x.filter((s): s is string => typeof s === "string"))] : []);

/** Đọc một bản lưu. Ném lỗi nếu sai cấu trúc; giá trị lạ thì đưa về khoảng hợp lệ. */
export function parse(text: string, knownWord: (id: string) => boolean): Save {
  const o: unknown = JSON.parse(text);
  if (!isObj(o) || o.version !== 1 || !isObj(o.story) || !isObj(o.learn) || !isObj(o.player)) throw new Error("bad-save");
  if (!isObj(o.learn.pt) || !isObj(o.learn.zh)) throw new Error("bad-save");
  const s = fresh();
  s.player = {
    name: typeof o.player.name === "string" ? o.player.name.slice(0, 20) : "",
    outfit: strings(o.player.outfit),
    coins: int(o.player.coins, 0, 1e6, 0),
    closet: strings(o.player.closet).filter(knownWord),
  };
  s.dogName = typeof o.dogName === "string" ? o.dogName.slice(0, 20) : null;
  s.ui = o.ui === "pt" || o.ui === "zh" ? o.ui : "vi";
  s.learning = o.learning === "pt" || o.learning === "zh" ? o.learning : null;
  s.mic = o.mic === true || o.mic === "on" ? "on" : o.mic === "off" ? "off" : "ask"; // bản đầu lưu true/false
  s.ptKind = o.ptKind === "pt" ? "pt" : "br";
  if (isObj(o.voices)) for (const l of ["pt", "zh"] as const) if (typeof o.voices[l] === "string") s.voices[l] = (o.voices[l] as string).slice(0, 200);
  s.story = { chapter: int(o.story.chapter, 1, 9, 1), step: int(o.story.step, 0, 99, 0), colored: strings(o.story.colored) };
  if (Array.isArray(o.room)) {
    s.room = o.room.filter(
      (r): r is Save["room"][number] =>
        isObj(r) && typeof r.item === "string" && [r.x, r.z, r.ry].every((n) => typeof n === "number"),
    );
  }
  s.rain = strings(o.rain).filter(knownWord).slice(0, RAIN);
  for (const l of ["pt", "zh"] as const) {
    const src = o.learn[l] as Record<string, unknown>;
    const out = s.learn[l];
    if (isObj(src.words)) {
      for (const [k, r] of Object.entries(src.words)) {
        if (!knownWord(k) || !isObj(r)) continue;
        const next = typeof r.next === "string" && /^\d{4}-\d\d-\d\d$/.test(r.next) ? r.next : today();
        out.words[k] = { box: int(r.box, 1, 3, 1), ok: int(r.ok, 0, 1e6, 0), wrong: int(r.wrong, 0, 1e6, 0), next };
      }
    }
    if (isObj(src.kho)) {
      const seen = new Set<string>();
      for (const it of Array.isArray(src.kho.items) ? src.kho.items : []) {
        if (!isObj(it) || typeof it.k !== "string" || !knownWord(it.k) || seen.has(it.k) || seen.size >= MAX_KHO) continue;
        seen.add(it.k);
        out.kho.items.push({ k: it.k, ok: int(it.ok, 0, NEED - 1, 0) });
      }
      out.kho.done = strings(src.kho.done).filter((k) => knownWord(k) && !seen.has(k));
    }
  }
  return s;
}

/** Ngày theo giờ trên máy, dạng YYYY-MM-DD. */
export function today(plus = 0, now = new Date()) {
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + plus);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

const WAIT = [1, 3, 7];

/** Ghi một lượt trả lời vào lịch ôn: đúng ngay lên một hộp; có sai (`misses`) thì về hộp 1 dù cuối cùng trả lời đúng. */
export function review(s: LearnState, id: string, good: boolean, now = new Date(), misses = good ? 0 : 1) {
  const w = s.words[id];
  const box = !w || misses ? 1 : Math.min(3, w.box + 1);
  s.words[id] = {
    box,
    ok: (w?.ok ?? 0) + (good ? 1 : 0),
    wrong: (w?.wrong ?? 0) + misses,
    next: today(WAIT[box - 1], now),
  };
}

/**
 * Từ ôn trong đêm mưa. Từ hay sai đứng đầu; còn lại là tối đa 3 từ của mấy chương đầu (`early`), rồi những từ học sau, khó dần.
 * Cùng mức thuộc thì lấy từ dài hơn (`size`). `met` là những từ đã gặp trong truyện, dùng cả khi vừa đổi tiếng.
 */
export function pickRain(s: LearnState, met: string[], early: Set<string> = new Set(), size: (id: string) => number = () => 0): string[] {
  const at = (id: string) => s.words[id] ?? { wrong: 0, box: 0, ok: 0, next: "" };
  const all = [...new Set([...Object.keys(s.words), ...met])].filter((id) => id !== "umbrella") // chiếc ô là từ mới, học sau 12 ngọn đèn
    .sort((a, b) => at(b).wrong - at(a).wrong || at(a).box - at(b).box || at(a).ok - at(b).ok || size(b) - size(a));
  const missed = all.filter((id) => at(id).wrong).slice(0, RAIN), rest = all.filter((id) => !at(id).wrong), left = RAIN - missed.length;
  const easy = rest.filter((id) => early.has(id)), late = rest.filter((id) => !early.has(id)).slice(0, left - Math.min(3, easy.length, left));
  return [...missed, ...easy.slice(0, left - late.length), ...late.sort((a, b) => size(a) - size(b))];
}

export function khoAdd(s: LearnState, k: string): "ok" | "full" | "dup" {
  if (s.kho.items.some((x) => x.k === k)) return "dup";
  if (s.kho.items.length >= MAX_KHO) return "full";
  s.kho.items.push({ k, ok: 0 });
  s.kho.done = s.kho.done.filter((x) => x !== k);
  return "ok";
}

export function khoRemove(s: LearnState, k: string) {
  s.kho.items = s.kho.items.filter((x) => x.k !== k);
}

/** Trả lời một câu trong kho. Đủ 3 chấm thì từ chuyển sang "đã thuộc". */
export function khoAnswer(s: LearnState, k: string, good: boolean) {
  const x = s.kho.items.find((i) => i.k === k);
  if (!x) return { ok: 0, learnt: false };
  x.ok = good ? x.ok + 1 : Math.max(0, x.ok - 1);
  const learnt = x.ok >= NEED;
  if (learnt) {
    khoRemove(s, k);
    if (!s.kho.done.includes(k)) s.kho.done.push(k);
    review(s, k, true);
  }
  return { ok: x.ok, learnt };
}

/** Bản lưu đang chơi. `kept` = false khi trình duyệt không cho lưu. */
export class Store {
  data: Save;
  kept = true;
  private frozen = false;

  constructor(private knownWord: (id: string) => boolean) {
    this.data = fresh();
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        try {
          this.data = parse(raw, knownWord);
        } catch {
          localStorage.setItem(KEY + ".hong", raw); // giữ lại bản hỏng, không xóa dữ liệu của người chơi
        }
      }
    } catch {
      this.kept = false;
    }
    document.addEventListener("visibilitychange", () => document.hidden && this.save());
  }

  get lang(): Learn { return this.data.learning ?? "pt"; }
  get now(): LearnState { return this.data.learn[this.lang]; }

  save() {
    if (this.frozen) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(this.data));
      this.kept = true;
    } catch {
      this.kept = false;
    }
  }

  /** Thay cả bản lưu rồi tải lại trang. */
  replace(next: Save) {
    this.data = next;
    this.save();
    this.frozen = true;
    location.reload();
  }

  check(text: string) { return parse(text, this.knownWord); }

  download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(this.data, null, 2)], { type: "application/json" }));
    a.download = "con-pho-tien-do.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  }
}
