import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./style.css";
import { line, word, wordText } from "./systems/content";
import type { Learn } from "./systems/types";
import { canListen, findVoice, judge, listen, speak } from "./systems/voice";
import { $, button, el } from "./ui/dom";

/* Trang riêng để thử trên iPhone trước khi đưa mic vào game. Không lưu, không gửi kết quả đi đâu. */

const app = $("app");
const log: string[] = [`Máy: ${navigator.userAgent}`, `Bản thử: 2`, `Nhận giọng nói: ${canListen ? "có" : "không"}`];
const out = el("pre", log.join("\n"));
const add = (s: string) => { log.push(s); out.textContent = log.join("\n"); };

app.append(
  el("h1", "Thử mic và giọng đọc"),
  el("p", "Bấm Nghe trước, rồi bấm Nói và đọc to câu đó. Trình duyệt có thể gửi giọng nói lên máy chủ của Apple hoặc Google để nhận dạng."),
);
if (!canListen) app.append(el("p", "Trình duyệt này không hỗ trợ nhận giọng nói. Giọng đọc vẫn thử được.", "warn"));

const tests: [Learn, string, string[]][] = (["pt", "zh"] as const).flatMap((l) => [
  [l, wordText(word("tree"), l), []],
  [l, wordText(word("dog"), l), []],
  [l, line("c1_06")[l], line("c1_06").accept?.[l] ?? []],
  [l, line("c1_03")[l], []],
] as [Learn, string, string[]][]);

for (const [l, text, more] of tests) {
  const box = el("section", "", "card"), row = el("div", "", "row"), res = el("p", "", "result");
  res.setAttribute("role", "status");
  const talk = button("Nói", async () => {
    talk.disabled = true;
    res.textContent = "Đang nghe…";
    const steps: string[] = [], t0 = performance.now(), secs = () => ((performance.now() - t0) / 1000).toFixed(1);
    try {
      const heard = await listen(l, (s) => { steps.push(`${s}@${secs()}`); if (s === "audiostart") res.textContent = "Mic đã mở, nói đi!"; }), v = await judge(heard, [text, ...more], l);
      res.textContent = `${v.good ? "Đúng" : "Chưa khớp"}: “${heard[0]}”`;
      add(`[${l}] ${text} → ${v.good ? "đúng" : "sai"} (${secs()} giây): ${heard.join(" | ")}\n   ${steps.join(" ")}`);
    } catch (e) {
      const code = e instanceof Error ? e.message : String(e);
      res.textContent = `Lỗi: ${code}`;
      add(`[${l}] ${text} → lỗi ${code} (${secs()} giây)\n   ${steps.join(" ")}`);
    }
    talk.disabled = false;
  }, "big");
  talk.disabled = !canListen;
  row.append(button("Nghe", async () => add(`[${l}] đọc "${text}": ${await speak(text, l)}, giọng: ${findVoice(l).voice?.name ?? "không rõ"}`)), talk);
  box.append(el("p", text, "model", l), row, res);
  app.append(box);
}
app.append(el("h2", "Kết quả"), el("p", "Chụp màn hình phần này và gửi lại."), out);
