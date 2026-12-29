import type { Store } from "../systems/store";
import type { Learn } from "../systems/types";
import { canListen, judge, listen } from "../systems/voice";
import type { Verdict } from "../systems/grade";
import { ICON, button, el, iconButton, note, t } from "./dom";

export const micReady = (store: Store) => canListen && store.data.mic !== "off";

/** Nút "Nói". Lần đầu bấm thì báo về việc gửi giọng nói và chờ đồng ý. */
export function micButton(o: { store: Store; learn: Learn; wants: string[]; status: HTMLElement; good: (v: Verdict) => void; bad: (heard: string) => void }) {
  const { store, status } = o;
  const run = async () => {
    b.disabled = true;
    note("");
    status.textContent = t("hearing");
    try {
      const heard = await listen(o.learn), v = await judge(heard, o.wants, o.learn);
      if (!b.isConnected) return; // đã chọn đáp án hoặc đóng lại trong lúc nghe
      if (v.good) return o.good(v);
      status.textContent = t("heard", { h: heard[0] ?? "" });
      o.bad(heard[0] ?? "");
    } catch (e) {
      status.textContent = t(/not-allowed/.test(String(e)) ? "micDenied" : "micFail");
    }
    b.disabled = false;
  };
  const b = iconButton(ICON.mic, t("speakBtn"), () => {
    if (store.data.mic === "on") return void run();
    const row = el("span", "", "row");
    row.append(
      button(t("agree"), () => { store.data.mic = "on"; store.save(); void run(); }),
      button(t("cancel"), () => (status.textContent = "")),
    );
    status.replaceChildren(t("micNote"), row);
    status.scrollIntoView({ block: "nearest" });
  }, t("speakBtn"));
  return b;
}
