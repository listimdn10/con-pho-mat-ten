import * as THREE from "three";
import type { Spot } from "./area";
import { ITEMS, SIZE, bed, chair, furnish, photoParts, table, wardrobe, type Item } from "./furniture";
import { ball, box, cyl, fadeMat, grp, merge, put, rbox, type Part } from "./kit";
import { Room } from "./room";

export interface Placed { item: string; x: number; z: number; ry: number }
/** hình chữ nhật trên sàn: tâm và nửa cạnh */
interface Rect { x: number; z: number; w: number; d: number }

const W = 4.5, D = 3.8;
export const BED: Rect = { x: -3, z: -2, w: 1.05, d: 1.55 };
export const DESK: Rect = { x: 2.75, z: 0.75, w: 0.85, d: 0.55 };
/** tủ dựa tường phía bắc, chừa một khe sau lưng vừa đủ cho cún chui vào */
export const CLOSET: Rect = { x: 2.3, z: -2.75, w: 0.95, d: 0.48 };
export const PUSH = 0.9;
export const PHOTO: [number, number] = [1.1, -2.3];
/** chỗ gợi ý sẵn cho từng món, bấm đặt luôn cũng được */
const HINT: Record<Item, Placed> = {
  lamp: { item: "lamp", x: -1.5, z: -2.5, ry: 0 }, rug: { item: "rug", x: 2.5, z: 1, ry: 0 },
  blanket: { item: "blanket", x: BED.x, z: -1.5, ry: 0 }, dog_bed: { item: "dog_bed", x: -1, z: 0.5, ry: 0 },
};
const turned = (p: Placed) => Math.abs(Math.sin(p.ry)) > 0.5;
const rect = (p: Placed): Rect => { const [w, d] = SIZE[p.item as Item]; return turned(p) ? { x: p.x, z: p.z, w: d, d: w } : { x: p.x, z: p.z, w, d }; };
/** khoảng hở giữa hai hình chữ nhật; âm là chồng lên nhau */
const gap = (a: Rect, b: Rect) => Math.max(Math.abs(a.x - b.x) - a.w - b.w, Math.abs(a.z - b.z) - a.d - b.d);
export const isItem = (id: string): id is Item => (ITEMS as string[]).includes(id);

/** Phòng của cô ấy. Tối và xám cho tới khi bật đèn. */
export class Bedroom extends Room {
  id = "room" as const;
  spots: Spot[] = [];
  private meshes = new Map<Item, THREE.Mesh>();
  private placed: Placed[] = [];
  private closet: THREE.Group;
  private photo: THREE.Mesh;
  private frame: THREE.Mesh;
  private glow: THREE.Group;
  private mark: THREE.Mesh;
  /** 0: tối và xám; 1: sáng đèn */
  lit = 0;

