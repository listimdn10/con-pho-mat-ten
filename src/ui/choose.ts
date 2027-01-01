import { SHIRTS, SIZES } from "../actors/cast";
import { ptMore } from "../systems/content";
import type { Learn } from "../systems/types";
import { $, button, el, header, say, t } from "./dom";
import { meaningLang } from "./panels";

interface Item { id: string; vi: string; pt: string; zh: string; py: string; hex?: string }

const name = (x: Item, l: Learn) => (l === "pt" ? ptMore(x.pt) : x[l]);

/** Một hàng nút chọn. Chữ hiện bằng tiếng đang học, bấm là nghe đọc. */
function group(l: Learn, label: string, items: readonly Item[], now: () => string, pick: (id: string) => void) {
  const g = el("div", "", "picks"), m = meaningLang(l);
  g.setAttribute("role", "group");
  g.setAttribute("aria-label", label);
  const mark = () => [...g.children].forEach((b, i) => b.setAttribute("aria-pressed", String(items[i].id === now())));
  for (const x of items) {
    const b = button("", () => { pick(x.id); mark(); void say(name(x, l), l); });
    if (x.hex) { const i = el("i"); i.style.background = x.hex; b.append(i); }
    const text = el("span", name(x, l), "", l);
    text.append(el("small", l === "zh" ? `${x.py} · ${x[m]}` : x[m]));
    b.append(text);
    g.append(b);
  }
  mark();
  return g;
}

function show(...parts: HTMLElement[]) {
  $("ask").replaceChildren(...parts, el("p", "", "vmsg"));
  $("ask").hidden = false;
  document.body.classList.add("asking");
}
function hide() {
  $("ask").hidden = true;
  document.body.classList.remove("asking");
}

/** Chọn cỡ và màu áo; lựa chọn nào cũng đi tiếp được. */
export function chooseShirt(l: Learn, preview: (color: string, size: string) => void): Promise<{ color: string; size: string }> {
  return new Promise((resolve) => {
    let color: string = SHIRTS[1].id, size: string = SIZES[0].id;
    const done = button(t("wear"), () => { hide(); resolve({ color, size }); }, "big");
    show(header(t("pickShirt")), el("p", t("size"), "mean"), group(l, t("size"), SIZES, () => size, (x) => { size = x; preview(color, size); }),
      el("p", t("color"), "mean"), group(l, t("color"), SHIRTS, () => color, (x) => { color = x; preview(color, size); }), done);
    preview(color, size);
  });
}

/** Chọn một món và xem thử ngay trên người. Món nào cũng được. */
export function chooseOne<T extends string>(l: Learn, title: string, yes: string, items: readonly (Item & { id: T })[], preview: (id: T) => void): Promise<T> {
  return new Promise((resolve) => {
    let now: T = items[0].id;
    show(header(title), group(l, title, items, () => now, (x) => { now = x as T; preview(now); }), button(yes, () => { hide(); resolve(now); }, "big"));
    preview(now);
  });
}
