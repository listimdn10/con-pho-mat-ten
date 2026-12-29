import * as THREE from "three";
import { LOOKS, Npc } from "../actors/cast";
import { ball, box, caps, cyl, fadeMat, grp, merge, put, rbox, ring, type Part } from "./kit";
import * as P from "./props";
import { Room } from "./room";

/** chỗ trống cạnh cửa sổ: [x, z] của ghế */
export const SEAT: [number, number] = [4.5, 0.6];
const W = 6.2, D = 4.8;

/** Lớp học. Bảng ở tường phía bắc, cửa sổ ở tường phía đông. */
export class Classroom extends Room {
  id = "school" as const;
  private box: THREE.Group;

  constructor(scene: THREE.Scene, still: boolean) {
    super(scene, W, D, { floor: "#dcb58a", plank: "#c1946a", wall: "#eaf3e6", panel: "#8fbfae" });
    this.counter = false;
    const r = this.fixed;
    put(r, "", [[rbox(1.7, 0.05, 0.8, 0.03), "#5b72c0", [0, 0.02, D - 0.45]]], [0, 0, 0], 2);

    // bảng xanh, phấn và bục giảng
    const chalk: Part[] = [[rbox(5, 1.75, 0.1, 0.05), "#a9714b", [0, 1.95, 0]], [box(4.76, 1.52, 0.1), "#3f7a68", [0, 1.95, 0.02]], [box(4.6, 0.06, 0.18), "#c98f62", [0, 1.1, 0.1]]];
    const line = (x: number, y: number, w: number, rz = 0) => chalk.push([box(w, 0.035, 0.02), "#f4fbf4", [x, y, 0.08], [0, 0, rz]]);
    for (const [i, w] of [1.3, 0.95, 1.15].entries()) line(-1.4, 2.4 - i * 0.28, w);
    chalk.push([ring(0.3, 0.018, 28), "#ffe08a", [1.3, 2.15, 0.08]]); // mặt trời
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; line(1.3 + Math.cos(a) * 0.46, 2.15 + Math.sin(a) * 0.46, 0.16, a); }
    line(0.2, 1.5, 1.6);
    for (const x of [-0.6, -0.4]) chalk.push([caps(0.018, 0.09), x < -0.5 ? "#ffffff" : "#ff9db0", [x, 1.15, 0.13], [0, 0, 1.57]]);
    put(r, "", chalk, [0, 0, -D + 0.08]);
    put(r, "table", [
      [rbox(1.7, 0.08, 0.75, 0.04), "#c98f62", [0, 0.84, 0]], [rbox(1.6, 0.7, 0.08, 0.03), "#dda87a", [0, 0.45, 0.28]],
      ...[-0.75, 0.75].map((x): Part => [rbox(0.08, 0.82, 0.6, 0.03), "#c98f62", [x, 0.41, 0]]),
    ], [-3.6, 0, -3.1]);
    put(r, "apple", [[ball(0.11, 14, 10), "#ef4f45", [0, 0.98, 0]], [cyl(0.015, 0.015, 0.1, 5), "#6b4632", [0, 1.1, 0]]], [-3.1, 0, -3.1]);
    put(r, "book", [[rbox(0.4, 0.07, 0.3, 0.02), "#d9705c", [0, 0.92, 0]], [rbox(0.36, 0.07, 0.27, 0.02), "#5b72c0", [0.02, 0.99, 0], [0, 0.2, 0]]], [-4, 0, -3.1]);
    this.solids.push([-4.1, -3.1, 0.5], [-3.1, -3.1, 0.5], [-1.4, -3.2, 0.45]);
    put(r, "clock", [
      [cyl(0.3, 0.3, 0.07, 28), "#5b72c0", [0, 0, 0], [Math.PI / 2, 0, 0]], [cyl(0.25, 0.25, 0.08, 28), "#fffaf2", [0, 0, 0.01], [Math.PI / 2, 0, 0]],
      [box(0.03, 0.2, 0.02), "#38222b", [0, 0.09, 0.06]], [box(0.03, 0.14, 0.02), "#38222b", [-0.05, -0.04, 0.06], [0, 0, 2.1]],
    ], [3.4, 2.75, -D + 0.1]);

