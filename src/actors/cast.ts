import * as THREE from "three";
import { fadeMat } from "../world/kit";
import { dogMake, person, type Person } from "./models";

export const turn = (a: number, b: number, k: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

/** Người đi được: cô ấy và người gửi thư. */
export class Walker {
  body: Person;
  heading = Math.PI;
  private phase = 0;
  constructor(scene: THREE.Object3D, look: Parameters<typeof person>[1], private still: boolean) { this.body = person(scene, look); }
  get pos() { return this.body.g.position; }
  animate(dt: number, t: number, moving: boolean) {
    const b = this.body;
    b.g.rotation.y = this.heading;
    this.phase += dt * (moving ? 11 : 0);
    const s = moving ? Math.sin(this.phase) : 0;
    b.l1.rotation.x = s * 0.75;
    b.l2.rotation.x = -s * 0.75;
    b.a1.rotation.x = -s * 0.7;
    b.a2.rotation.x = s * 0.7;
    b.b.position.y = moving ? Math.abs(Math.cos(this.phase)) * 0.045 : 0;
    b.b.scale.y = moving || this.still ? 1 : 1 + Math.sin(t * 2.2) * 0.008;
  }
}

export class Npc {
  body: Person;
  constructor(scene: THREE.Object3D, look: Parameters<typeof person>[1], public id: string, public x: number, public z: number,
    private ry: number, public h: number, public idle: string, private still: boolean) {
    this.body = person(scene, look);
    this.body.g.position.set(x, 0, z);
    this.body.g.rotation.y = ry;
  }
  readonly r = 0.45;
  update(dt: number, t: number, p: THREE.Vector3) {
    const near = Math.hypot(p.x - this.x, p.z - this.z) < 3.2, b = this.body;
    b.g.rotation.y = turn(b.g.rotation.y, near ? Math.atan2(p.x - this.x, p.z - this.z) : this.ry, dt * 4);
    if (this.still) return;
    b.hd.rotation.z = Math.sin(t * 1.3 + this.x) * 0.05;
    b.a2.rotation.z = near ? 2.3 + Math.sin(t * 9) * 0.35 : turn(b.a2.rotation.z, 0, dt * 6);
  }
}

export class Dog {
  private mat = fadeMat(0.1);
  body: ReturnType<typeof dogMake>;
  heading = 0;
  /** follow: đi theo; stay: ngồi ì tại chỗ; come: đang chạy lại */
  mode: "follow" | "stay" | "come" = "follow";
  private spot: [number, number] | null = null;
  private idle = 0;
  private phase = 0;
  private hop = 0;
  constructor(scene: THREE.Object3D, private still: boolean) { this.body = dogMake(scene, this.mat); }
  get pos() { return this.body.g.position; }

  /** Lông vàng dần theo chương: chương 1 gần xám, chương 8 vàng óng. */
  coat(chapter: number) { this.mat.userData.sat.value = Math.min(1, chapter / 8); }
  stay(x: number, z: number) { this.mode = "stay"; this.spot = [x, z]; }
  come() { this.mode = "come"; this.spot = null; }
  jump() { this.hop = 1; }

  update(dt: number, t: number, p: THREE.Vector3, trail: [number, number][], cam: THREE.Vector3) {
    const q = this.pos, far = Math.hypot(p.x - q.x, p.z - q.z);
    let aim: [number, number] | null = null, speed = far > 3 ? 5 : 3.9;
    if (this.mode === "stay") { aim = this.spot; trail.length = 0; }
    else if (this.mode === "come") {
      aim = [p.x, p.z];
      speed = 4.6;
      if (far < 1.3) { this.mode = "follow"; this.jump(); trail.length = 0; aim = null; }
    } else if (far > 1.75 && trail.length) aim = trail[0];

    let moving = false;
    if (aim) {
      const dx = aim[0] - q.x, dz = aim[1] - q.z, d = Math.hypot(dx, dz), v = speed * dt;
      if (d <= v) { if (this.mode === "follow") trail.shift(); else if (this.mode === "stay") this.spot = null; }
      if (d > 1e-4) {
        const k = Math.min(1, v / d);
        q.x += dx * k;
        q.z += dz * k;
        if (d > 0.03) this.heading = turn(this.heading, Math.atan2(dx, dz), 1 - Math.exp(-dt * 10));
        moving = true;
      }
    }
    if (moving) this.idle = 0;
    else {
      this.idle += dt;
      while (trail.length > 90) trail.shift();
      const look = this.mode === "stay" ? Math.atan2(p.x - q.x, p.z - q.z) : Math.atan2(cam.x - q.x, cam.z - q.z) - 0.35;
      if (this.idle > 0.5) this.heading = turn(this.heading, look, Math.min(1, dt * 2.5));
    }

    const b = this.body;
    b.g.rotation.y = this.heading;
    this.phase += dt * (moving ? 16 : 0);
    const s = moving ? Math.sin(this.phase) : 0;
    b.sit += ((this.idle > 1 ? 1 : 0) - b.sit) * Math.min(1, dt * 6);
    const z = b.sit;
    this.hop = Math.max(0, this.hop - dt * 1.6);
    b.legs.forEach((l, i) => (l.rotation.x = (i === 0 || i === 3 ? s : -s) * 0.8 - (i > 1 ? z * 0.9 : 0)));
    b.b.position.y = (moving ? Math.abs(Math.cos(this.phase)) * 0.05 : 0) + (this.still ? 0 : Math.abs(Math.sin(this.hop * Math.PI * 2)) * 0.3);
    b.b.rotation.z = s * 0.07;
    b.bd.rotation.x = -z * 0.5;
    b.bd.position.y = 0.4 - z * 0.03;
    b.hd.position.set(0, 0.76 + z * 0.09, 0.33 - z * 0.06);
    b.tail.position.y = 0.54 - z * 0.16;
    if (this.still) return;
    const flap = moving ? Math.abs(Math.sin(this.phase)) * 0.55 : 0.04;
    b.tail.rotation.z = Math.sin(t * (moving ? 17 : 9)) * 0.55;
    b.hd.rotation.z = moving ? 0 : Math.sin(t * 1.1) * 0.09;
    b.e1.rotation.z = -flap;
    b.e2.rotation.z = flap;
  }
}

export const LOOKS = {
  girl: { w: "girl", hair: "#7a4a3a", style: "long", top: "#fff4e8", collar: "#f2607d", skirt: "#f2607d", shoe: "#e8453c", bow: "#ffd257" },
  hoa: { w: "seller", hair: "#4d3a55", style: "bun", top: "#2f9aa0", apron: "#e84f6e", pants: "#4a4a6a", shoe: "#a77bd0" },
  bo: { w: "cook", hair: "#4a342c", style: "cook", top: "#fffaf4", apron: "#f2b13e", pants: "#4a6272", shoe: "#5b3a48", tache: true, scale: 1.16 },
  sender: { w: "", hair: "#2b2430", style: "short", top: "#dcc3a1", coat: "#dcc3a1", scarf: "#d8343f", pants: "#4a3f4a", shoe: "#5b3a48" },
} satisfies Record<string, Parameters<typeof person>[1]>;
