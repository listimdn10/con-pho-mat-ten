import type GrammarData from "../data/grammar.json";
import { ptKind } from "../systems/content";
import type { Learn, Line } from "../systems/types";
import { modal, closeModal } from "./dialogs";
import { el, getUiLang, header, ICON, iconButton, note, soundButton, t } from "./dom";

/** `w`: từng cụm từ [chữ, nghĩa, pinyin]; `n`: mã các điểm ngữ pháp; `s`: cách ghép câu. Bản `pt` chỉ có khi khác bản `br`. */
interface Explained { w: string[][]; n: string[]; s: string }
interface Note { t: string; x: string; e: string[][] }

let data: typeof GrammarData | null = null;

/** Lời giải thích viết bằng tiếng Việt, nên chỉ hiện nút khi giao diện là tiếng Việt. */
export function grammarButton(x: Line, l: Learn, fill: (s: string) => string) {
  return getUiLang() === "vi" ? iconButton(ICON.info, t("explain"), () => void open(x, l, fill)) : null;
}

async function open(x: Line, l: Learn, fill: (s: string) => string) {
  try {
    data ??= (await import("../data/grammar.json")).default; // tệp lớn, mở lần đầu mới tải
  } catch {
    return note(t("explainError"));
  }
  const g = (data.lines as unknown as Record<string, Partial<Record<"br" | "pt" | "zh", Explained>>>)[x.id];
  const e = l === "zh" ? g?.zh : (ptKind() === "pt" && g?.pt) || g?.br;
  if (!e) return;
  const text = fill(x[l]), line = el("div", "", "said"), words = el("dl");
  const said = el("div");
  said.append(el("p", text, "", l), ...(l === "zh" ? [el("small", fill(x.py))] : []), el("small", fill(x.vi), "", "vi"));
  line.append(said, soundButton(text, l));
  for (const [w, mean, py] of e.w) {
    const dt = el("dt", fill(w), "", l);
    if (py && py !== w) dt.append(el("small", fill(py)));
    words.append(dt, el("dd", mean, "", "vi"));
  }
  const box = el("div", "", "gram");
  box.append(header(t("explain"), closeModal), line, el("h2", t("eachWord")), words, el("h2", t("howBuilt")), el("p", e.s, "", "vi"));
  if (e.n.length) box.append(el("h2", t("points")));
  for (const id of e.n) {
    const n = (data.notes as unknown as Record<string, Note>)[id], part = el("section"), list = el("ul");
    for (const [a, b, py] of n.e) {
      const li = el("li");
      li.append(el("b", a, "", l), ...(py ? [el("small", py)] : []), el("span", b, "", "vi"));
      list.append(li);
    }
    part.append(el("h3", n.t), el("p", n.x, "", "vi"), list);
    box.append(part);
  }
  box.append(Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
  modal(box).scrollTop = 0;
}
