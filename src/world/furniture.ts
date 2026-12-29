import type * as THREE from "three";
import { ball, box, caps, cyl, lathe, mix, put, rbox, ring, type Part, type V3 } from "./kit";

/* Đồ gia dụng của chương 6, dùng chung cho tiệm và căn phòng. Gốc tọa độ nằm trên sàn. */

type O = THREE.Object3D;
export type Item = "lamp" | "rug" | "blanket" | "dog_bed";
export const ITEMS: Item[] = ["lamp", "rug", "blanket", "dog_bed"];
/** nửa bề ngang, nửa bề sâu khi chưa xoay */
export const SIZE: Record<Item, [number, number]> = { lamp: [0.3, 0.3], rug: [1.35, 0.95], blanket: [0.95, 0.85], dog_bed: [0.7, 0.55] };

/** Đèn đứng. Phần chụp để riêng một lưới trong phòng nên trả về cả danh sách khối. */
export const lampParts: Part[] = [
  [cyl(0.24, 0.28, 0.07, 28), "#c98f62", [0, 0.035, 0]],
  [cyl(0.035, 0.035, 1.3, 12), "#c98f62", [0, 0.7, 0]],
  [ball(0.05, 12, 10), "#ffd257", [0, 1.32, 0]],
  [lathe([[0.36, 0], [0.37, 0.03], [0.22, 0.42], [0.2, 0.42], [0.34, 0.03], [0.34, 0]], 30), "#ffd98a", [0, 1.2, 0]],
  [ring(0.36, 0.022, 32), "#f2a93b", [0, 1.21, 0], [Math.PI / 2, 0, 0]],
  [ring(0.21, 0.018, 28), "#f2a93b", [0, 1.61, 0], [Math.PI / 2, 0, 0]],
];
const rugParts: Part[] = [
  [rbox(2.7, 0.04, 1.9, 0.02), "#e8736f", [0, 0.022, 0]],
  [rbox(2.4, 0.044, 1.6, 0.02), "#fff1df", [0, 0.026, 0]],
  [rbox(2.16, 0.048, 1.36, 0.02), "#5fb0a6", [0, 0.03, 0]],
  ...[-0.7, 0, 0.7].map((x): Part => [cyl(0.24, 0.24, 0.05, 28), "#ffd98a", [x, 0.034, 0]]),
  ...[-0.7, 0, 0.7].map((x): Part => [cyl(0.12, 0.12, 0.054, 20), "#e8736f", [x, 0.036, 0]]),
  ...[-1, 1].flatMap((s) => [...Array(9).keys()].map((i): Part => [caps(0.02, 0.08), "#fff1df", [s * 1.38, 0.02, -0.8 + i * 0.2], [0, 0, Math.PI / 2]])),
];
const blanketParts = (y: number): Part[] => [
  [rbox(1.98, 0.16, 1.7, 0.07), "#8fb4ea", [0, y, 0]],
  [rbox(2.0, 0.17, 0.34, 0.07), "#fff6e8", [0, y + 0.015, -0.72]],
  ...[-1, 1].map((s): Part => [rbox(0.1, 0.42, 1.68, 0.04), "#8fb4ea", [s * 0.98, y - 0.16, 0]]),
  ...[...Array(8).keys()].map((i): Part => [ball(0.075, 12, 8), i % 2 ? "#ffd98a" : "#fff6e8", [-0.66 + (i % 4) * 0.44, y + 0.08, i < 4 ? -0.18 : 0.38], [0, 0, 0], [1, 0.28, 1]]),
];
const foldedParts: Part[] = [
  ...[0, 1, 2].map((i): Part => [rbox(0.86, 0.13, 0.6, 0.06), i % 2 ? "#a9c8f2" : "#8fb4ea", [0, 0.075 + i * 0.13, 0]]),
  [rbox(0.2, 0.42, 0.63, 0.04), "#ffd98a", [0, 0.2, 0]],
];
const dogBedParts: Part[] = [
  [ring(0.5, 0.17, 34), "#d98f6a", [0, 0.16, 0], [Math.PI / 2, 0, 0], [1.12, 0.86, 1]],
  [cyl(0.5, 0.5, 0.12, 34), "#fff1df", [0, 0.1, 0], [0, 0, 0], [1.12, 1, 0.86]],
  // dấu chân ở mép trước
  [ball(0.07, 12, 8), "#fff6e8", [0, 0.2, 0.58], [0, 0, 0], [1.2, 0.9, 0.4]],
  ...[-0.1, 0, 0.1].map((x): Part => [ball(0.032, 10, 8), "#fff6e8", [x, 0.29 - Math.abs(x) * 0.25, 0.575], [0, 0, 0], [1, 1, 0.5]]),
];

const PARTS: Record<Item, () => Part[]> = { lamp: () => lampParts, rug: () => rugParts, blanket: () => blanketParts(0.74), dog_bed: () => dogBedParts };
// các khối bị bake() dùng lại nhiều lần nên phải nhân bản
const copy = (ps: Part[]): Part[] => ps.map((p) => [p[0].clone(), ...p.slice(1)] as unknown as Part);
/** Món đồ như khi bày trong phòng; chăn đã trải ở độ cao mặt giường. */
export const furnish = (parent: O, id: Item, mat?: THREE.Material) => put(parent, id, copy(PARTS[id]()), [0, 0, 0], id === "rug" ? 2 : 3, mat);
/** Món đồ như khi bày bán: chăn gấp gọn. */
export const goodsOf = (parent: O, id: Item, pos: V3, mat?: THREE.Material, s = 1) => {
  const m = put(parent, id, copy(id === "blanket" ? foldedParts : PARTS[id]()), pos, 3, mat);
  m.scale.setScalar(s);
  return m;
};

