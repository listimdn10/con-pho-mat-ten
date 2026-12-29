import { afterEach, beforeEach, expect, it, vi } from "vitest";

/** Trình nhận giọng giả: chỉ phát các sự kiện mà test yêu cầu. */
class Fake extends EventTarget {
  static last: Fake;
  constructor() { super(); Fake.last = this; }
  start() {}
  stop() {}
  abort() {}
  fire(type: string, extra = {}) { this.dispatchEvent(Object.assign(new Event(type), extra)); }
  say(text: string, isFinal: boolean) { this.fire("result", { results: [Object.assign([{ transcript: text }], { isFinal })] }); }
}

let listen: typeof import("../src/systems/voice").listen;
beforeEach(async () => {
  vi.useFakeTimers();
  vi.resetModules();
  vi.stubGlobal("window", { webkitSpeechRecognition: Fake });
  ({ listen } = await import("../src/systems/voice"));
});
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("nhận kết quả chốt", async () => {
  const p = listen("pt");
  Fake.last.say("a árvore", true);
  await expect(p).resolves.toEqual(["a árvore"]);
});
it("chỉ có kết quả tạm rồi kết thúc hoặc báo lỗi thì vẫn lấy", async () => {
  for (const [type, extra] of [["end", {}], ["error", { error: "no-speech" }]] as const) {
    const p = listen("pt");
    Fake.last.say("a", false);
    Fake.last.say("a árvore", false);
    Fake.last.fire(type, extra);
    await expect(p).resolves.toEqual(["a árvore"]);
  }
});
it("chỉ có kết quả tạm rồi im lặng thì tự dừng sau 1,5 giây", async () => {
  const p = listen("zh");
  Fake.last.say("过来", false);
  vi.advanceTimersByTime(1500);
  await expect(p).resolves.toEqual(["过来"]);
});
it("phân biệt các kiểu không nghe được", async () => {
  const a = listen("pt");
  Fake.last.fire("error", { error: "no-speech" });
  await expect(a).rejects.toThrow("no-speech");
  const b = listen("pt");
  Fake.last.fire("end");
  await expect(b).rejects.toThrow("ended");
  const c = listen("pt");
  const t = expect(c).rejects.toThrow("timeout");
  vi.advanceTimersByTime(11000);
  await t;
});
