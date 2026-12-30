import { WORDS, exampleText, shuffle, word, wordRead, wordText, wrongWords } from "../systems/content";
import { MAX_KHO, NEED, khoAdd, khoAnswer, khoRemove, type Store } from "../systems/store";
import type { Lang, Learn, Line, Word } from "../systems/types";
import { micButton, micReady } from "./mic";
import { $, ICON, button, el, getUiLang, header, note, say, soundButton, t } from "./dom";

/** Nghĩa hiện theo ngôn ngữ giao diện; nếu trùng tiếng đang học thì dùng tiếng Việt. */
export const meaningLang = (learn: Learn): Lang => (getUiLang() === learn ? "vi" : getUiLang());

export function wordHead(w: Word, l: Learn) {
  const h = el("h2", "", "", l);
  if (l === "pt") h.append(el("span", w.pt.article, w.pt.article.startsWith("o") ? "m" : "f"), w.pt.word);
  else h.textContent = w.zh.word;
  return h;
}

export const pet = { name: "" };
export function fillLine(x: Line, l: Lang, name: string) { return x[l].replace("{ten}", name).replace("{cun}", pet.name); }

/** Khung bên phải (điện thoại: cạnh dưới). Mỗi lúc chỉ có một khung mở. */
export class Panels {
  open: "word" | "kho" | null = null;
  private tab: Learn = "pt";
  private wait: { k: string; l: Learn } | null = null;
  private round: { queue: string[]; last: string } = { queue: [], last: "" };

  constructor(private store: Store, private changed: () => void, private closed: () => void) {}

