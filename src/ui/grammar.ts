import type GrammarData from "../data/grammar.json";
import type UsageData from "../data/usage.json";
import { ptKind } from "../systems/content";
import type { Learn, Line } from "../systems/types";
import { modal, closeModal } from "./dialogs";
import { el, getUiLang, header, ICON, iconButton, note, soundButton, t } from "./dom";

/** `w`: từng cụm từ [chữ, nghĩa, pinyin]; `n`: mã các điểm ngữ pháp; `s`: cách ghép câu. Bản `pt` chỉ có khi khác bản `br`. */
interface Explained { w: string[][]; n: string[]; s: string }
interface Note { t: string; x: string; e: string[][] }
/** Cách dùng thật: sắc thái, sách dạy, ngoài đời, `v`: cách nói khác [câu, nghĩa, sắc thái, pinyin], `e`: ví dụ [câu, nghĩa, pinyin]. */
interface Usage { t: string; b: string; r: string; v: string[][]; e: string[][] }

let data: [typeof GrammarData, typeof UsageData] | null = null;

/** Lời giải thích viết bằng tiếng Việt, nên chỉ hiện nút khi giao diện là tiếng Việt. */
export function grammarButton(x: Line, l: Learn, fill: (s: string) => string) {
  return getUiLang() === "vi" ? iconButton(ICON.info, t("explain"), () => void open(x, l, fill)) : null;
}

async function open(x: Line, l: Learn, fill: (s: string) => string) {
  try {
    // tệp lớn, mở lần đầu mới tải
    data ??= await Promise.all([import("../data/grammar.json").then((m) => m.default), import("../data/usage.json").then((m) => m.default)]);
  } catch {
    return note(t("explainError"));
  }
  const [grammar, usage] = data, kind = l === "zh" ? "zh" : ptKind() === "pt" ? "pt" : "br";
  const g = (grammar.lines as unknown as Record<string, Partial<Record<"br" | "pt" | "zh", Explained>>>)[x.id];
  const e = g?.[kind] ?? g?.br, u = (usage as unknown as Record<string, Record<typeof kind, Usage>>)[x.id]?.[kind];
  if (!e || !u) return;
  const text = fill(x[l]), line = el("div", "", "said"), words = el("dl");
  const said = el("div");
  said.append(el("p", text, "", l), ...(l === "zh" ? [el("small", fill(x.py))] : []), el("small", fill(x.vi), "", "vi"));
  line.append(said, soundButton(text, l));
  for (const [w, mean, py] of e.w) {
    const dt = el("dt", fill(w), "", l);
    if (py && py !== w) dt.append(el("small", fill(py)));
    words.append(dt, el("dd", fill(mean), "", "vi"));
  }
  const box = el("div", "", "gram");
  const phrases = (rows: string[][]) => {
    const list = el("ul", "", "ways");
    for (const [a, mean, py, tone] of rows) {
      const li = el("li"), d = el("div"), s = fill(a);
      d.append(el("b", s, "", l), ...(py ? [el("small", fill(py))] : []), el("span", fill(mean), "", "vi"), ...(tone ? [el("em", fill(tone), "", "vi")] : []));
      li.append(d, soundButton(s, l));
      list.append(li);
    }
    return list;
  };
  const real = el("div", "", "real");
  for (const [k, v] of [["tone", u.t], ["inBooks", u.b], ["inLife", u.r]] as const) real.append(el("h2", t(k)), el("p", fill(v), "", "vi"));
  box.append(header(t("explain"), closeModal), line, real);
  const more = el("div", "", "more");
  /** Phần đóng sẵn, bấm mới sổ ra. Mở phần này thì phần kia gập lại. */
  const fold = (name: string, ...inside: Node[]) => {
    const d = el("details");
    d.append(el("summary", name), ...inside);
    d.addEventListener("toggle", () => {
      if (!d.open) return;
      for (const o of more.querySelectorAll("details")) if (o !== d) o.open = false;
      d.scrollIntoView({ block: "nearest" });
      if (d.offsetHeight > box.parentElement!.clientHeight - 80) d.scrollIntoView({ block: "start" });
    });
    more.append(d);
  };
  fold(t("otherWays"), phrases(u.v.map(([a, b, c, d]) => [a, b, d, c])), el("h2", t("inContext")), phrases(u.e));
  fold(t("eachWord"), words, el("h2", t("howBuilt")), el("p", fill(e.s), "", "vi"));
  const points: Node[] = [];
  for (const id of e.n) {
    const n = (grammar.notes as unknown as Record<string, Note>)[id], part = el("section"), list = el("ul");
    for (const [a, b, py] of n.e) {
      const li = el("li");
      li.append(el("b", a, "", l), ...(py ? [el("small", py)] : []), el("span", b, "", "vi"));
      list.append(li);
    }
    part.append(el("h3", n.t), el("p", fill(n.x), "", "vi"), list);
    points.push(part);
  }
  if (points.length) fold(t("points"), ...points);
  box.append(more);
  box.append(Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
  modal(box).scrollTop = 0;
}
