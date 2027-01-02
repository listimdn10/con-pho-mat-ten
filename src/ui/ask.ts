import { CODE, shuffle } from "../systems/content";
import type { Lang, Learn } from "../systems/types";
import type { Verdict } from "../systems/grade";
import type { Store } from "../systems/store";
import { canListen, chime } from "../systems/voice";
import { $, ICON, button, el, header, iconButton, note, say, soundButton, t } from "./dom";
import { micButton, micReady } from "./mic";

export interface Choice { text: string; read?: string; meaning: string; right: boolean }
export interface AskOptions {
  learn: Learn;
  meaning: { text: string; lang: Lang };
  /** câu đúng, để nghe mẫu */
  model: { text: string; read?: string };
  choices: Choice[];
  /** mọi cách nói được chấp nhận khi dùng mic */
  wants: string[];
  question: string;
  /** lời dặn thay cho "Nói đúng là có màu lại" */
  how?: string;
  silly: (chosen: Choice) => string;
  /** bỏ qua bước nghe và nhớ nếu đã biết */
  known: boolean;
  store: Store;
  canClose: boolean;
  /** nút giải thích ngữ pháp, nằm cạnh nút nghe ở bước nghe và nhớ */
  explain?: HTMLElement | null;
  /** không đọc mẫu, không cho nghe trước: phải tự nhớ */
  bare?: boolean;
  /** đi cùng `bare`: sai chừng này lần thì đọc mẫu cho nghe */
  help?: number;
  /** chỉ nghe tiếng rồi chọn nghĩa; không đọc được hoặc sai đủ `help` lần thì hiện chữ */
  hear?: boolean;
  /** chạy ngay lúc trả lời đúng, trước khi bấm Tiếp */
  onRight?: () => void;
}

/** Nghe mẫu rồi chọn 1 trong 3 đáp án. Trả về số lần sai, hoặc null nếu người chơi đóng lại. */
export function ask(o: AskOptions): Promise<number | null> {
  return new Promise((resolve) => {
    const box = $("ask"), l = o.learn;
    let wrong = 0;
    const finish = (r: number | null) => { box.hidden = true; document.body.classList.remove("asking"); escape = null; resolve(r); };
    escape = o.canClose ? () => finish(null) : null;
    const head = () => header(o.question, o.canClose ? () => finish(null) : undefined);
    const msg = () => Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" });

    const heardRight = (v: Verdict) => success(v.missingArticle ? t("article", { w: o.model.text }) : t("right"));

    const learnFirst = () => {
      const status = el("p", "", "result");
      status.setAttribute("role", "status");
      const p = el("p", o.model.text, "model", l), row = el("div", "", "row");
      row.append(soundButton(o.model.text, l, t("listen")), soundButton(o.model.text, l, t("slow"), 0.7), ...(o.explain ? [o.explain] : []));
      // nói ngay từ đây cũng được; đang tập nên nói sai không tính
      const speaking = micReady(o.store), go = button(t(speaking ? "pickInstead" : "readyName"), choose, speaking ? "pick" : "pick big");
      const mic = speaking ? micButton({ store: o.store, learn: l, wants: o.wants, status, good: heardRight, bad: () => void say(o.model.text, l, 0.7) }) : null;
      mic?.classList.add("big");
      if (mic) status.textContent = o.how ?? t("speakHow");
      else if (!canListen) status.textContent = t("micNone");
      box.replaceChildren(header(t(speaking ? "hearSay" : "hearFirst"), o.canClose ? () => finish(null) : undefined), p,
        ...(o.model.read ? [el("small", o.model.read)] : []), el("p", o.meaning.text, "mean", o.meaning.lang), row, status, ...(mic ? [mic] : []), go, msg());
      void say(o.model.text, l);
      (mic ?? go).focus({ preventScroll: true });
    };

    const success = (text: string) => {
      chime();
      o.onRight?.();
      const next = button(t("next"), () => finish(wrong), "big");
      const m = el("p", text, "result");
      m.setAttribute("role", "status");
      box.replaceChildren(header(o.question, o.canClose ? () => finish(wrong) : undefined), el("p", o.model.text, "model", l), ...(o.model.read ? [el("small", o.model.read)] : []), m, next, msg());
      escape = null;
      void say(o.model.text, l);
      next.focus({ preventScroll: true });
    };

    const choose = () => {
      const opts = el("div", "", "opts"), status = el("p", "", "result"), row = el("div", "", "row");
      status.setAttribute("role", "status");
      const shown = el("p", "", "model"); // chữ của câu đúng, chỉ dùng khi nghe rồi chọn nghĩa
      shown.hidden = true;
      const reveal = () => { shown.lang = CODE[l]; shown.textContent = o.model.text; if (o.model.read) shown.append(el("small", o.model.read)); shown.hidden = false; };
      const hear = async (rate?: number) => { const r = await say(o.model.text, l, rate); if (r !== "ok" && shown.hidden) reveal(); };
      const missed = () => {
        wrong++;
        const help = wrong === o.help;
        if (o.hear) { if (help) reveal(); void hear(0.7); return; }
        if (help) row.prepend(soundButton(o.model.text, l, t("listen")));
        if (!o.bare || (o.help && wrong >= o.help)) void say(o.model.text, l, 0.7); // nghe lại câu đúng, chậm hơn
      };
      for (const c of shuffle(o.choices)) {
        const b = button(o.hear ? c.meaning : c.text, () => {
          if (c.right) return success(t("right"));
          b.disabled = true;
          b.classList.add("no");
          status.textContent = o.silly(c);
          missed();
        });
        b.lang = CODE[o.hear ? o.meaning.lang : l];
        if (c.read && !o.hear) b.append(el("small", c.read));
        opts.append(b);
      }
      if (o.hear) row.append(iconButton(ICON.sound, t("listen"), () => void hear(), t("listen")), iconButton(ICON.sound, t("slow"), () => void hear(0.7), t("slow")));
      else if (!o.bare) row.append(soundButton(o.model.text, l, t("listen")));
      if (!o.hear && micReady(o.store)) {
        row.append(micButton({
          store: o.store, learn: l, wants: o.wants, status,
          good: heardRight,
          bad: missed,
        }));
      }
      if (o.hear) { box.replaceChildren(head(), row, shown, opts, status, msg()); void hear(); }
      else box.replaceChildren(head(), el("p", o.meaning.text, "mean", o.meaning.lang), opts, status, row, msg());
      opts.querySelector("button")!.focus({ preventScroll: true });
    };

    note("");
    box.hidden = false;
    document.body.classList.add("asking");
    if (o.known) { choose(); if (!o.bare) void say(o.model.text, l); } else learnFirst();
  });
}

let escape: (() => void) | null = null;
export const escapeAsk = () => escape?.();
