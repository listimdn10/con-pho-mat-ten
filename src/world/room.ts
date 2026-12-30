import * as THREE from "three";
import type { Npc } from "../actors/cast";
import type { AreaId } from "../systems/types";
import { colorThing, fadeThings, type Area, type Door, type Spot, type Thing } from "./area";
import { Cabinet, STOCK } from "./cabinet";
import { box, cyl, fadeMat, grp, put, type Part } from "./kit";

export interface RoomLook { floor: string; plank: string; wall: string; panel: string }

/** Khung chung của mọi cảnh bên trong. Tường chỉ thấy từ phía trong, nên camera đứng ngoài vẫn nhìn vào được. */
export abstract class Room implements Area {
  abstract id: Exclude<AreaId, "town">;
  root = new THREE.Group();
  ground: THREE.Mesh;
  things: Thing[] = [];
  npcs: Npc[] = [];
  doors: Door[];
  spots: Spot[] = [];
  /** kệ hàng để học từ, ở góc nới thêm phía đông */
  cabinet?: Cabinet;
  entry: [number, number];
  /** đồ đạc đứng yên, gộp lại ở cuối phần dựng */
  protected fixed: THREE.Group;
  /** màu của tường, sàn và đồ đạc */
  protected tone = fadeMat(1);
  protected wallTone = fadeMat(1, { side: THREE.FrontSide });
  protected solids: [number, number, number][] = [];

  /** W, D: nửa chiều rộng, nửa chiều sâu. E: nới thêm bao nhiêu về phía đông */
  constructor(scene: THREE.Scene, private W: number, protected D: number, look: RoomLook, private E = 0) {
    scene.add(this.root);
    this.fixed = grp(this.root);
    this.doors = [{ door: true, to: "town", x: 0, z: D - 0.3, r: 0 }];
    this.entry = [0, D - 1.5];
    this.ground = put(this.root, "", [[box(W * 2 + E, 0.1, D * 2), look.floor, [E / 2, -0.05, 0]]], [0, 0, 0], 2, this.tone);
    const side = (w: number, x: number, z: number, ry: number) =>
      put(this.root, "", [
        [new THREE.PlaneGeometry(w, 3.6), look.wall, [0, 1.8, 0]],
        [new THREE.PlaneGeometry(w, 0.9), look.panel, [0, 0.45, 0.01]],
        [new THREE.PlaneGeometry(w, 0.09), "#fff6e8", [0, 0.93, 0.02]],
        [new THREE.PlaneGeometry(w, 0.16), "#fff6e8", [0, 3.5, 0.02]],
      ], [x, 0, z], 2, this.wallTone).rotation.set(0, ry, 0);
    side(W * 2 + E, E / 2, -D, 0);
    side(D * 2, -W, 0, Math.PI / 2);
    side(D * 2, W + E, 0, -Math.PI / 2);
    side(W * 2 + E, E / 2, D, Math.PI);
    const planks: Part[] = [];
    for (let i = 1; i < 14 + E / (W / 7); i++) planks.push([box(0.02, 0.012, D * 2), look.plank, [-W + i * ((W * 2) / 14), 0.004, 0]]);
    put(this.fixed, "", planks, [0, 0, 0], 2);
  }

  /** Đặt kệ hàng sát tường bắc của góc nới thêm. Gọi sau khi `tone` đã sẵn sàng. */
  protected stock(id: keyof typeof STOCK, color: string, rug: string, w = this.E - 0.7, x = this.W + this.E / 2 + 0.05) {
    const z = -this.D + 0.45;
    this.cabinet = new Cabinet(this.root, x, z, w, STOCK[id], this.tone, color);
    put(this.root, "", [[cyl(1.35, 1.35, 0.026, 44), rug, [0, 0.012, 0]], [cyl(1.1, 1.1, 0.03, 44), "#fff6e8", [0, 0.013, 0]]], [x, 0, z + 2], 2, this.tone);
    this.spots.push({ spot: true, item: "cabinet", x, z: z + 0.4, r: 1.1 });
    for (let k = -w / 2; k <= w / 2 + 0.01; k += w / 8) this.solids.push([x + k, z, 0.42]);
  }

  zone() { return this.id; }
  /** có quầy chắn ngang phía sau không */
  protected counter = true;
  /** quầy chắn ngang phía sau, chủ quán đứng sau quầy */
  free(x: number, z: number, pad = 0.38) {
    return x > 0.45 - this.W && x < this.W + this.E - 0.45 && z > -this.D + 0.5 && z < this.D - 0.4 && !(this.counter && z < -1.4 && Math.abs(x) < 2.5) && this.solids.every((c) => Math.hypot(x - c[0], z - c[1]) > c[2] + pad);
  }
  clamp(cam: THREE.Vector3) { cam.y = Math.min(cam.y, 5.5); }
  color(id: string, instant = false) { colorThing(this.things.find((t) => t.id === id), instant); }
  update(dt: number, _t: number) { fadeThings(this.things, dt); }
  dispose() {
    this.root.removeFromParent();
    const mats = new Set<THREE.Material>();
    this.root.traverse((o) => { if (o instanceof THREE.Mesh) { o.geometry.dispose(); mats.add(o.material as THREE.Material); (o.material as THREE.MeshStandardMaterial).map?.dispose(); } });
    // vật liệu dùng chung (MAT) sẽ tự được nạp lại khi cần
    mats.forEach((m) => m.dispose());
  }
}
