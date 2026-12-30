import { goods } from "../world/goods";
import { ball, caps, cyl, lathe, rbox, ring, type Part, type V3 } from "../world/kit";

/* Quần áo mua ở tiệm dì Hoa, mặc được lên người. Tọa độ theo thân nhân vật trong `person`. */

type Kind = "dress" | "bottom" | "feet";
/** Món thử được và giá. Món không có ở đây thì chỉ để học từ. */
export const WEAR: Record<string, { kind: Kind; price: number }> = {
  dress: { kind: "dress", price: 20 },
  office_dress: { kind: "dress", price: 20 },
  floral_dress: { kind: "dress", price: 20 },
  strappy_dress: { kind: "dress", price: 20 },
  silk_dress: { kind: "dress", price: 25 },
  jeans: { kind: "bottom", price: 15 },
  shorts: { kind: "bottom", price: 10 },
  boots: { kind: "feet", price: 15 },
  mary_jane: { kind: "feet", price: 10 },
  high_heels: { kind: "feet", price: 10 },
  sneakers: { kind: "feet", price: 10 },
  slippers: { kind: "feet", price: 5 },
  house_slippers: { kind: "feet", price: 5 },
};

/** Món đang mặc lưu trong `outfit` dạng "wear_<mã từ>". */
const code = (id: string) => `wear_${id}`;
export const wearing = (outfit: string[], id: string) => outfit.includes(code(id));
export const worn = (outfit: string[], kind: Kind) => outfit.map((x) => (x.startsWith("wear_") ? x.slice(5) : "")).find((id) => WEAR[id]?.kind === kind);
export const takeOff = (outfit: string[], id: string) => outfit.filter((x) => x !== code(id));
/** Mặc thêm một món: thay món cùng loại; váy liền và quần không mặc chung. */
export function putOn(outfit: string[], id: string) {
  const kind = WEAR[id].kind, clash = (k: Kind) => k === kind || (k !== "feet" && kind !== "feet");
  return [...outfit.filter((x) => !(x.startsWith("wear_") && WEAR[x.slice(5)] && clash(WEAR[x.slice(5)].kind))), code(id)];
}
/** Bỏ váy liền ra để thấy áo, dùng ở cảnh thử áo của chương 2. */
export const noDress = (outfit: string[]) => { const d = worn(outfit, "dress"); return d ? takeOff(outfit, d) : outfit; };

const W = "#fffaf2", G = "#ffd98a", K = "#4a3b48", FLAT: V3 = [Math.PI / 2, 0, 0];
export interface Gown { color: string; /** hở vai: tay và vai lộ da */ bare?: boolean; parts: Part[] }
const belt = (c: string): Part => [ring(0.208, 0.02, 28), c, [0, 0.555, 0], FLAT];
const flare = (r: number, hem: number, mid = 0.8): number[][] => [[0.19, 0.58], [0.215, 0.53], [r * mid, (hem + 0.53) / 2], [r, hem], [r - 0.025, hem - 0.015], [0.19, 0.36]];
const at = (a: number, r: number, y: number): V3 => [Math.sin(a) * r, y, Math.cos(a) * r];

