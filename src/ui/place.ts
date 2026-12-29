import { $, button, el, header, t } from "./dom";

function open(...parts: HTMLElement[]) {
  $("ask").replaceChildren(...parts);
  $("ask").hidden = false;
  document.body.classList.add("asking");
}
function shut() {
  $("ask").hidden = true;
  document.body.classList.remove("asking");
}

/** Một việc phải tự tay bấm: bật đèn, đẩy tủ. */
export function press(title: string, label: string): Promise<void> {
  return new Promise((resolve) => {
    const b = button(label, () => { shut(); resolve(); }, "big");
    open(header(title), b);
    b.focus({ preventScroll: true });
  });
}

export interface PlaceCard {
  done: Promise<"ok" | "store">;
  /** chỗ đang chọn có đặt được không */
  state(ok: boolean, why: string): void;
}

/** Khung kéo thả đồ. `move` nhận bước dời theo ô từ bàn phím, `turn` xoay 90°. */
export function placeCard(o: { title: string; how: string; canTurn: boolean; canStore: boolean; move: (dx: number, dz: number) => void; turn: () => void }): PlaceCard {
  const status = el("p", "", "result"), yes = button(t("placeYes"), () => end("ok"), "big"), row = el("div", "", "place-row");
  status.setAttribute("role", "status");
  let resolve: (x: "ok" | "store") => void;
  const done = new Promise<"ok" | "store">((r) => (resolve = r));
  const STEP: Record<string, [number, number]> = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };
  const key = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (STEP[e.code]) { e.preventDefault(); o.move(...STEP[e.code]); }
    else if (e.code === "KeyR" && o.canTurn) o.turn();
    // nút tắt lúc bị vướng là mất tiêu điểm, nên Enter vẫn phải đặt được
    else if (e.key === "Enter" && !e.repeat && !document.activeElement?.closest("button")) { e.preventDefault(); yes.click(); }
  };
  const end = (x: "ok" | "store") => { removeEventListener("keydown", key); shut(); resolve(x); };
  addEventListener("keydown", key);
  if (o.canTurn) row.append(button(t("turnIt"), o.turn));
  if (o.canStore) row.append(button(t("storeIt"), () => end("store")));
  open(header(o.title), el("p", o.how, "how"), status, yes, ...(row.childElementCount ? [row] : []));
  $("ask").classList.add("placing");
  void done.then(() => $("ask").classList.remove("placing"));
  yes.focus({ preventScroll: true });
  return { done, state: (ok, why) => { yes.disabled = !ok; status.textContent = ok ? "" : why; } };
}

/** Tấm ảnh cũ: người áo be quàng khăn đỏ bế một cục bông vàng, mặt đã phai. */
export function photoPicture(label: string) {
  const d = el("div", "", "photo");
  d.setAttribute("role", "img");
  d.setAttribute("aria-label", label);
  d.innerHTML = `<svg viewBox="0 0 240 230" aria-hidden="true">
    <defs><radialGradient id="fadeface"><stop offset="0" stop-color="#fffaf0"/><stop offset=".7" stop-color="#fbeedd"/><stop offset="1" stop-color="#fbeedd" stop-opacity="0"/></radialGradient></defs>
    <rect width="240" height="230" rx="6" fill="#e6dcc0"/><circle cx="190" cy="48" r="22" fill="#f6e3ac"/>
    <path d="M0 172Q60 140 120 164T240 156V230H0Z" fill="#c4cba6"/>
    <path d="M76 92Q72 34 120 34T164 92L170 172Q120 188 70 172Z" fill="#4b4147"/>
    <path d="M78 230Q78 146 120 142T162 230Z" fill="#dcc3a1"/>
    <ellipse cx="120" cy="92" rx="37" ry="38" fill="#f3dcc5"/>
    <path d="M82 84Q86 48 120 48T158 84Q140 66 120 68T82 84Z" fill="#4b4147"/>
    <ellipse cx="120" cy="97" rx="40" ry="33" fill="url(#fadeface)"/>
    <path d="M84 132Q120 152 156 132L158 148Q120 168 82 148Z" fill="#cf5a5c"/><path d="M138 146L152 144L156 190L140 192Z" fill="#cf5a5c"/>
    <g fill="#f0bd62"><circle cx="118" cy="192" r="27"/><circle cx="97" cy="180" r="11" fill="#d99b45"/><circle cx="139" cy="180" r="11" fill="#d99b45"/></g>
    <ellipse cx="118" cy="199" rx="12" ry="9" fill="#fff3d8"/><g fill="#4a3238"><circle cx="109" cy="188" r="3"/><circle cx="127" cy="188" r="3"/><ellipse cx="118" cy="195" rx="4" ry="3"/></g>
    <path d="M82 178Q74 210 104 214M158 178Q168 208 134 214" fill="none" stroke="#dcc3a1" stroke-width="15" stroke-linecap="round"/>
    <path d="M0 0L34 0L0 26Z" fill="#fff" opacity=".35"/><path d="M178 0L240 74" stroke="#fff" stroke-width="1.5" opacity=".6"/>
  </svg>`;
  return d;
}
