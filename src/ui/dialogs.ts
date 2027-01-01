import type { Store } from "../systems/store";
import { setPtKind } from "../systems/content";
import type { Lang, Learn, PtKind } from "../systems/types";
import { canListen, foreignVoice, offVoices, onVoices, voicesFor } from "../systems/voice";
import { $, button, el, header, say, soundButton, t } from "./dom";

const NAMES: Record<Lang, string> = { vi: "Tiếng Việt", pt: "Português", zh: "中文" };

export function modal(...kids: HTMLElement[]) {
  const d = $("modal") as HTMLDialogElement;
  d.replaceChildren(...kids);
  if (!d.open) d.showModal();
  return d;
}
export const closeModal = () => close();
const close = () => ($("modal") as HTMLDialogElement).close();

function picker<T extends string>(items: [T, string][], on: T | null, pick: (x: T) => void) {
  const g = el("div", "", "tabs");
  g.setAttribute("role", "group");
  for (const [k, name] of items) {
    const b = button(name, () => {
      g.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      pick(k);
    });
    b.setAttribute("aria-pressed", String(k === on));
    g.append(b);
  }
  return g;
}

/** Màn đầu: chọn tiếng đang học và nhập tên. Nút bấm ở đây cũng mở khóa âm thanh trên iPhone. */
export function startScreen(store: Store): Promise<void> {
  return new Promise((resolve) => {
    const s = store.data, back = !!s.learning, form = el("form"), title = el("h1", t("title"));
    const go = el("button", t(back ? "continue" : "start"), "big wide");
    go.type = "submit";
    let learning: Learn | null = s.learning;
    const name = el("input");
    name.value = s.player.name;
    name.maxLength = 20;
    name.placeholder = t("namePh");
    name.autocomplete = "off";
    const ready = () => (go.disabled = !learning || !name.value.trim());
    name.oninput = ready;
    form.append(title);
    if (back) form.append(el("p", t("welcome", { ten: s.player.name })));
    else {
      const label = el("label", t("yourName"));
      label.append(name);
      form.append(el("p", t("introText")), el("p", t("pickLearn"), "mean"),
        picker<Learn>([["pt", t("pt")], ["zh", t("zh")]], learning, (l) => { learning = l; ready(); }), label);
    }
    if (!store.kept) form.append(el("p", t("notKept"), "warn"));
    form.append(go);
    ready();
    form.onsubmit = (e) => {
      e.preventDefault();
      if (!learning || !name.value.trim()) return;
      s.learning = learning;
      s.player.name = name.value.trim();
      store.save();
      d.oncancel = null;
      close();
      resolve();
    };
    const d = modal(form);
    d.oncancel = (e) => e.preventDefault();
  });
}

export function confirmBox(text: string, yes: string): Promise<boolean> {
  return new Promise((resolve) => {
    const row = el("div", "", "go");
    let answer = false;
    row.append(button(yes, () => { answer = true; close(); }, "big"), button(t("cancel"), close));
    const d = modal(el("p", text, "mean"), row);
    d.addEventListener("close", () => resolve(answer), { once: true });
  });
}

const SAMPLE = { br: "Oi! Vamos passear com o cachorro?", pt: "Olá! Vamos passear o cão?", zh: "你好!我们带小狗去散步吧。" };

/** Chọn giọng đọc cho từng tiếng, đổi là nghe thử ngay. */
function voiceRows(store: Store) {
  const box = el("div", "", "voices"), { voices } = store.data;
  const draw = () => box.replaceChildren(...(["pt", "zh"] as const).map((l) => {
    const row = el("div", "", "voice"), label = el("label"), list = voicesFor(l).slice(0, 20), sel = el("select"), sample = l === "pt" ? SAMPLE[store.data.ptKind] : SAMPLE.zh;
    sel.append(new Option(list.length ? t("voiceAuto", { v: list[0].name }) : t("voiceNone"), ""));
    for (const v of list) sel.append(new Option(v.name, v.voiceURI));
    sel.value = list.some((v) => v.voiceURI === voices[l]) ? voices[l]! : "";
    sel.disabled = !list.length;
    const test = () => void say(sample, l);
    sel.onchange = () => {
      if (sel.value) voices[l] = sel.value; else delete voices[l];
      store.save();
      test();
    };
    label.append(el("span", t("voiceOf", { l: t(l) })), sel);
    const play = soundButton(sample, l, t("voiceTry"));
    play.disabled = !list.length;
    row.append(label, play);
    if (l === "pt" && foreignVoice(list[0])) row.append(el("small", t("voiceOther")));
    return row;
  }));
  const late = () => (box.isConnected ? draw() : offVoices(late));
  draw();
  onVoices(late);
  return box;
}

export function settings(store: Store, onUi: (l: Lang) => void, onReplay: () => void, onRename: () => void, onPt: () => void) {
  const s = store.data, msg = el("p", "", "vmsg"), again = () => settings(store, onUi, onReplay, onRename, onPt);
  msg.setAttribute("role", "status");
  const mic = el("input");
  mic.type = "checkbox";
  mic.checked = s.mic !== "off" && canListen;
  mic.disabled = !canListen;
  mic.onchange = () => { s.mic = mic.checked ? "ask" : "off";  store.save(); };
  const micRow = el("label", "", "check");
  micRow.append(mic, el("span", t("mic")));

  const file = el("input");
  file.type = "file";
  file.accept = "application/json,.json";
  file.hidden = true;
  file.onchange = async () => {
    const f = file.files?.[0];
    file.value = "";
    if (!f) return;
    try {
      const next = store.check(await f.text());
      if (await confirmBox(t("uploadAsk", { n: next.player.name || "?", c: next.story.chapter }), t("replace"))) store.replace(next);
    } catch {
      msg.textContent = t("uploadBad");
    }
  };
  const replay = button(t("replay"), async () => { if (await confirmBox(t("replayAsk"), t("replayYes"))) onReplay(); });
  const save = el("div", "", "go");
  save.append(button(t("download"), () => store.download()), button(t("upload"), () => file.click()), replay, file);
  if (s.dogName) save.prepend(button(t("nameChange"), () => { close(); onRename(); }));
  modal(header(t("settings"), close), el("p", t("uiLang"), "mean"),
    picker<Lang>([["vi", NAMES.vi], ["pt", NAMES.pt], ["zh", NAMES.zh]], s.ui, (l) => { onUi(l); again(); }),
    el("p", t("ptKind"), "mean"), picker<PtKind>([["br", "Brasil"], ["pt", "Portugal"]], s.ptKind, (k) => { s.ptKind = k; setPtKind(k); store.save(); onPt(); again(); }), el("small", t("ptKindNote")),
    el("p", t("voice"), "mean"), voiceRows(store), micRow, el("small", t(canListen ? "micNote" : "micNone")), save, msg);
}

export function chapterEnd(store: Store, chapter: number): Promise<void> {
  return new Promise((resolve) => {
    const go = el("div", "", "go");
    go.append(button(t("stroll"), close, "big"), button(t("download"), () => store.download()));
    const d = modal(el("h1", chapter === 8 ? t("theEnd") : t("endTitle", { n: chapter })), el("p", t(`endText${chapter as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`, { ten: store.data.player.name, cun: store.data.dogName ?? "" })), el("p", t("plusCoins", { n: 30 }), "coins"), el("small", t("endBackup")), go);
    d.addEventListener("close", () => resolve(), { once: true });
  });
}