/** Giường đơn, đầu giường quay về phía bắc. */
export const bed = (parent: O, mat: THREE.Material) => put(parent, "bed", [
  [rbox(2, 0.34, 3, 0.08), "#c98f62", [0, 0.34, 0]],
  ...[-0.85, 0.85].flatMap((x) => [-1.35, 1.35].map((z): Part => [cyl(0.08, 0.07, 0.24, 12), "#a9714b", [x, 0.12, z]])),
  [rbox(2.1, 1.25, 0.16, 0.12), "#c98f62", [0, 0.8, -1.48]],
  [rbox(1.7, 0.8, 0.18, 0.1), "#e0b07f", [0, 0.88, -1.46]],
  [rbox(2.04, 0.6, 0.14, 0.1), "#c98f62", [0, 0.42, 1.48]],
  [rbox(1.86, 0.24, 2.8, 0.1), "#fffaf2", [0, 0.6, 0]],
  [rbox(1.24, 0.24, 0.6, 0.12), "#ffd9e0", [0, 0.8, -1.02], [-0.14, 0, 0]],
], [0, 0, 0], 3, mat);

export const wardrobe = (parent: O, mat: THREE.Material) => put(parent, "wardrobe", [
  [rbox(1.8, 2.3, 0.86, 0.08), "#c98f62", [0, 1.25, 0]],
  [rbox(1.96, 0.16, 1, 0.06), "#a9714b", [0, 2.42, 0]],
  ...[-0.42, 0.42].flatMap((x): Part[] => [
    [rbox(0.78, 1.5, 0.06, 0.05), "#e0b07f", [x, 1.5, 0.43]], [rbox(0.54, 1.2, 0.07, 0.05), "#ecc79a", [x, 1.5, 0.44]],
    [ball(0.05, 12, 10), "#ffd257", [x > 0 ? 0.12 : -0.12, 1.4, 0.5]],
  ]),
  [rbox(1.62, 0.44, 0.06, 0.05), "#e0b07f", [0, 0.44, 0.43]],
  ...[-0.3, 0.3].map((x): Part => [ball(0.05, 12, 10), "#ffd257", [x, 0.44, 0.49]]),
  ...[-0.76, 0.76].flatMap((x) => [-0.32, 0.32].map((z): Part => [cyl(0.07, 0.06, 0.14, 12), "#a9714b", [x, 0.07, z]])),
], [0, 0, 0], 3, mat);

export const table = (parent: O, pos: V3) => put(parent, "table", [
  [rbox(1.7, 0.09, 1.1, 0.04), "#e0b07f", [0, 0.8, 0]], [rbox(1.5, 0.14, 0.9, 0.04), "#c98f62", [0, 0.7, 0]],
  ...[-0.7, 0.7].flatMap((x) => [-0.42, 0.42].map((z): Part => [cyl(0.055, 0.04, 0.66, 12), "#c98f62", [x, 0.33, z]])),
], pos);
export const chair = (parent: O, pos: V3, ry: number) => {
  const m = put(parent, "chair", [
    [rbox(0.56, 0.08, 0.54, 0.04), "#f2607d", [0, 0.47, 0]], [rbox(0.54, 0.5, 0.07, 0.05), "#c98f62", [0, 0.86, -0.25]],
    ...[-0.22, 0.22].flatMap((x) => [-0.21, 0.21].map((z): Part => [cyl(0.035, 0.03, 0.44, 10), "#c98f62", [x, 0.22, z]])),
  ], pos);
  m.rotation.y = ry;
  return m;
};

/** Tấm ảnh cũ nằm trên sàn hoặc treo tường: người áo be, khăn đỏ, bế cục bông vàng, mặt đã phai. Mặt ảnh hướng về +z. */
export const photoParts = (s = 1): Part[] => ([
  [box(0.5, 0.62, 0.016), "#fffaf0", [0, 0, 0]],
  [box(0.42, 0.46, 0.018), "#cfe3dc", [0, 0.05, 0.001]],
  [ball(0.12, 18, 12), "#dcc3a1", [0, -0.09, 0.008], [0, 0, 0], [1.05, 1, 0.08]],
  [ball(0.1, 18, 12), "#2b2430", [0, 0.1, 0.008], [0, 0, 0], [1.05, 1.15, 0.08]],
  [ball(0.074, 18, 12), "#f1e9dd", [0, 0.09, 0.012], [0, 0, 0], [1, 1.05, 0.1]],
  [rbox(0.19, 0.045, 0.02, 0.01), "#d8343f", [0, 0, 0.012]],
  [ball(0.062, 16, 12), "#f3b544", [0.01, -0.08, 0.018], [0, 0, 0], [1.15, 1, 0.12]],
] as Part[]).map(([g, c, p, r, k]) => [g.scale(s, s, s), c, p!.map((v) => v * s) as V3, r, k]);

/** Tủ kính tiệm đồ gia dụng. */
export function homeGoods(g: O) {
  goodsOf(g, "lamp", [-3.8, 0.7, 0.66], undefined, 0.75);
  goodsOf(g, "blanket", [-2.4, 0.7, 0.66]);
  goodsOf(g, "dog_bed", [-1, 0.7, 0.66], undefined, 0.62);
  put(g, "cup", [["#f2607d", 0], ["#7fb2e6", 0.34]].flatMap(([c, x]): Part[] => [[cyl(0.13, 0.1, 0.24, 18), c as string, [x as number, 0.12, 0]], [ring(0.07, 0.022, 16), mix(c as string, "#ffffff", 0.2), [(x as number) + 0.14, 0.13, 0]]]), [0, 0.7, 0.7]);
}
