import ui from "../data/ui.json";
import { CODE } from "../systems/content";
import type { Lang } from "../systems/types";
import { speak } from "../systems/voice";

export type Key = keyof (typeof ui)["vi"];

let uiLang: Lang = "vi";
export const setUiLang = (l: Lang) => { uiLang = l; document.documentElement.lang = CODE[l]; };
export const getUiLang = () => uiLang;

export function t(k: Key, vars: Record<string, string | number> = {}) {
  return ui[uiLang][k].replace(/\{(\w+)\}/g, (_, v: string) => String(vars[v] ?? ""));
}

export const $ = (id: string) => document.getElementById(id)!;

export function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = "", lang?: Lang) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  if (lang) e.lang = CODE[lang];
  return e;
}

export function button(text: string, onClick: () => void, cls = "") {
  const b = el("button", text, cls);
  b.type = "button";
  b.onclick = onClick;
  return b;
}

const svg = (body: string) => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const ICON = {
  sound: svg('<path d="M4 9.5V14.5H8L13 19V5L8 9.5Z" fill="currentColor"/><path d="M16 9Q18.5 12 16 15M18.5 6.5Q23 12 18.5 17.5"/>'),
  close: svg('<path d="M6 6L18 18M18 6L6 18"/>'),
  mark: svg('<path d="M6.5 4H17.5V20L12 15.5L6.5 20Z"/>'),
  marked: svg('<path d="M6.5 4H17.5V20L12 15.5L6.5 20Z" fill="currentColor"/>'),
  gear: svg('<path d="M4 7H13M19 7H20M4 17H5M11 17H20"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>'),
  info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7V13M12 16.6V16.7"/>'),
  point: svg('<path d="M9 5L16 12L9 19"/>'),
  mic: svg('<path d="M12 4A2.5 2.5 0 0 1 14.5 6.5V11.5A2.5 2.5 0 0 1 9.5 11.5V6.5A2.5 2.5 0 0 1 12 4Z"/><path d="M6 11.5A6 6 0 0 0 18 11.5M12 17.5V20.5"/>'),
};

export function iconButton(icon: string, label: string, onClick: () => void, text = "", cls = "icon") {
  const b = button("", onClick, cls);
  b.innerHTML = icon;
  if (text) b.append(el("span", text));
  b.setAttribute("aria-label", label);
  return b;
}

/** Hiện một dòng nhắc trong mọi khung đang mở. */
export const note = (x: string) => document.querySelectorAll(".vmsg").forEach((e) => (e.textContent = x));

export async function say(text: string, l: Lang, rate = 0.9) {
  const r = await speak(text, l, rate);
  if (r === "no-voice") note(t("noVoice", { l: l === "vi" ? "Tiếng Việt" : t(l) }));
  if (r === "unsupported" || r === "error") note(t("voiceError"));
  return r;
}

export const soundButton = (text: string, l: Lang, label = "", rate = 0.9) =>
  iconButton(ICON.sound, `${label || t("listen")}: ${text}`, () => void say(text, l, rate), label);

export function header(title: string, onClose?: () => void) {
  const h = el("header");
  h.append(el("span", title));
  if (onClose) h.append(iconButton(ICON.close, t("close"), onClose));
  return h;
}