export const GOWNS: Record<string, () => Gown> = {
  dress: () => ({ color: "#f2607d", parts: [[lathe(flare(0.43, 0.23), 30), "#f2607d"], [ring(0.418, 0.02, 32), W, [0, 0.24, 0], FLAT], belt(W), [ring(0.14, 0.034, 20), W, [0, 0.75, 0], FLAT]] }),
  office_dress: () => ({ color: "#4f5f86", parts: [
    [lathe([[0.19, 0.58], [0.215, 0.53], [0.265, 0.4], [0.27, 0.2], [0.25, 0.185], [0.2, 0.34]], 28), "#4f5f86"], belt(K), [rbox(0.06, 0.05, 0.03, 0.01), G, [0, 0.555, 0.222]],
    ...[-1, 1].map((s): Part => [rbox(0.07, 0.17, 0.02, 0.01), W, [s * 0.05, 0.7, 0.172], [-0.22, 0, s * 0.42]]),
  ] }),
  floral_dress: () => ({ color: "#fff1c9", parts: [
    [lathe(flare(0.43, 0.22), 30), "#fff1c9"], belt("#7bb07a"), [ring(0.42, 0.016, 32), "#ffd98a", [0, 0.23, 0], FLAT],
    ...[...Array(26).keys()].map((i): Part => { const row = i % 2, y = row ? 0.3 : 0.42, r = row ? 0.396 : 0.32; return [ball(0.032, 8, 6), ["#f2607d", "#8fb4ea", "#7bb07a"][i % 3], at((i / 26) * Math.PI * 2, r, y), [0, (i / 26) * Math.PI * 2, 0], [1, 1, 0.4]]; }),
    ...[-0.08, 0.02, 0.09].map((x, i): Part => [ball(0.024, 8, 6), ["#8fb4ea", "#f2607d", "#7bb07a"][i], [x, 0.64 + i * 0.03, 0.172], [0, 0, 0], [1, 1, 0.4]]),
  ] }),
  strappy_dress: () => ({ color: "#8fcfae", bare: true, parts: [
    [lathe([[0.02, 0.32], [0.257, 0.34], [0.197, 0.6], [0.172, 0.69], [0.02, 0.7]], 26), "#8fcfae"], [lathe(flare(0.36, 0.23), 30), "#8fcfae"], belt("#4f9b7c"),
    ...[-1, 1].map((s): Part => [rbox(0.034, 0.14, 0.022, 0.008), "#4f9b7c", [s * 0.09, 0.735, 0.13], [-0.42, 0, 0]]),
  ] }),
  silk_dress: () => ({ color: "#d9b3ea", parts: [
    [lathe(flare(0.36, 0.12, 0.76), 30), "#d9b3ea"], belt("#b98fd0"),
    ...[...Array(12).keys()].map((i): Part => { const a = (i / 12) * Math.PI * 2; return [caps(0.013, 0.26), "#f1dcf8", at(a, 0.305, 0.31), [Math.cos(a) * -0.27, 0, Math.sin(a) * 0.27]]; }),
  ] }),
};

/** Phần quần quanh hông, và phần trên mỗi chân (gốc ở khớp hông). */
export const PANTS: Record<string, { hip: Part[]; leg: Part[] }> = {
  jeans: {
    hip: [[lathe([[0.02, 0.25], [0.2, 0.26], [0.262, 0.33], [0.262, 0.4], [0.235, 0.41]], 26), "#46618f"], [ball(0.018, 8, 6), G, [0, 0.38, 0.262]]],
    leg: [[cyl(0.095, 0.088, 0.24, 16), "#46618f", [0, -0.1, 0]], [cyl(0.095, 0.095, 0.045, 16), "#8fa9cf", [0, -0.2, 0]]],
  },
  shorts: {
    hip: [[lathe([[0.02, 0.25], [0.2, 0.26], [0.262, 0.33], [0.262, 0.4], [0.235, 0.41]], 26), "#7fa9d8"], [ball(0.018, 8, 6), G, [0, 0.38, 0.262]]],
    leg: [[cyl(0.105, 0.112, 0.12, 16), "#7fa9d8", [0, -0.05, 0]], [cyl(0.117, 0.117, 0.035, 16), "#a9c8ea", [0, -0.11, 0]]],
  },
};

/** Một chiếc trong đôi giày trên kệ, đặt vào bàn chân. */
export function feet(id: string, skin: string): Part[] {
  const pair = goods(id), one = pair.slice(pair.length / 2);
  return [
    ...(id === "slippers" ? [[ball(0.08), skin, [0, -0.255, 0.05], [0, 0, 0], [0.85, 0.55, 1.45]] as Part] : []),
    ...one.map(([g, c, t = [0, 0, 0], r, s]): Part => [g, c, [t[0] - 0.14, t[1] - 0.33, t[2] + 0.025], r, s]),
  ];
}