    // bàn học và học sinh, đều quay mặt lên bảng
    const desk = (x: number, z: number) => {
      put(r, "table", [
        [rbox(1.15, 0.07, 0.62, 0.04), "#f0cf9c", [0, 0.74, 0]], [rbox(1, 0.16, 0.5, 0.03), "#dda87a", [0, 0.63, 0]],
        ...[[-0.48, -0.22], [0.48, -0.22], [-0.48, 0.22], [0.48, 0.22]].map(([a, b]): Part => [cyl(0.03, 0.03, 0.62, 8), "#4a6272", [a, 0.31, b]]),
      ], [x, 0, z]);
      put(r, "chair", [
        [rbox(0.52, 0.06, 0.48, 0.04), "#7fb9ac", [0, 0.48, 0]], [rbox(0.5, 0.42, 0.06, 0.05), "#7fb9ac", [0, 0.86, 0.26], [0.1, 0, 0]],
        ...[[-0.2, -0.18], [0.2, -0.18], [-0.2, 0.2], [0.2, 0.2]].map(([a, b]): Part => [cyl(0.025, 0.025, 0.48, 8), "#4a6272", [a, 0.24, b]]),
      ], [x, 0, z + 0.8]);
      this.solids.push([x - 0.3, z, 0.36], [x + 0.3, z, 0.36], [x, z + 0.8, 0.4]);
    };
    const rows: [number, number, string?][] = [[-4.2, -0.2, "pupil_a"], [-2.4, -0.2, "pupil_b"], [2.8, -0.2, "linh"], [SEAT[0], SEAT[1] - 0.8], [-4.2, 2], [-2.4, 2, "pupil_c"]];
    this.npcs = [new Npc(this.root, LOOKS.teacher, "teacher", -1.4, -3.2, 0, 2.05, "idle_teacher", still)];
    for (const [x, z, id] of rows) {
      desk(x, z);
      if (!id) continue;
      const n = new Npc(this.root, LOOKS[id as "linh"], id, x, z + 0.8, Math.PI, 1.95, id === "linh" ? "idle_linh_class" : "idle_pupil", still);
      n.seated = n.happy = true;
      this.npcs.push(n);
      put(r, "book", [[rbox(0.34, 0.03, 0.26, 0.01), ["#f2b13e", "#9b7fc4", "#4f9b8f"][this.npcs.length % 3], [-0.2, 0.79, 0]]], [x, 0, z]);
    }

    // kệ sách và chậu cây ở góc
    const shelf: Part[] = [[rbox(0.5, 1.5, 1.8, 0.04), "#c98f62", [0, 0.75, 0]]];
    for (const y of [0.35, 0.85, 1.3]) {
      shelf.push([box(0.4, 0.42, 1.66), "#8a5a3c", [0.07, y, 0]]);
      for (let i = 0; i < 9; i++) shelf.push([box(0.24, 0.26 + (i % 3) * 0.04, 0.12), ["#d9705c", "#5b72c0", "#f2b13e", "#7bb07a"][(i + Math.round(y * 9)) % 4], [0.18, y - 0.06, -0.7 + i * 0.17]]);
    }
    put(r, "book", shelf, [-5.9, 0, -2.4]);
    put(r, "pot", [[cyl(0.26, 0.2, 0.36, 18), "#d9805f", [0, 0.18, 0]], ...[0, 1, 2, 3, 4, 5].map((i): Part => [ball(0.16, 10, 8), i % 2 ? "#6fb560" : "#8ccf74", [Math.cos(i) * 0.16, 0.5 + (i % 3) * 0.15, Math.sin(i) * 0.16], [0, i, 0.4], [0.7, 1.5, 0.7]])], [5.6, 0, -4.2]);
    this.solids.push([5.6, -4.2, 0.35], [-5.8, -2.4, 0.9]);
    merge(r, this.tone);

    // ba ô cửa sổ nhìn xuống sân
    const win = fadeMat(0), g = grp(this.root, W - 0.05, 0, 0.6);
    g.rotation.y = -Math.PI / 2;
    const w: Part[] = [];
    for (const x of [-2.3, 0, 2.3]) {
      w.push([rbox(1.7, 1.6, 0.12, 0.06), "#fff8ea", [x, 2.05, 0]], [box(1.46, 1.36, 0.13), "#a9dcef", [x, 2.05, 0.01]], [box(0.06, 1.4, 0.16), "#fff8ea", [x, 2.05, 0.01]], [box(1.5, 0.06, 0.16), "#fff8ea", [x, 2.15, 0.01]], [rbox(1.86, 0.08, 0.3, 0.03), "#c98f62", [x, 1.2, 0.1]]);
      for (const s of [-1, 1]) w.push([rbox(0.3, 1.75, 0.08, 0.04), "#f2b13e", [x + s * 0.86, 2.05, 0.12]]);
      w.push([ball(0.2, 10, 8), "#ffffff", [x - 0.3, 2.42, 0.03], [0, 0, 0], [1.4, 0.6, 0.3]]);
    }
    const wm = put(g, "window", w, [0, 0, 0], 2, win);
    wm.userData.thing = "window";

    // hộp bút Linh đưa cho mượn
    const pen = fadeMat(0);
    this.box = grp(this.root, SEAT[0], 0.78, SEAT[1] - 0.8);
    put(this.box, "", [[rbox(0.44, 0.07, 0.24, 0.03), "#f2607d", [0.22, 0.03, -0.08]]]);
    const p = P.pencils(this.box, [0, 0.02, 0.06], pen);
    p.userData.thing = "pencil";
    this.things = [
      { id: "pencil", word: "pencil", zone: "school", x: SEAT[0], z: SEAT[1] - 0.8, r: 0.75, h: 1.2, mats: [pen], on: false, t: 0, locked: true },
      { id: "window", word: "window", zone: "school", x: W - 0.2, z: 0.6, r: 0.6, h: 2.4, mats: [win], on: false, t: 0, locked: true },
    ];
    this.lend(false);
  }

  /** Linh đã cho mượn hộp bút chưa. */
  lend(on: boolean) {
    this.box.visible = on;
    this.things.forEach((t) => (t.locked = !on));
  }
}
