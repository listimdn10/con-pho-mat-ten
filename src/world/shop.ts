import * as THREE from "three";
import { LOOKS, Npc } from "../actors/cast";
import { ball, box, cyl, fadeMat, grp, lathe, merge, put, rbox, ring, type Part } from "./kit";
import { GOWNS } from "../actors/clothes";
import * as P from "./props";
import { Room } from "./room";

/** Bên trong tiệm dì Hoa. */
export class HoaShop extends Room {
  id = "shop_hoa" as const;
  private pawsMesh: THREE.Mesh;

  constructor(scene: THREE.Scene, still: boolean) {
    super(scene, 5.4, 4.2, { floor: "#e2b98f", plank: "#c99c70", wall: "#fbe3d0", panel: "#7fb9ac" }, 3.2);
    const r = this.fixed, D = this.D;
    put(r, "", [
      [cyl(1.7, 1.7, 0.03, 48), "#f6b8a8", [0, 0.012, 0.9]],
      [cyl(1.4, 1.4, 0.034, 48), "#fff1df", [0, 0.014, 0.9]],
      [rbox(1.7, 0.05, 0.8, 0.03), "#a32f3c", [0, 0.02, D - 0.45]],
    ], [0, 0, 0], 2);

    // quầy và dì Hoa phía sau
    put(r, "", [
      [rbox(3.4, 1, 0.7, 0.08), "#4fa79a", [0, 0.5, -2.1]],
      [rbox(3.6, 0.1, 0.86, 0.05), "#fff6e8", [0, 1.02, -2.1]],
      [rbox(0.5, 0.3, 0.36, 0.05), "#d9705c", [1.2, 1.2, -2.1]],
      [box(0.36, 0.14, 0.02), "#fff6e8", [1.2, 1.26, -1.91]],
    ]);
    for (const x of [-1.4, -0.7, 0, 0.7, 1.4]) this.solids.push([x, -2.1, 0.5]);
    this.npcs = [new Npc(this.root, LOOKS.hoa, "hoa", 0, -3, 0, 2.25, "idle_hoa", still, 1.1)];
    this.npcs[0].body.g.position.y = 0.36; // đứng trên bục sau quầy, kẻo chỉ thấy mỗi đỉnh đầu
    put(r, "", [[rbox(3.4, 0.36, 0.8, 0.04), "#c98f62", [0, 0.18, -3]]]);

    // giá treo áo quần bên trái
    const rack: Part[] = [[cyl(0.035, 0.035, 3.6, 10), "#4a6272", [0, 1.75, 0], [Math.PI / 2, 0, 0]]];
    for (const z of [-1.75, 1.75]) rack.push([cyl(0.04, 0.04, 1.75, 10), "#4a6272", [0, 0.88, z]], [rbox(0.7, 0.06, 0.12, 0.03), "#4a6272", [0, 0.03, z]]);
    put(r, "", rack, [-4.4, 0, -0.6]);
    const hang = (z: number) => { const g = grp(r, -4.4, 1.26, z); g.rotation.y = Math.PI / 2 - 0.35; return g; };
    P.shirt(hang(-2), "#fff4e8", [0, 0, 0]);
    P.shirt(hang(-1.2), "#ffe08a", [0, 0, 0]);
    P.shirt(hang(-0.4), "#8fc3e8", [0, 0, 0]);
    P.pants(hang(0.4), "#5b72c0", [0, 0, 0]);
    P.pants(hang(1), "#6b5a7a", [0, 0, 0]);
    this.solids.push([-4.4, -2, 0.5], [-4.4, -1.2, 0.5], [-4.4, -0.4, 0.5], [-4.4, 0.4, 0.5], [-4.4, 1, 0.5]);

    // gương đứng và mũ
    put(r, "mirror", [
      [rbox(0.95, 1.9, 0.1, 0.12), "#ffd98a", [0, 1.02, 0]],
      [rbox(0.76, 1.68, 0.06, 0.05), "#d5f0f7", [0, 1.02, 0.06]],
      [box(0.6, 0.06, 0.6), "#c98f62", [0, 0.03, -0.1]],
    ], [-3.2, 0, -3.3]).rotation.y = 0.5;
    this.solids.push([-3.2, -3.3, 0.55]);
    put(r, "hat", [
      [cyl(0.03, 0.05, 1.3, 10), "#a9714b", [0, 0.65, 0]],
      [cyl(0.26, 0.28, 0.05, 20), "#a9714b", [0, 0.03, 0]],
      [cyl(0.36, 0.36, 0.04, 24), "#ffd257", [0, 1.32, 0]],
      [ball(0.21), "#ffd257", [0, 1.36, 0], [0, 0, 0], [1, 0.85, 1]],
      [ring(0.21, 0.03), "#e84f6e", [0, 1.38, 0], [Math.PI / 2, 0, 0]],
    ], [2.32, 0, -3.5]);
    this.solids.push([2.32, -3.5, 0.3]);

    // bục nhỏ cạnh thảm: chiếc giày còn lại nằm một mình
    put(r, "", [
      [cyl(0.34, 0.4, 0.62, 28), "#c98f62", [0, 0.31, 0]],
      [cyl(0.44, 0.44, 0.07, 32), "#fff1df", [0, 0.655, 0]],
    ], [2.5, 0, 0.1]);
    this.solids.push([2.5, 0.1, 0.6]);
    // dây đèn và cờ nhỏ dọc tường sau
    const deco: Part[] = [];
    for (const [x0, x1] of [[-5.3, -1.7], [-1.7, 1.9], [1.9, 5.3], [5.3, 8.5]]) for (let i = 0; i <= 9; i++) {
      const k = i / 9, x = x0 + (x1 - x0) * k, y = 3.3 - Math.sin(k * Math.PI) * 0.36;
      deco.push(i % 2 ? [new THREE.ConeGeometry(0.11, 0.2, 3), ["#f2607d", "#ffd257", "#4fa79a", "#8fb4ea"][(i >> 1) % 4], [x, y - 0.1, -D + 0.08], [Math.PI, Math.PI / 6, 0], [1, 1, 0.3]] : [ball(0.06, 12, 8), "#fff3c4", [x, y - 0.03, -D + 0.1]]);
    }
    put(r, "", deco, [0, 0, 0], 0);
    merge(r, this.tone);
    this.stock("shop_hoa", "#7fb9ac", "#f6b8a8", 5.2, 5.65);
    this.dummy("floral_dress", -2.9, -0.7, 0.45);
    this.dummy("dress", 3.8, 1.9, -0.6);

    const shoeMat = fadeMat(0), g = grp(this.root, 2.5, 0.69, 0.1);
    g.rotation.y = -0.6;
    const m = P.oneShoe(g, [0, 0, 0], shoeMat);
    m.scale.setScalar(1.35);
    m.userData.thing = "shoe_left";
    this.things = [{ id: "shoe_left", word: "shoe", zone: "shop_hoa", x: 2.5, z: 0.1, r: 0.75, h: 1.5, mats: [shoeMat], on: false, t: 0 }];

    this.pawsMesh = P.paws(this.root, [[1.9, 0.5], [1.5, 1.5], [0.7, 2.6], [0.1, D - 0.5]]);
    this.pawsMesh.visible = false;
  }