  private show(kind: "word" | "kho", ...kids: HTMLElement[]) {
    this.open = kind;
    const p = $("panel");
    p.replaceChildren(...kids, Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
    p.hidden = false;
    p.scrollTop = 0;
    document.body.classList.add("reading");
    this.changed();
  }

  close = () => {
    if (!this.open) return;
    this.open = null;
    $("panel").hidden = true;
    document.body.classList.remove("reading");
    this.changed();
    this.closed();
  };

  /* ---------- bảng từ ---------- */

  word(id: string, go2?: { label: string; hint?: string; note?: string; run: () => void; back?: { label: string; run: () => void }[] }) {
    if (!WORDS.has(id)) return;
    const w = word(id), l = this.store.lang, m = meaningLang(l), main = el("div", "", "main"), text = el("div"), acts = el("div", "", "acts");
    text.append(wordHead(w, l));
    if (l === "pt") {
      const gender = w.pt.article.startsWith("o") ? t("masc") : t("fem");
      text.append(el("small", t("sounds", { r: w.pt.read })), el("small", w.pt.article.endsWith("s") ? `${gender}, ${t("plural")}` : gender));
    } else {
      text.append(el("small", w.zh.py));
      if (w.zh.measure) text.append(el("small", t("measure", { m: `${w.zh.measure} (${w.zh.measurePy})` })));
    }
    const full = el("div", "", "full");
    full.hidden = true;
    full.setAttribute("role", "alert");
    acts.append(soundButton(wordText(w, l), l), this.saveButton(id, l, full));
    main.append(text, acts);

    const sent = el("div", "", "sent", l);
    for (const [a, r] of w.example[l]) {
      const s = el("span");
      s.append(el("b", a), el("small", r));
      sent.append(s);
    }
    const go = el("div", "", "go"), first = el("div", "", "go");
    if (go2?.hint) first.append(el("p", go2.hint, "hint"));
    if (go2) first.append(button(go2.label, go2.run, "big"));
    if (go2?.note) first.append(el("p", go2.note, "hint")); // dưới nút chính, để điện thoại luôn thấy nút
    for (const b of go2?.back ?? []) first.append(button(b.label, b.run));
    go.append(soundButton(exampleText(w, l), l, t("example")), soundButton(wordText(w, l), l, t("slow"), 0.7));
    this.show("word", header(t("noun"), this.close), main, el("p", wordText(w, m), "mean", m), ...(go2 ? [first] : []), sent, el("small", exampleText(w, m), "", m), go, full);
    void say(wordText(w, l), l);
  }

  /** Danh sách mọi món trên kệ hàng. */
  shelf(title: string, ids: string[], pick: (id: string) => void, hint = t("shelfHint")) {
    const l = this.store.lang, m = meaningLang(l), kids: HTMLElement[] = [header(title, this.close), el("p", hint, "how")];
    for (const id of ids) {
      const w = word(id), row = el("div", "", "it"), b = button("", () => pick(id), "pickw");
      b.append(el("b", wordText(w, l), "", l), el("small", `${wordRead(w, l)} · ${wordText(w, m)}`));
      row.append(b, soundButton(wordText(w, l), l));
      kids.push(row);
    }
    this.show("word", ...kids);
  }

  private saveButton(k: string, l: Learn, full: HTMLElement) {
    const S = this.store.data.learn[l];
    let undo = false;
    const b = button("", () => {
      full.hidden = true;
      if (S.kho.items.some((x) => x.k === k)) {
        if (undo) { khoRemove(S, k); undo = false; note(t("unsaved")); }
        else note(t("inKho"));
      } else if (khoAdd(S, k) === "full") {
        this.wait = { k, l };
        full.replaceChildren(el("p", t("full")), button(t("study"), () => { this.tab = l; this.study(); }, "big"));
        full.hidden = false;
        note("");
        full.scrollIntoView({ block: "nearest" });
      } else {
        undo = true;
        this.store.save();
        note(this.store.kept ? t("savedTo", { n: S.kho.items.length }) : t("savedTemp"));
      }
      this.store.save();
      draw();
      this.changed();
    }, "icon save");
    const draw = () => {
      const on = S.kho.items.some((x) => x.k === k), done = !on && S.kho.done.includes(k);
      const label = t(on ? "saved" : done ? "again" : "save");
      b.innerHTML = on || done ? ICON.marked : ICON.mark;
      b.append(el("span", label));
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", `${label}: ${wordText(word(k), l)}`);
    };
    draw();
    return b;
  }

  /* ---------- kho từ ---------- */

  private dots(n: number) {
    const d = el("span", "", "dots");
    d.setAttribute("role", "img");
    d.setAttribute("aria-label", t("dots", { n }));
    for (let i = 0; i < NEED; i++) d.append(el("i", "", i < n ? "on" : ""));
    return d;
  }

  openKho() { this.tab = this.store.lang; this.kho(); }

  private kho() {
    const l = this.tab, S = this.store.data.learn[l].kho, m = meaningLang(l), kids: HTMLElement[] = [header(t("kho"), this.close)];
    const tabs = el("div", "", "tabs");
    for (const x of ["pt", "zh"] as const) {
      const b = button(`${t(x)} ${this.store.data.learn[x].kho.items.length}/${MAX_KHO}`, () => { this.tab = x; this.kho(); });
      b.setAttribute("aria-pressed", String(x === l));
      tabs.append(b);
    }
    const slots = el("div", "", "slots");
    slots.setAttribute("aria-hidden", "true");
    for (let i = 0; i < MAX_KHO; i++) slots.append(el("i", "", i < S.items.length ? "on" : ""));
    kids.push(tabs, slots);
    if (S.items.length) kids.push(button(t(S.items.length >= MAX_KHO ? "fullStudy" : "study"), () => this.study(), "big wide"));
    else kids.push(el("p", t(S.done.length ? "khoAllDone" : "khoEmpty")));
    for (const x of S.items) {
      const w = word(x.k), row = el("div", "", "it"), d = el("div"), p = el("p", wordText(w, l), "", l);
      p.append(this.dots(x.ok));
      d.append(p, el("small", `${wordRead(w, l)} · ${wordText(w, m)}`));
      row.append(d, soundButton(wordText(w, l), l));
      kids.push(row);
    }
    if (S.done.length) {
      const d = el("div", "", "done");
      for (const k of S.done) {
        const w = word(k), b = button(wordText(w, l), () => void say(wordText(w, l), l));
        b.lang = l;
        b.setAttribute("aria-label", `${wordText(w, l)}, ${wordText(w, m)}`);
        d.append(b);
      }
      kids.push(el("p", t("doneN", { n: S.done.length }), "mean"), d);
    }
    this.show("kho", ...kids);
  }

  /** Nhóm 3 từ, ưu tiên từ sắp thuộc. */
  private group = () =>
    shuffle([...this.store.data.learn[this.tab].kho.items].sort((a, b) => b.ok - a.ok).slice(0, 3).map((x) => x.k));

  private study() { this.round = { queue: this.group(), last: "" }; this.question(); }

  private question() {
    const l = this.tab, S = this.store.data.learn[l], m = meaningLang(l), r = this.round;
    if (!S.kho.items.length) return this.kho();
    r.queue = r.queue.filter((k) => S.kho.items.some((x) => x.k === k));
    if (!r.queue.length) {
      r.queue = this.group();
      if (r.queue[0] === r.last) {
        // không hỏi một từ hai lần liền nếu kho còn từ khác
        if (r.queue.length > 1) r.queue.push(r.queue.shift()!);
      }
    }
    const k = r.queue.shift()!, w = word(k), item = S.kho.items.find((x) => x.k === k)!;
    const speaking = item.ok === NEED - 1 && micReady(this.store); // chấm cuối: nhìn nghĩa rồi nói
    const toMeaning = !speaking && item.ok % 2 === 0;
    r.last = k;
    const ask = el("div", "", "ask"), dots = el("div"), opts = el("div", "", "opts"), foot = el("div", "", "go");
    dots.append(this.dots(item.ok));
    ask.append(el("small", t(toMeaning ? "qMeaning" : "qWord")), el("p", toMeaning ? wordText(w, l) : wordText(w, m), "", toMeaning ? l : m));
    if (toMeaning) ask.append(el("small", wordRead(w, l)));
    ask.append(dots);
    const back = button(t("backKho"), () => this.kho());
    foot.append(back);
    let used = false;
    const status = el("p", "", "result");
    status.setAttribute("role", "status");
    const answered = (good: boolean, text = "") => {
        used = true;
        const res = khoAnswer(S, k, good);
        this.store.save();
        this.changed();
        dots.replaceChildren(this.dots(res.ok));
        void say(wordText(w, l), l);
        const W = wordText(w, l), free = MAX_KHO - S.kho.items.length;
        const msg = el("p", res.learnt ? t("learnt", { w: W, n: free }) : text || (good ? t("right") : t("wrongIs", { w: W, m: wordText(w, m) })), "result");
        msg.setAttribute("role", "status");
        const next = button(t(S.kho.items.length ? "nextQ" : "finish"), () => this.question(), "big");
        const row: HTMLElement[] = [msg];
        const wait = this.wait;
        if (res.learnt && wait?.l === l && !S.kho.items.some((i) => i.k === wait.k)) {
          const s = button(t("saveFree", { w: wordText(word(wait.k), l) }), () => {
            if (khoAdd(S, wait.k) !== "ok") return;
            this.wait = null;
            this.store.save();
            this.changed();
            s.remove();
            note(t("savedTo", { n: S.kho.items.length }));
            next.textContent = t("nextQ");
          });
          row.push(s);
        }
        foot.replaceChildren(...row, next, back);
        next.focus({ preventScroll: true });
        foot.scrollIntoView({ block: "nearest" });
    };
    for (const x of shuffle([w, ...wrongWords(k, l)])) {
      const b = button(wordText(x, toMeaning ? m : l), () => {
        if (used) return;
        const good = x.id === k;
        opts.querySelector(`[data-k="${k}"]`)!.classList.add("ok");
        if (!good) b.classList.add("no");
        answered(good);
      });
      b.dataset.k = x.id;
      if (!toMeaning) {
        b.lang = l;
        if (l === "zh") b.append(el("small", x.zh.py));
      }
      opts.append(b);
    }
    if (speaking) {
      opts.hidden = true;
      ask.firstElementChild!.textContent = t("sayIt");
      const mic = micButton({
        store: this.store, learn: l, wants: [wordText(w, l)], status,
        good: (v) => { status.textContent = ""; answered(true, v.missingArticle ? t("article", { w: wordText(w, l) }) : ""); },
        bad: () => {}, // nghe nhầm không trừ chấm: máy có thể nghe sai, không phải người chơi sai
      });
      mic.classList.add("big");
      const pick = button(t("pickInstead"), () => { opts.hidden = false; mic.remove(); pick.remove(); status.textContent = ""; });
      foot.replaceChildren(mic, pick, back);
    }
    this.show("kho", header(t("studyHead", { n: S.kho.items.length }), this.close), ask, opts, status, foot);
    if (toMeaning) void say(wordText(w, l), l);
  }

  /** Vẽ lại khi đổi ngôn ngữ. */
  refresh() { if (this.open) this.close(); }
}

