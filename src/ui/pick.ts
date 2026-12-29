import type { Learn } from "../systems/types";
import { $, button, el, header, say, soundButton, t } from "./dom";

export interface PickOptions {
  title: string;
  /** câu nghe để làm theo, bằng tiếng đang học */
  heard?: { text: string; read?: string; learn: Learn };
  items: { text: string; icon?: string; /** phiên âm */ read?: string; learn?: Learn }[];
  /** lời nhắc nếu chọn sai, null nếu chọn được */
  wrong?: (i: number) => string | null;
}

/** Chọn một trong vài việc. Trả về số thứ tự đã chọn. */
export function pickOne(o: PickOptions): Promise<number> {
  return new Promise((resolve) => {
    const box = $("ask"), list = el("div", "", "opts"), status = el("p", "", "result"), h = o.heard;
    status.setAttribute("role", "status");
    o.items.forEach((x, i) => {
      const b = button("", () => {
        const no = o.wrong?.(i);
        if (no) {
          b.disabled = true;
          b.classList.add("no");
          status.textContent = no;
          if (h) void say(h.text, h.learn, 0.7);
          return;
        }
        box.hidden = true;
        document.body.classList.remove("asking");
        resolve(i);
      });
      if (x.icon) b.append(Object.assign(el("span", x.icon, "food"), { ariaHidden: "true" }));
      b.append(x.learn ? el("span", x.text, "", x.learn) : x.text);
      if (x.read) b.append(el("small", x.read));
      list.append(b);
    });
    const row = el("div", "", "row");
    if (h) row.append(soundButton(h.text, h.learn, t("listen")), soundButton(h.text, h.learn, t("slow"), 0.7));
    box.replaceChildren(header(o.title), ...(h ? [el("p", h.text, "model", h.learn)] : []), ...(h?.read ? [el("small", h.read)] : []),
      ...(h ? [row] : []), list, status, Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
    box.hidden = false;
    document.body.classList.add("asking");
    if (h) void say(h.text, h.learn);
    list.querySelector("button")!.focus({ preventScroll: true });
  });
}
