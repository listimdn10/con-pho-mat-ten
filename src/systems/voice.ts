import { CODE } from "./content";
import { grade, type Verdict } from "./grade";
import type { Lang, Learn } from "./types";

/* ---------- đọc ---------- */

const synth = typeof window === "undefined" ? undefined : window.speechSynthesis;
synth?.getVoices(); // một số trình duyệt chỉ nạp giọng sau lần gọi đầu
let current: SpeechSynthesisUtterance | null = null; // giữ tham chiếu, Safari có thể hủy giữa chừng nếu mất

export type SpeakResult = "ok" | "unsupported" | "no-voice" | "error";

export function findVoice(l: Lang) {
  const vs = synth?.getVoices() ?? [];
  const tag = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-");
  return { any: vs.length > 0, voice: vs.find((v) => tag(v) === CODE[l]) ?? vs.find((v) => tag(v).slice(0, 2) === l) };
}

export function speak(text: string, l: Lang, rate = 0.9): Promise<SpeakResult> {
  if (!synth) return Promise.resolve("unsupported");
  const { any, voice } = findVoice(l);
  if (any && !voice) return Promise.resolve("no-voice");
  synth.cancel();
  return new Promise((resolve) => {
    const u = (current = new SpeechSynthesisUtterance(text));
    u.lang = CODE[l];
    u.rate = rate;
    if (voice) u.voice = voice;
    u.onend = () => resolve("ok");
    u.onerror = (e) => resolve(/interrupted|canceled|not-allowed/.test(e.error) ? "ok" : "error");
    synth.speak(u);
  });
}

export const hush = () => { if (current) synth?.cancel(); };

/* ---------- nghe ---------- */

interface Recognizer extends EventTarget {
  lang: string; maxAlternatives: number; interimResults: boolean;
  start(): void; abort(): void; stop(): void;
}
type ResultEvent = Event & { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> };
const SR = (typeof window === "undefined" ? undefined
  : ((window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition)) as (new () => Recognizer) | undefined;

export const canListen = !!SR;

const STEPS = ["start", "audiostart", "soundstart", "speechstart", "speechend", "soundend", "audioend", "nomatch"];

/**
 * Gọi ngay trong sự kiện bấm nút. Trả về các cách nghe được, hoặc ném lỗi có mã.
 * Safari có khi chỉ gửi kết quả tạm rồi kết thúc, nên giữ lại kết quả mới nhất thay vì chờ isFinal.
 * `trace` nhận tên từng bước, dùng cho trang thử mic.
 */
export function listen(l: Lang, trace: (step: string) => void = () => {}): Promise<string[]> {
  hush();
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error("unsupported"));
    const r = new SR();
    let heard: string[] = [], quiet: ReturnType<typeof setTimeout> | undefined, over = false;
    const finish = (code: string) => {
      if (over) return;
      over = true;
      [quiet, stopAt, giveUp].forEach(clearTimeout);
      if (heard.length) resolve(heard);
      else reject(new Error(code));
    };
    const stopAt = setTimeout(() => { trace("stop"); r.stop(); }, 8000);
    const giveUp = setTimeout(() => { finish("timeout"); r.abort(); }, 11000);
    r.lang = CODE[l];
    r.maxAlternatives = 5;
    r.interimResults = true;
    for (const s of STEPS) r.addEventListener(s, () => trace(s));
    r.addEventListener("result", (e) => {
      const rs = Array.from((e as ResultEvent).results), last = rs[rs.length - 1];
      const texts = rs.length === 1 ? Array.from(rs[0], (a) => a.transcript) : [rs.map((x) => x[0].transcript).join(" ")];
      if (texts.some((x) => x.trim())) heard = texts.filter((x) => x.trim());
      trace(last?.isFinal ? "result" : "interim");
      clearTimeout(quiet);
      if (last?.isFinal && heard.length) { finish("empty"); r.stop(); }
      else quiet = setTimeout(() => { finish("empty"); r.stop(); }, 1500); // im 1,5 giây thì lấy những gì đã nghe
    });
    r.addEventListener("error", (e) => { const c = (e as Event & { error: string }).error; trace(`error:${c}`); finish(c); });
    r.addEventListener("end", () => { trace("end"); finish("ended"); });
    try { r.start(); } catch (e) { finish(e instanceof Error ? e.name : "start"); }
  });
}

export async function judge(heard: string[], wants: string[], l: Learn): Promise<Verdict> {
  if (l === "pt") return grade(heard, wants, l);
  const { pinyin } = await import("pinyin-pro"); // chỉ tải khi thật sự dùng mic tiếng Trung
  return grade(heard, wants, l, (s) => pinyin(s, { toneType: "none", nonZh: "consecutive" }));
}

/* ---------- tiếng động nhỏ ---------- */

let ctx: AudioContext | null = null;
function tone(points: [number, number][], volume = 0.12) {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    const end = points[points.length - 1][0];
    o.type = "sine";
    o.frequency.setValueAtTime(points[0][1], t);
    for (const [at, hz] of points.slice(1)) o.frequency.linearRampToValueAtTime(hz, t + at);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(volume, t + 0.03);
    g.gain.setValueAtTime(volume, t + end - 0.1);
    g.gain.linearRampToValueAtTime(0, t + end);
    o.connect(g).connect(ctx.destination);
    o.start(t);
    o.stop(t + end);
  } catch { /* không có âm thanh thì thôi */ }
}
export const chime = () => tone([[0, 660], [0.12, 660], [0.14, 990], [0.4, 990]]);
export const bell = () => tone([[0, 1560], [0.09, 1560], [0.1, 1240], [0.22, 1240], [0.23, 1560], [0.5, 1560]], 0.07);
export const plop = () => tone([[0, 420], [0.06, 180], [0.1, 520], [0.24, 640]], 0.1);
/** Bài hát ngắn của Linh ở đêm hội: [cao độ, số phách]. Trả về độ dài tính bằng giây. */
export function song() {
  const beat = 0.36, notes: [number, number][] = [[523, 1], [659, 1], [784, 2], [880, 1], [784, 1], [659, 2], [587, 1], [659, 1], [784, 1], [659, 1], [587, 2], [523, 1], [587, 1], [659, 1], [880, 1], [784, 2], [1047, 1], [880, 1], [784, 1], [659, 1], [523, 3]];
  let at = 0;
  for (const [hz, n] of notes) {
    const long = n * beat;
    setTimeout(() => tone([[0, hz], [Math.max(0.2, long * 0.95), hz]], 0.09), at * 1000);
    at += long;
  }
  return at;
}
export const whistle = () => tone([[0, 1100], [0.35, 1700], [0.6, 1300], [0.95, 1900], [1.3, 1450]], 0.09);
/** Tiếng sấm: tiếng ồn trầm, nổ to rồi rền nhỏ dần. */
export function thunder() {
  try {
    ctx ??= new AudioContext();
    void ctx.resume();
    const t = ctx.currentTime, len = 2.6, buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = buf;
    f.type = "lowpass";
    f.frequency.setValueAtTime(900, t);
    f.frequency.exponentialRampToValueAtTime(70, t + len);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.4, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.5);
    g.gain.linearRampToValueAtTime(0.22, t + 0.8);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    s.connect(f).connect(g).connect(ctx.destination);
    s.start(t);
  } catch { /* không có âm thanh thì thôi */ }
}
