import { $, button, el, header, t } from "./dom";

const MAX = 16;

/** Khung đặt tên cún: gõ tới đâu, tên hiện lên tấm thẻ tới đó. `cancel`: được bỏ qua khi chỉ đổi tên. */
export function nameCard(now: string, cancel: boolean, live: (name: string) => void): Promise<string | null> {
  return new Promise((resolve) => {
    const box = $("ask"), form = el("form"), tag = el("p", now || "?", "dogtag"), input = el("input"), go = el("button", t("nameYes"), "big wide");
    const end = (x: string | null) => { box.hidden = true; document.body.classList.remove("asking"); resolve(x); };
    tag.setAttribute("aria-hidden", "true");
    input.value = now;
    input.maxLength = MAX;
    input.placeholder = t("namePh2");
    input.autocomplete = "off";
    input.setAttribute("aria-label", t("namePh2"));
    input.enterKeyHint = "done";
    go.type = "submit";
    const clean = () => input.value.replace(/\s+/g, " ").trim();
    const ready = () => { const n = clean(); go.disabled = !n; tag.textContent = n || "?"; live(n); };
    input.oninput = ready;
    form.onsubmit = (e) => {
      e.preventDefault();
      const n = clean();
      if (!n) return;
      input.blur(); // cất bàn phím điện thoại
      end(n);
    };
    form.append(tag, input, el("p", t("nameHint"), "how"), go);
    if (cancel) form.append(button(t("cancel"), () => end(null)));
    box.replaceChildren(header(t("nameTitle")), form);
    box.hidden = false;
    document.body.classList.add("asking");
    ready();
    if (matchMedia("(hover: hover)").matches) input.focus({ preventScroll: true }); // điện thoại: đừng tự bật bàn phím che mất cún
  });
}
