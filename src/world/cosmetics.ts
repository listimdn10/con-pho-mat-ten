import * as THREE from "three";
import { LOOKS, Npc, linhLook } from "../actors/cast";
import { ball, box, caps, cyl, fadeMat, merge, put, rbox, ring, type Part } from "./kit";
import * as P from "./props";
import { Room } from "./room";

/** chỗ Linh đứng thử son */
export const LINH: [number, number] = [-1.4, 0.5];

/** Tiệm son và trang sức, phía nam tiệm dì Hoa. */
export class SonShop extends Room {
  id = "shop_son" as const;
  linh: Npc;

  constructor(scene: THREE.Scene, still: boolean) {
    super(scene, 5.4, 4.2, { floor: "#e6c3b4", plank: "#cfa595", wall: "#fbe6ee", panel: "#b794dc" }, 4.9);
    const r = this.fixed, D = this.D, gold = "#ffd98a", wood = "#a77bd0";
    put(r, "", [
      [cyl(1.7, 1.7, 0.03, 48), "#d9c2f0", [0, 0.012, 0.7]],
      [cyl(1.4, 1.4, 0.034, 48), "#fff1f5", [0, 0.014, 0.7]],
      [rbox(1.7, 0.05, 0.8, 0.03), "#7a55a8", [0, 0.02, D - 0.45]],
    ], [0, 0, 0], 2);

    // quầy: nước hoa, dây chuyền, nhẫn
    put(r, "", [
      [rbox(3.6, 1, 0.7, 0.08), wood, [0, 0.5, -2.1]], [rbox(3.8, 0.1, 0.86, 0.05), "#fff6e8", [0, 1.02, -2.1]],
      ...[-1.2, 0, 1.2].map((x): Part => [rbox(1, 0.62, 0.06, 0.05), "#c9a8ea", [x, 0.5, -1.74]]),
    ]);
    for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) this.solids.push([x, -2.1, 0.5]);
    put(r, "perfume", [["#ffb9c8", -0.16, 0.2], ["#a9dcef", 0.1, 0.26], ["#ffe08a", 0.34, 0.17]].flatMap(([c, x, h]): Part[] => [
      [rbox(0.19, h as number, 0.14, 0.05), c as string, [x as number, (h as number) / 2, 0]], [cyl(0.035, 0.035, 0.06, 10), gold, [x as number, (h as number) + 0.03, 0]], [ball(0.05, 12, 10), gold, [x as number, (h as number) + 0.09, 0]],
    ]), [-1.35, 1.07, -2]);
    put(r, "necklace", [
      [ball(0.2, 18, 14), "#7a55a8", [0, 0.2, 0], [0, 0, 0], [1, 1.15, 0.6]], [cyl(0.07, 0.09, 0.16, 14), "#7a55a8", [0, 0.44, 0]], [cyl(0.16, 0.18, 0.04, 18), gold, [0, 0.02, 0]],
      [ring(0.15, 0.018, 26, Math.PI), gold, [0, 0.36, 0.1], [-0.25, 0, Math.PI]], [ball(0.05, 12, 10), "#e8453c", [0, 0.2, 0.15]],
    ], [0.45, 1.07, -2]);
    put(r, "ring", [
      [rbox(0.36, 0.1, 0.24, 0.04), "#fce0da", [0, 0.05, 0]],
      ...[-0.09, 0.09].flatMap((x, i): Part[] => [[ring(0.06, 0.014, 20), gold, [x, 0.14, 0]], [ball(0.032, 8, 6), i ? "#8fc3e8" : "#f2607d", [x, 0.215, 0]]]),
    ], [1.3, 1.07, -1.95]);
    this.linh = new Npc(this.root, linhLook([]), "linh", LINH[0], LINH[1], 0.5, 1.95, "idle_linh_shop", still);
    this.npcs = [new Npc(this.root, LOOKS.seller_son, "seller_son", 0, -3, 0, 1.95, "idle_son", still), this.linh];

