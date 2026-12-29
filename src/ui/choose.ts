import { SHIRTS, SIZES } from "../actors/cast";
import type { Learn } from "../systems/types";
import { $, button, el, header, say, t } from "./dom";
import { meaningLang } from "./panels";

/** Chọn cỡ và màu áo. Tên cỡ và màu hiện bằng tiếng đang học; lựa chọn nào cũng đi tiếp được. */
export function chooseShirt(l: Learn, preview: (color: string, size: string) => void): Promise<{ color: string; size: string }> {
  return new Promise((resolve) => {
    const box = $("ask"), m = meaningLang(l);
    let color: string = SHIRTS[1].id, size: string = SIZES[0].id;
    type Item = { id: string; vi: string; pt: string; zh: string; py: string; hex?: string };
    const group = (label: string, items: readonly Item[], now: () => string, pick: (id: string) => void) => {
      const g = el("div", "", "picks");
      g.setAttribute("role", "group");
      g.setAttribute("aria-label", label);
      const mark = () => [...g.children].forEach((b, i) => b.setAttribute("aria-pressed", String(items[i].id === now())));
      for (const x of items) {
        const b = button("", () => { pick(x.id); mark(); preview(color, size); void say(x[l], l); });
        if (x.hex) { const i = el("i"); i.style.background = x.hex; b.append(i); }
        const text = el("span", x[l], "", l);
        text.append(el("small", l === "zh" ? `${x.py} · ${x[m]}` : x[m]));
        b.append(text);
        g.append(b);
      }
      mark();
      return g;
    };
    const done = button(t("wear"), () => {
      box.hidden = true;
      document.body.classList.remove("asking");
      resolve({ color, size });
    }, "big");
    box.replaceChildren(header(t("pickShirt")), el("p", t("size"), "mean"), group(t("size"), SIZES, () => size, (x) => (size = x)),
      el("p", t("color"), "mean"), group(t("color"), SHIRTS, () => color, (x) => (color = x)), done, el("p", "", "vmsg"));
    box.hidden = false;
    document.body.classList.add("asking");
    preview(color, size);
  });
}
