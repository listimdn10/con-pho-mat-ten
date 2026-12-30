import * as THREE from "three";
import { LOOKS, Npc } from "../actors/cast";
import { ball, box, caps, cyl, fadeMat, grp, lathe, merge, put, rbox, ring, type Part } from "./kit";
import { Room } from "./room";

export const POT: [number, number, number] = [0.95, 1.07, -2.1];
/** bàn trong góc của người gửi thư */
export const CORNER: [number, number] = [4.3, -2.9];
const GREY = 0.3;

/** Bên trong quán chú Bo. Cả quán xám cho tới khi món súp có lại tên. */
export class CafeBo extends Room {
  id = "cafe_bo" as const;
  private goal = GREY;
  private now = GREY;
  private steam: THREE.Mesh[] = [];
  private letter!: THREE.Group;

  constructor(scene: THREE.Scene, private still: boolean) {
    super(scene, 5.8, 4.4, { floor: "#d9a878", plank: "#bd8a5c", wall: "#fff0c9", panel: "#e98a4b" }, 4.8);
    const r = this.fixed, D = this.D, soup = fadeMat(0);
    put(r, "", [
      [rbox(1.7, 0.05, 0.8, 0.03), "#4f9b8f", [0, 0.02, D - 0.45]],
      [cyl(1.5, 1.5, 0.03, 48), "#f6d58a", [0, 0.012, 1.1]],
      [cyl(1.2, 1.2, 0.034, 48), "#fff6e0", [0, 0.014, 1.1]],
    ], [0, 0, 0], 2);

    // quầy bếp
    put(r, "", [
      [rbox(3.8, 1, 0.8, 0.08), "#e98a4b", [0, 0.5, -2.1]],
      [rbox(4, 0.1, 0.96, 0.05), "#fff6e8", [0, 1.02, -2.1]],
      [rbox(1.2, 0.05, 0.8, 0.02), "#4a6272", [POT[0], 1.06, -2.1]],
      [rbox(0.62, 0.05, 0.4, 0.04), "#c98f62", [-1.2, 1.1, -2]],
    ]);
    for (const x of [-1.6, -0.8, 0, 0.8, 1.6]) this.solids.push([x, -2.1, 0.5]);
    put(r, "bread", [-0.12, 0.12].map((z): Part => [caps(0.1, 0.36), "#dda25c", [-1.2, 1.2, -2 + z], [0, 0, Math.PI / 2]]));

    // kệ sau quầy: hũ gia vị mất nhãn, chảo treo
    const shelf: Part[] = [[rbox(4.2, 0.08, 0.4, 0.03), "#c98f62", [0, 1.75, -4.1]], [rbox(4.2, 0.08, 0.4, 0.03), "#c98f62", [0, 2.45, -4.1]]];
    for (let i = 0; i < 9; i++) {
      const x = -1.8 + i * 0.45, y = i % 2 ? 1.79 : 2.49;
      shelf.push([cyl(0.13, 0.13, 0.3, 14), ["#d9705c", "#7bb07a", "#f2b13e", "#9b7fc4"][i % 4], [x, y + 0.15, -4.1]], [cyl(0.14, 0.14, 0.06, 14), "#fff6e8", [x, y + 0.33, -4.1]]);
    }
    put(r, "", shelf);
    put(r, "pan", [
      [cyl(0.32, 0.28, 0.08, 24), "#4a6272", [-3.3, 2.2, -4.28], [Math.PI / 2, 0, 0]], [box(0.07, 0.5, 0.05), "#4a6272", [-3.3, 2.68, -4.3]],
      [cyl(0.24, 0.2, 0.08, 24), "#7f95a8", [-2.6, 2.15, -4.28], [Math.PI / 2, 0, 0]], [box(0.06, 0.44, 0.05), "#7f95a8", [-2.6, 2.53, -4.3]],
    ]);
    // đèn lồng giấy tròn treo trên trần
    for (const [x, z] of [[-3.6, 0.6], [3.6, 0.8]]) put(r, "", [[cyl(0.012, 0.012, 0.9, 6), "#5b3a48", [x, 3.3, z]], [ball(0.24, 16, 12), "#ffd98a", [x, 2.75, z]]], [0, 0, 0], 0);

    // ba bàn khách và bàn trong góc
    const table = (x: number, z: number) => {
      put(r, "table", [
        [cyl(0.72, 0.72, 0.07, 28), "#fff6e8", [0, 0.82, 0]],
        [cyl(0.07, 0.07, 0.8, 10), "#a9714b", [0, 0.4, 0]],
        [cyl(0.36, 0.4, 0.06, 18), "#a9714b", [0, 0.03, 0]],
      ], [x, 0, z]);
      this.solids.push([x, z, 0.7]);
    };
    const chair = (x: number, z: number, ry: number) => {
      put(r, "chair", [
        [cyl(0.3, 0.3, 0.08, 20), "#d9705c", [0, 0.48, 0]],
        [rbox(0.52, 0.5, 0.07, 0.06), "#d9705c", [0, 0.86, -0.29], [-0.1, 0, 0]],
        ...[[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]].map(([a, b]): Part => [cyl(0.03, 0.03, 0.46, 8), "#a9714b", [a, 0.23, b]]),
      ], [x, 0, z]).rotation.y = ry;
      this.solids.push([x, z, 0.42]);
    };
    const bowl = (x: number, z: number, full: boolean) => {
      put(r, "", [[lathe([[0.02, 0], [0.1, 0.01], [0.2, 0.12], [0.18, 0.12], [0.09, 0.03], [0.02, 0.03]], 22), "#ffffff"]], [x, 0.86, z]);
      if (full) put(this.root, "soup", [[cyl(0.165, 0.15, 0.02, 20), "#f5a24a", [0, 0.09, 0]], [ball(0.03, 8, 6), "#e8603c", [0.05, 0.1, 0.03]], [ball(0.025, 8, 6), "#7bb07a", [-0.06, 0.1, -0.04]]], [x, 0.86, z], 2, soup).userData.thing = "soup";
    };
    const L = -3.8, R = 3.8, E = Math.PI / 2;
    table(L, 0.5); table(R, 0.9); table(...CORNER);
    const seats: [keyof typeof LOOKS, number, number, number][] = [["guest_a", L - 1, 0.5, E], ["guest_b", L + 1, 0.5, -E], ["guest_c", R + 1, 0.9, -E]];
    this.npcs = [new Npc(this.root, LOOKS.bo, "bo", -0.7, -3.05, 0, 2.35, "idle_bo", still)];
    for (const [look, x, z, ry] of seats) {
      chair(x, z, ry);
      bowl(x + Math.sin(ry) * 0.55, z, true);
      const n = new Npc(this.root, LOOKS[look], look, x, z, ry, 1.95, "idle_guest", still);
      n.seated = true;
      this.npcs.push(n);
    }
    chair(CORNER[0] - 0.75, CORNER[1] + 0.95, 2.4); // ghế kéo ra, người vừa đi khỏi
    bowl(CORNER[0], CORNER[1], false);
    put(r, "", [[caps(0.018, 0.26), "#c98f62", [CORNER[0] - 0.3, 0.88, CORNER[1] + 0.05], [Math.PI / 2, 0, 0.2]]]);
    merge(r, this.tone);
    this.stock("cafe_bo", "#e98a4b", "#f6d58a");

    // lá thư để riêng một lưới mới bấm vào đọc được; quanh nó có một khối trong suốt cho ngón tay dễ trúng
    const letter = grp(this.root, CORNER[0], 0, CORNER[1]);
    put(letter, "letter", [
      // phong bì hồng, một góc kẹp dưới tô; để trắng thì lẫn vào mặt bàn
      [rbox(0.5, 0.024, 0.34, 0.01), "#f2929c", [0.17, 0.868, 0.24], [0, 0.35, 0]],
      ...[-1, 1].map((k): Part => [box(0.27, 0.006, 0.014), "#c9566a", [0.17 + k * 0.105, 0.884, 0.205 - k * 0.04], [0, 0.35 - k * 0.55, 0]]),
      [ball(0.045, 14, 10), "#d8343f", [0.18, 0.886, 0.27], [0, 0, 0], [1, 0.4, 1]],
    ], [0, 0, 0], 2, this.tone);
    put(letter, "letter", [[box(1.1, 0.3, 1.1), "#ffffff", [0, 1, 0]]], [0, 0, 0], 0, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
    this.letter = letter;
    letter.visible = false;

    // nồi súp lớn: nồi thuộc về quán, phần súp bên trong mới cần gọi tên
    const pot = grp(this.root, ...POT);
    put(pot, "pan", [
      [lathe([[0.02, 0], [0.4, 0.01], [0.46, 0.08], [0.46, 0.5], [0.42, 0.5], [0.42, 0.1], [0.02, 0.06]], 30), "#5d7387"],
      [ring(0.45, 0.035), "#7f95a8", [0, 0.5, 0], [Math.PI / 2, 0, 0]],
      [ring(0.11, 0.03), "#5d7387", [-0.53, 0.38, 0]], [ring(0.11, 0.03), "#5d7387", [0.53, 0.38, 0]],
    ], [0, 0, 0], 3, this.tone);
    const s = put(pot, "soup", [
      [cyl(0.42, 0.42, 0.03, 30), "#f5a24a", [0, 0.42, 0]],
      ...[0, 1, 2, 3, 4].map((i): Part => [ball(0.05, 10, 8), i % 2 ? "#e8603c" : "#ffe0a0", [Math.cos(i * 2.4) * 0.24, 0.43, Math.sin(i * 2.4) * 0.24], [0, 0, 0], [1, 0.5, 1]]),
    ], [0, 0, 0], 2, soup);
    s.userData.thing = "soup";
    this.things = [{ id: "soup", word: "soup", zone: "cafe_bo", x: POT[0], z: POT[2], r: 0.75, h: 1.75, mats: [soup], on: false, t: 0, locked: true }];
    const puff = fadeMat(1, { transparent: true, opacity: 0.45, depthWrite: false });
    for (let i = 0; i < 4; i++) { const m = put(pot, "", [[ball(0.13, 12, 8), "#ffffff"]], [0, 0.6, 0], 0, puff); m.visible = false; this.steam.push(m); }
    this.tint();
  }

  /** Nấu xong thì nồi bốc khói, và món súp gọi tên được. */
  cooked(on: boolean) {
    this.things[0].locked = !on;
    this.steam.forEach((m) => (m.visible = on));
  }

  color(id: string, instant = false) {
    super.color(id, instant);
    if (id !== "soup") return;
    this.goal = 1;
    if (!this.letter.visible) { // món súp có tên rồi thì mới thấy lá thư kẹp dưới tô, và từ đó lúc nào cũng đọc lại được
      this.letter.visible = true;
      this.spots.push({ spot: true, item: "letter", x: CORNER[0], z: CORNER[1], r: 0.75 });
    }
    if (instant) { this.now = 1; this.tint(); }
    for (const n of this.npcs) if (n.seated) { n.happy = true; n.idle = "idle_guest_ok"; }
  }

  private tint() { this.tone.userData.sat.value = this.wallTone.userData.sat.value = this.now; }

  update(dt: number, t: number) {
    super.update(dt, t);
    if (this.now < this.goal) { this.now = Math.min(this.goal, this.now + dt * 0.45); this.tint(); }
    if (!this.still) this.steam.forEach((m, i) => {
      const k = (t * 0.35 + i / 4) % 1;
      m.position.set(Math.sin(t + i * 2) * 0.12, 0.5 + k * 1.1, 0);
      m.scale.setScalar(Math.sin(k * Math.PI) * 1.2 + 0.01);
    });
  }
}
