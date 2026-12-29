import * as THREE from "three";
import { LOOKS, Npc } from "../actors/cast";
import { colorThing, fadeThings, type Area, type Door, type Thing } from "./area";
import { ball, box, cyl, fadeMat, grp, merge, put, rbox, ring, type Part } from "./kit";
import * as P from "./props";

const W = 5.4, D = 4.2; // nửa chiều rộng, nửa chiều sâu

/** Bên trong tiệm dì Hoa. Tường chỉ thấy từ phía trong, nên camera đứng ngoài vẫn nhìn vào được. */
export class HoaShop implements Area {
  id = "shop_hoa" as const;
  root = new THREE.Group();
  ground: THREE.Mesh;
  things: Thing[] = [];
  npcs: Npc[];
  doors: Door[] = [{ door: true, to: "town", x: 0, z: D - 0.3, r: 0 }];
  entry: [number, number] = [0, D - 1.5];
  private pawsMesh: THREE.Mesh;
  private solids: [number, number, number][] = [];

  constructor(scene: THREE.Scene, still: boolean) {
    scene.add(this.root);
    const mat = fadeMat(1), wall = fadeMat(1, { side: THREE.FrontSide }), r = grp(this.root);
    this.ground = put(this.root, "", [[box(W * 2, 0.1, D * 2), "#e2b98f", [0, -0.05, 0]]], [0, 0, 0], 2);
    const side = (w: number, x: number, z: number, ry: number) =>
      put(this.root, "", [
        [new THREE.PlaneGeometry(w, 3.6), "#fbe3d0", [0, 1.8, 0]],
        [new THREE.PlaneGeometry(w, 0.9), "#7fb9ac", [0, 0.45, 0.01]],
        [new THREE.PlaneGeometry(w, 0.09), "#fff6e8", [0, 0.93, 0.02]],
        [new THREE.PlaneGeometry(w, 0.16), "#fff6e8", [0, 3.5, 0.02]],
      ], [x, 0, z], 2, wall).rotation.set(0, ry, 0);
    side(W * 2, 0, -D, 0);
    side(D * 2, -W, 0, Math.PI / 2);
    side(D * 2, W, 0, -Math.PI / 2);
    side(W * 2, 0, D, Math.PI);
    const planks: Part[] = [];
    for (let i = 1; i < 14; i++) planks.push([box(0.02, 0.012, D * 2), "#c99c70", [-W + i * ((W * 2) / 14), 0.004, 0]]);
    put(r, "", planks, [0, 0, 0], 2);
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
    this.npcs = [new Npc(this.root, LOOKS.hoa, "hoa", 0, -3, 0, 1.9, "idle_hoa", still, 1.1)];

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
    ], [2.9, 0, -3.3]);
    this.solids.push([2.9, -3.3, 0.35]);

    // kệ giày bên phải: chiếc giày còn lại nằm ở ngăn giữa, một mình
    const shelf: Part[] = [[rbox(0.1, 1.9, 3.4, 0.04), "#c98f62", [0.32, 0.95, 0]]];
    for (const y of [0.12, 0.72, 1.32]) shelf.push([rbox(0.7, 0.07, 3.4, 0.03), "#dda87a", [0, y, 0]]);
    for (const z of [-1.7, 1.7]) shelf.push([rbox(0.7, 1.9, 0.08, 0.03), "#c98f62", [0, 0.95, z]]);
    put(r, "", shelf, [4.8, 0, -0.4]);
    const on = (y: number, z: number) => { const g = grp(r, 4.7, y, z); g.rotation.y = -Math.PI / 2; return g; };
    P.sneakers(on(1.36, -1.4), [0, 0, 0]);
    P.slippers(on(1.36, 0.4), [0, 0, 0]);
    P.slippers(on(0.16, -1.2), [0, 0, 0]);
    P.sneakers(on(0.16, 0.5), [0, 0, 0]);
    this.solids.push([4.8, -1.7, 0.6], [4.8, -0.9, 0.6], [4.8, -0.1, 0.6], [4.8, 0.8, 0.6]);
    merge(r, mat);

    const shoeMat = fadeMat(0), g = grp(this.root, 4.62, 0.76, -0.4);
    g.rotation.y = -Math.PI / 2;
    const m = P.oneShoe(g, [0, 0, 0], shoeMat);
    m.scale.setScalar(1.35);
    m.userData.thing = "shoe_left";
    this.things = [{ id: "shoe_left", word: "shoe", zone: "shop_hoa", x: 4.62, z: -0.4, r: 0.75, h: 1.5, mats: [shoeMat], on: false, t: 0 }];

    this.pawsMesh = P.paws(this.root, [[3.9, -0.3], [2.6, 0.9], [1, 2.3], [0.1, D - 0.5]]);
    this.pawsMesh.visible = false;
  }

  paws(on: boolean) { this.pawsMesh.visible = on; }
  zone() { return "shop_hoa" as const; }
  free(x: number, z: number, pad = 0.38) {
    return Math.abs(x) < W - 0.45 && z > -D + 0.5 && z < D - 0.4 && !(z < -1.4 && Math.abs(x) < 2.5) && this.solids.every((c) => Math.hypot(x - c[0], z - c[1]) > c[2] + pad);
  }
  clamp(cam: THREE.Vector3) { cam.y = Math.min(cam.y, 5.5); }
  color(id: string, instant = false) { colorThing(this.things.find((t) => t.id === id), instant); }
  update(dt: number) { fadeThings(this.things, dt); }
  dispose() {
    this.root.removeFromParent();
    const mats = new Set<THREE.Material>();
    this.root.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); mats.add(o.material as THREE.Material); } });
    // vật liệu dùng chung (MAT) sẽ tự được nạp lại khi cần
    mats.forEach((m) => m.dispose());
  }
}