  constructor(scene: THREE.Scene, private still: boolean) {
    super(scene, W, D, { floor: "#dcb185", plank: "#c39768", wall: "#fbe3d3", panel: "#e79a94" });
    this.counter = false;
    this.entry = [0, 2.3];
    const r = this.fixed;
    // cửa sổ nhìn ra trời đêm, rèm hai bên
    put(r, "window", [
      [rbox(1.9, 1.6, 0.12, 0.06), "#fff6e8", [0, 0, 0]], [box(1.66, 1.36, 0.14), "#39407c", [0, 0, 0]],
      [ball(0.17, 18, 12), "#fff3c4", [0.42, 0.32, 0.07], [0, 0, 0], [1, 1, 0.1]],
      ...[[-0.5, 0.4], [-0.2, 0.1], [0.1, 0.48], [0.6, -0.1], [-0.62, -0.2]].map(([x, y]): Part => [ball(0.025, 8, 6), "#fff6e8", [x, y, 0.075]]),
      [box(0.06, 1.4, 0.17), "#fff6e8", [0, 0, 0]], [box(1.7, 0.06, 0.17), "#fff6e8", [0, 0, 0]], [rbox(2.1, 0.1, 0.34, 0.04), "#fff6e8", [0, -0.84, 0.1]],
    ], [-0.35, 1.9, -D + 0.08]);
    put(r, "", [[cyl(0.035, 0.035, 2.9, 10), "#a9714b", [-0.35, 2.85, -D + 0.2], [0, 0, Math.PI / 2]], ...[-1, 1].flatMap((s) => [0, 1, 2].map((i): Part => [rbox(0.2, 1.8, 0.12, 0.06), i % 2 ? "#f4b8a8" : "#f2a598", [-0.35 + s * (0.98 + i * 0.16), 1.92, -D + 0.2]]))]);
    table(r, [DESK.x, 0, DESK.z]);
    chair(r, [DESK.x, 0, DESK.z + 1.05], Math.PI);
    // thùng đồ chưa kịp dỡ
    put(r, "", [[box(0.8, 0.6, 0.66), "#d9a870", [0, 0.3, 0]], [box(0.82, 0.02, 0.12), "#f4dcae", [0, 0.61, 0]], [box(0.62, 0.44, 0.54), "#cf9c62", [0.08, 0.83, 0.02], [0, 0.3, 0]], [box(0.63, 0.02, 0.1), "#f4dcae", [0.08, 1.06, 0.02], [0, 0.3, 0]]], [-3.95, 0, 2.9]);
    put(r, "", [[rbox(1.5, 0.04, 0.7, 0.02), "#a8786a", [0, 0.02, D - 0.42]]], [0, 0, 0], 2);
    merge(r, this.tone);

    const thing = (id: string, x: number, z: number, rad: number, h: number, mat = fadeMat(0)) => {
      this.things.push({ id, word: id, zone: "room", x, z, r: rad, h, mats: [mat], on: false, t: 0 });
      return mat;
    };
    const b = bed(this.root, thing("bed", BED.x, BED.z, 1.3, 1.9));
    b.position.set(BED.x, 0, BED.z);
    b.userData.thing = "bed";
    this.closet = grp(this.root, CLOSET.x, 0, CLOSET.z);
    wardrobe(this.closet, thing("wardrobe", CLOSET.x, CLOSET.z, 0.9, 2.5)).userData.thing = "wardrobe";
    this.photo = put(this.root, "photo", photoParts(), [PHOTO[0], 0.02, PHOTO[1]], 3, thing("photo", ...PHOTO, 0.2, 0.7));
    this.photo.rotation.set(-Math.PI / 2, 0, 0.35);
    this.photo.userData.thing = "photo";
    // sau chương 6 tấm ảnh được treo trên đầu giường
    this.frame = put(this.root, "photo", [[rbox(0.66, 0.8, 0.06, 0.04), "#a9714b", [0, 0, -0.03]], ...photoParts(1.05)], [BED.x, 2.05, -D + 0.1], 1);

    // quầng sáng của đèn, vẽ cộng màu chứ không thêm đèn thật
    this.glow = grp(this.root);
    const c = document.createElement("canvas"), g = c.getContext("2d")!;
    c.width = c.height = 128;
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [at, a] of [[0, 0.9], [0.4, 0.4], [1, 0]]) grad.addColorStop(at, `rgba(255,205,120,${a})`);
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c), add = { map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false };
    const halo = new THREE.Sprite(new THREE.SpriteMaterial(add)), pool = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 4.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(add));
    halo.position.y = 1.4;
    halo.scale.setScalar(2.4);
    halo.raycast = () => {};
    pool.position.y = 0.07;
    this.glow.add(halo, pool);

    this.mark = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#57b98a", transparent: true, opacity: 0.45, depthWrite: false, fog: false }));
    this.mark.visible = false;
    this.root.add(this.mark);
    this.push(0);
    this.light(0);
  }

  /* ---------- đồ đạc ---------- */

  hint(id: Item): Placed { return { ...HINT[id] }; }
  at(id: Item) { return this.placed.find((p) => p.item === id); }

  /** Bày đúng những món đã đặt. Chỗ không còn hợp lệ (file sửa tay) thì trả về chỗ gợi ý. */
  arrange(list: Placed[], editable: boolean, stored: number) {
    this.placed = [];
    for (const p of list) if (isItem(p.item) && !this.at(p.item)) this.placed.push(this.fits(p) ? { ...p } : this.hint(p.item));
    for (const id of ITEMS) {
      const p = this.at(id);
      let m = this.meshes.get(id);
      if (!p) { if (m) m.visible = false; continue; }
      if (!m) { m = furnish(this.root, id); this.meshes.set(id, m); }
      m.visible = true;
      this.pose(m, p);
    }
    this.spots = editable ? this.placed.map((p) => ({ spot: true as const, item: p.item, x: p.x, z: p.z, r: p.item === "blanket" ? 1 : 0.3 })) : [];
    if (editable && stored) this.spots.push({ spot: true, item: "closet", x: this.closet.position.x, z: CLOSET.z, r: 0.8 });
    this.restPhoto();
    this.light(this.lit);
  }
  /** Thảm trải đúng chỗ tấm ảnh rơi thì ảnh nằm trên mặt thảm, không bị che. */
  private restPhoto() {
    const rug = this.at("rug");
    this.photo.position.y = rug && gap(rect(rug), { x: PHOTO[0], z: PHOTO[1], w: 0.36, d: 0.4 }) < 0 ? 0.085 : 0.02;
  }
  private pose(m: THREE.Object3D, p: Placed, up = 0) {
    m.position.set(p.x, up, p.z);
    m.rotation.y = p.ry;
  }

  /** Dời thử một món: nhấc lên một chút, dưới chân là ô xanh nếu đặt được, đỏ nếu vướng. */
  preview(p: Placed) {
    const id = p.item as Item, r = rect(p), ok = this.fits(p);
    let m = this.meshes.get(id);
    if (!m) { m = furnish(this.root, id); this.meshes.set(id, m); }
    m.visible = true;
    this.pose(m, p, 0.12);
    this.mark.visible = true;
    this.mark.position.set(r.x, id === "blanket" ? 0.86 : 0.075, r.z);
    this.mark.scale.set(r.w * 2 + 0.2, 1, r.d * 2 + 0.2);
    (this.mark.material as THREE.MeshBasicMaterial).color.set(ok ? "#57b98a" : "#e0524e");
    if (id === "lamp") this.glow.position.set(p.x, 0, p.z);
    return ok;
  }
  dropped() { this.mark.visible = false; }

  /** Về ô 0,5 m gần nhất và không cho lọt ra ngoài tường. */
  snap(p: Placed): Placed {
    const r = rect(p), q = (v: number, max: number) => Math.max(-Math.floor(max * 2) / 2, Math.min(Math.floor(max * 2) / 2, Math.round(v * 2) / 2)) + 0;
    if (p.item === "blanket" && Math.abs(p.x - BED.x) < 1.4 && Math.abs(p.z - BED.z) < 2.2) return { ...HINT.blanket };
    return { ...p, x: q(p.x, W - r.w), z: q(p.z, D - r.d) };
  }

  fits(p: Placed) {
    const id = p.item as Item, r = rect(p);
    if (![p.x, p.z, p.ry].every(Number.isFinite)) return false;
    if (id === "blanket") return p.x === HINT.blanket.x && p.z === HINT.blanket.z;
    if (Math.abs(r.x) + r.w > W || Math.abs(r.z) + r.d > D) return false;
    if (id === "rug") return true; // thảm nằm dưới mọi thứ
    const block: Rect[] = [BED, DESK, { ...CLOSET, x: CLOSET.x + PUSH / 2, w: CLOSET.w + PUSH / 2 }, { x: DESK.x, z: DESK.z + 1.05, w: 0.3, d: 0.3 }, { x: -3.95, z: 2.9, w: 0.42, d: 0.36 },
      { x: 0, z: D - 1.1, w: 0.8, d: 1.1 }, // lối ra cửa
      { x: 0.75, z: -2.7, w: 0.6, d: 1.1 }, // khe sau tủ, chỗ cún kẹt và tấm ảnh rơi
      ...this.placed.filter((o) => o.item !== id && (o.item === "lamp" || o.item === "dog_bed")).map(rect)];
    return block.every((b) => gap(r, b) >= 0);
  }

  /** Món này đang nằm ở đâu: để chọn đúng câu phải nói. */
  where(id: Item): "bed" | "desk" | "closet" | "middle" {
    const p = this.at(id);
    if (!p) return "middle";
    const r = rect(p), near = ([["bed", BED], ["desk", DESK], ["closet", CLOSET]] as const).map(([k, b]) => [k, gap(r, b)] as const).sort((a, b) => a[1] - b[1])[0];
    if (id === "rug") return gap(r, DESK) < -0.2 ? "desk" : gap(r, BED) < 0.6 ? "bed" : "middle";
    return near[1] <= 1 ? near[0] : "middle";
  }

  /* ---------- đèn, tủ, tấm ảnh ---------- */

  light(k: number) {
    this.lit = k;
    this.tone.userData.sat.value = this.wallTone.userData.sat.value = k;
    const p = this.at("lamp");
    this.glow.visible = k > 0 && !!p;
    if (p) this.glow.position.set(p.x, 0, p.z);
    for (const o of this.glow.children) ((o as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = k * (o instanceof THREE.Sprite ? 0.75 : 0.5);
  }
  /** Tủ đã được đẩy sang phải bao nhiêu, 0 tới 1. */
  push(k: number) {
    this.closet.position.x = this.things.find((t) => t.id === "wardrobe")!.x = CLOSET.x + PUSH * k;
  }
  /** Tấm ảnh: chưa rơi ra, nằm trên sàn, hay đã treo trên tường. */
  showPhoto(where: "none" | "floor" | "wall") {
    this.photo.visible = where === "floor";
    this.restPhoto();
    this.frame.visible = where === "wall";
    const th = this.things.find((t) => t.id === "photo")!;
    th.locked = where !== "floor";
    if (where === "wall") [th.x, th.z] = [BED.x, -9]; // đã treo lên cao, không gọi tên nữa
  }

  free(x: number, z: number, pad = 0.38) {
    if (Math.abs(x) > W - 0.45 || z < -D + 0.45 || z > D - 0.4) return false;
    const c: Rect = { x: this.closet.position.x, z: CLOSET.z, w: CLOSET.w, d: CLOSET.d }, me: Rect = { x, z, w: pad - 0.08, d: pad - 0.08 };
    return [BED, DESK, c, { x: DESK.x, z: DESK.z + 1.05, w: 0.28, d: 0.28 }, { x: -3.95, z: 2.9, w: 0.42, d: 0.36 }, ...this.placed.filter((p) => p.item === "lamp" || p.item === "dog_bed").map((p) => { const r = rect(p); return { ...r, w: r.w - 0.08, d: r.d - 0.08 }; })].every((b) => gap(me, b) > 0);
  }

  update(dt: number, t: number) {
    super.update(dt, t);
    if (this.glow.visible && !this.still && this.lit >= 1) this.glow.children[0].scale.setScalar(2.4 + Math.sin(t * 1.7) * 0.06);
  }
}