    // bàn trang điểm và gương tròn ở góc trái
    put(r, "table", [[rbox(1.5, 0.08, 0.7, 0.04), "#fff6e8", [0, 0.8, 0]], [rbox(1.3, 0.18, 0.56, 0.04), "#d9c2f0", [0, 0.68, 0]], ...[-0.62, 0.62].map((x): Part => [cyl(0.04, 0.03, 0.62, 10), gold, [x, 0.31, 0]])], [-3.6, 0, -3.4]);
    put(r, "mirror", [
      [cyl(0.62, 0.62, 0.08, 40), gold, [0, 1.62, 0], [Math.PI / 2, 0, 0]], [cyl(0.54, 0.54, 0.1, 40), "#d5f0f7", [0, 1.62, 0.01], [Math.PI / 2, 0, 0]], [cyl(0.05, 0.05, 0.3, 10), gold, [0, 0.95, 0]],
      ...[...Array(9).keys()].map((i): Part => [ball(0.055, 10, 8), "#fff3c4", [Math.cos((i / 8) * Math.PI) * 0.62, 1.62 + Math.sin((i / 8) * Math.PI) * 0.62, 0.07]]),
    ], [-3.6, 0, -3.55]);
    this.solids.push([-4, -3.4, 0.5], [-3.2, -3.4, 0.5]);
    put(r, "chair", [[cyl(0.3, 0.3, 0.14, 24), "#f2607d", [0, 0.48, 0]], [cyl(0.05, 0.05, 0.42, 10), gold, [0, 0.22, 0]], [cyl(0.22, 0.24, 0.05, 20), gold, [0, 0.03, 0]]], [-3.6, 0, -2.5]);
    this.solids.push([-3.6, -2.5, 0.32]);
    put(r, "pot", [[cyl(0.24, 0.18, 0.34, 18), "#fff6e8", [0, 0.17, 0]], ...[0, 1, 2, 3, 4, 5, 6].map((i): Part => [ball(0.15, 10, 8), i % 2 ? "#ffb9c8" : "#8ccf74", [Math.cos(i) * 0.14, 0.44 + (i % 3) * 0.13, Math.sin(i) * 0.14]])], [4.7, 0, -3.5]);
    this.solids.push([4.7, -3.5, 0.3]);

    // ba bục trưng bày: son bên trái, bông tai và nơ bên phải
    const plinth = (x: number, z: number) => {
      put(r, "", [[cyl(0.52, 0.56, 0.72, 32), "#fff6e8", [0, 0.36, 0]], [cyl(0.58, 0.58, 0.07, 32), wood, [0, 0.74, 0]], [ring(0.54, 0.03, 32), gold, [0, 0.12, 0], [Math.PI / 2, 0, 0]]], [x, 0, z]);
      this.solids.push([x, z, 0.58]);
    };
    const show = (id: string, x: number, z: number, h: number, parts: Part[], ry: number) => {
      plinth(x, z);
      const mat = fadeMat(0), m = put(this.root, id, parts, [x, 0.78, z], 3, mat);
      m.rotation.y = ry;
      m.userData.thing = id;
      this.things.push({ id, word: id, zone: "shop_son", x, z, r: 0.62, h, mats: [mat], on: false, t: 0 });
    };
    show("lipstick", -3.9, 0.3, 1.8, [["#ff7a5c", -0.27, 0.05], ["#e8453c", 0, 0.16], ["#f2607d", 0.27, 0.05]].flatMap(([c, x, up]): Part[] => {
      const X = x as number, y = up as number;
      return [[cyl(0.12, 0.13, 0.34, 20), "#7a55a8", [X, 0.17, 0]], [cyl(0.1, 0.1, 0.12 + y, 20), gold, [X, 0.38 + y / 2, 0]], [cyl(0.075, 0.075, 0.2, 18), c as string, [X, 0.52 + y, 0]], [ball(0.075, 16, 12), c as string, [X, 0.62 + y, 0], [0.5, 0, 0], [1, 1, 1]]];
    }), 1.2);
    show("earring", 3.9, -0.9, 1.9, [
      [rbox(0.86, 0.74, 0.08, 0.06), "#b794dc", [0, 0.42, -0.08], [-0.12, 0, 0]], [cyl(0.24, 0.26, 0.05, 20), gold, [0, 0.03, 0]],
      ...[-0.2, 0.2].flatMap((x): Part[] => [[ball(0.05, 12, 10), gold, [x, 0.64, 0]], [ring(0.12, 0.03, 28), gold, [x, 0.46, 0.04]], [ball(0.055, 12, 10), "#f2607d", [x, 0.3, 0.05]]]),
    ], -1.2);
    show("bow", 3.7, 1.5, 1.7, [
      [cyl(0.05, 0.05, 0.3, 10), gold, [0, 0.15, 0]], [cyl(0.24, 0.26, 0.05, 20), gold, [0, 0.03, 0]], ...P.bowParts([0, 0.5, 0], 1.25),
    ], -1.9);
    for (const x of [-2.6, 0, 2.6]) put(r, "", [[caps(0.05, 0.1), gold, [x, 3.1, -D + 0.2]], [ball(0.13, 14, 10), "#fff3c4", [x, 2.92, -D + 0.26]]]);
    put(r, "", [[box(5.2, 0.05, 0.3), "#c9a8ea", [0, 2.1, -D + 0.17]], ...[...Array(11).keys()].map((i): Part => [i % 3 ? cyl(0.07, 0.08, 0.24, 14) : rbox(0.18, 0.2, 0.12, 0.04), ["#f2607d", "#ffe08a", "#a9dcef", "#e8453c"][i % 4], [-2.3 + i * 0.46, 2.25, -D + 0.17]])]);
    merge(r, this.tone);
    this.stock("shop_son", "#b794dc", "#d9c2f0");
  }
}
