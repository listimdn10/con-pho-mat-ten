import type { Store } from "../systems/store";
import type { Learn } from "../systems/types";
import { canListen, judge, listen } from "../systems/voice";
import type { Verdict } from "../systems/grade";
import { ICON, button, el, iconButton, note, t } from "./dom";

export const micReady = (store: Store) => canListen && store.data.mic !== "off";

/** Nút "Nói". Lần đầu bấm thì báo về việc gửi giọng nói và chờ đồng ý. */
export function micButton(o: { store: Store; learn: Learn; wants: string[]; status: HTMLElement; good: (v: Verdict) => void; bad: (heard: string) => void }) {
  const { store, status } = o;
  const live = (on: boolean) => {
    b.classList.toggle("live", on);
    b.querySelector("span")!.textContent = t(on ? "listening" : "speakBtn");
  };
  const run = async () => {
    b.disabled = true;
    note("");
    status.textContent = t("micWait");
    // chỉ báo "nói đi" khi mic đã mở thật, nói sớm hơn là mất chữ đầu
    const open = (step: string) => {
      if (!/^(start|audiostart)$/.test(step) || b.classList.contains("live") || !b.disabled) return;
      live(true);
      status.textContent = t("hearing");
    };
    try {
      const heard = await listen(o.learn, open), v = await judge(heard, o.wants, o.learn);
      if (!b.isConnected) return; // đã chọn đáp án hoặc đóng lại trong lúc nghe
      if (v.good) return o.good(v);
      status.textContent = t("heard", { h: heard[0] ?? "" });
      o.bad(heard[0] ?? "");
    } catch (e) {
      const c = String(e);
      status.textContent = t(/not-allowed/.test(c) ? "micDenied" : /network/.test(c) ? "micNet" : /audio-capture/.test(c) ? "micGone" : "micFail");
    }
    b.disabled = false;
    live(false);
  };
  const b = iconButton(ICON.mic, t("speakBtn"), () => {
    if (store.data.mic === "on") return void run();
    const row = el("span", "", "row");
    row.append(
      button(t("agree"), () => { store.data.mic = "on"; store.save(); void run(); }, "big"),
      button(t("cancel"), () => (status.textContent = "")),
    );
    status.replaceChildren(t("micNote"), row);
    status.scrollIntoView({ block: "nearest" });
  }, t("speakBtn"));
  return b;
}
