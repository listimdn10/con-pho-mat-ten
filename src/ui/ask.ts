import { CODE, shuffle } from "../systems/content";
import type { Lang, Learn } from "../systems/types";
import { canListen, chime, judge, listen } from "../systems/voice";
import { $, ICON, button, el, header, iconButton, note, say, soundButton, t } from "./dom";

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
  silly: (chosen: Choice) => string;
  /** bỏ qua bước nghe và nhớ nếu đã biết */
  known: boolean;
  mic: boolean;
  canClose: boolean;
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

    const learnFirst = () => {
      const p = el("p", o.model.text, "model", l), row = el("div", "", "row");
      row.append(soundButton(o.model.text, l, t("listen")), soundButton(o.model.text, l, t("slow"), 0.7));
      const go = button(t("readyName"), choose, "big");
      box.replaceChildren(header(t("hearFirst"), o.canClose ? () => finish(null) : undefined), p,
        ...(o.model.read ? [el("small", o.model.read)] : []), el("p", o.meaning.text, "mean", o.meaning.lang), row, go, msg());
      void say(o.model.text, l);
      go.focus({ preventScroll: true });
    };

    const success = (text: string) => {
      chime();
      const next = button(t("next"), () => finish(wrong), "big");
      const m = el("p", text, "result");
      m.setAttribute("role", "status");
      box.replaceChildren(head(), el("p", o.model.text, "model", l), ...(o.model.read ? [el("small", o.model.read)] : []), m, next, msg());
      escape = null;
      void say(o.model.text, l);
      next.focus({ preventScroll: true });
    };

    const choose = () => {
      const opts = el("div", "", "opts"), status = el("p", "", "result");
      status.setAttribute("role", "status");
      for (const c of shuffle(o.choices)) {
        const b = button(c.text, () => {
          if (c.right) return success(t("right"));
          wrong++;
          b.disabled = true;
          b.classList.add("no");
          status.textContent = o.silly(c);
          void say(o.model.text, l, 0.7); // nghe lại câu đúng, chậm hơn
        });
        b.lang = CODE[l];
        if (c.read) b.append(el("small", c.read));
        opts.append(b);
      }
      const row = el("div", "", "row");
      row.append(soundButton(o.model.text, l, t("listen")));
      if (o.mic && canListen) row.append(micButton(status));
      box.replaceChildren(head(), el("p", o.meaning.text, "mean", o.meaning.lang), opts, status, row, msg());
      opts.querySelector("button")!.focus({ preventScroll: true });
    };

    const micButton = (status: HTMLElement) => {
      const b = iconButton(ICON.mic, t("speakBtn"), async () => {
        b.disabled = true;
        note("");
        status.textContent = t("hearing");
        try {
          const heard = await listen(l), v = await judge(heard, o.wants, l);
          if (!b.isConnected) return; // đã chọn đáp án hoặc đóng lại trong lúc nghe
          if (v.good) return success(v.missingArticle ? t("article", { w: o.model.text }) : t("right"));
          wrong++;
          status.textContent = t("heard", { h: heard[0] ?? "" });
          void say(o.model.text, l, 0.7);
        } catch (e) {
          status.textContent = t(/not-allowed|service-not-allowed/.test(String(e)) ? "micDenied" : "micFail");
        }
        b.disabled = false;
      }, t("speakBtn"));
      return b;
    };

    note("");
    box.hidden = false;
    document.body.classList.add("asking");
    if (o.known) { choose(); void say(o.model.text, l); } else learnFirst();
  });
}

let escape: (() => void) | null = null;
export const escapeAsk = () => escape?.();