  /** Ma-nơ-canh mặc váy; bấm vào thì thử được như trên kệ. */
  private dummy(id: string, x: number, z: number, ry: number) {
    const wood = "#e9c9a4", { color, bare, parts } = GOWNS[id]();
    const m = put(this.root, id, [
      [cyl(0.3, 0.34, 0.06, 26), "#a9714b", [0, 0.03, 0]], [cyl(0.03, 0.03, 0.5, 10), "#a9714b", [0, 0.3, 0]],
      ...([
        [lathe([[0.02, 0.3], [0.24, 0.3], [0.25, 0.36], [0.19, 0.6], [0.15, 0.76], [0.02, 0.8]], 22), bare ? wood : color],
        [cyl(0.055, 0.07, 0.14, 14), wood, [0, 0.84, 0]], [ball(0.075), "#a9714b", [0, 0.94, 0]], ...parts,
      ] as Part[]).map(([g, c, t = [0, 0, 0], q, s = 1]): Part => [g, c, [t[0] * 1.35, t[1] * 1.35 + 0.1, t[2] * 1.35], q, typeof s === "number" ? s * 1.35 : [s[0] * 1.35, s[1] * 1.35, s[2] * 1.35]]),
    ], [x, 0, z], 3, this.tone);
    m.rotation.y = ry;
    m.userData.thing = "cabinet";
    this.solids.push([x, z, 0.4]);
  }

  paws(on: boolean) { this.pawsMesh.visible = on; }
}
