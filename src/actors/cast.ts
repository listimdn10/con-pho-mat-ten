import { HOLD, worn } from "./clothes";
import * as THREE from "three";
import { ball, canvasTex, caps, cyl, fadeMat, grp, put, ring, type Part } from "../world/kit";
import { oneShoe } from "../world/props";
import { catMake, dogMake, HEAD, HIP, person, type Person, type PersonLook } from "./models";

export const turn = (a: number, b: number, k: number) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;

/** Người đi được: cô ấy và người gửi thư. */
export class Walker {
  body: Person;
  heading = Math.PI;
  /** đang ngồi ghế */
  seated = false;
  /** đang giơ tay cầm ô */
  hold = false;
  private phase = 0;
  constructor(private scene: THREE.Object3D, look: PersonLook, private still: boolean) { this.body = person(scene, look); }
  /** Thay đồ: dựng lại thân với trang phục mới, giữ nguyên chỗ đứng. */
  wear(look: PersonLook) {
    const old = this.body.g;
    this.body = person(this.scene, look);
    this.body.g.position.copy(old.position);
    this.body.g.rotation.copy(old.rotation);
    this.body.g.visible = old.visible;
    old.removeFromParent();
    old.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
  }
  get pos() { return this.body.g.position; }
  animate(dt: number, t: number, moving: boolean) {
    const b = this.body;
    b.g.rotation.y = this.heading;
    this.phase += dt * (moving ? 11 : 0);
    const s = moving ? Math.sin(this.phase) : 0;
    b.l1.rotation.x = s * 0.75;
    b.l2.rotation.x = -s * 0.75;
    b.a1.rotation.x = -s * 0.7;
    b.a2.rotation.x = this.hold ? -1.75 : s * 0.7;
    if (b.hand) {
      const h = HOLD[b.held!], up = b.hand.visible && !this.hold;
      if (up) b.a2.rotation.x = h.reach + s * 0.15;
      b.a2.rotation.z = up ? h.out : 0;
      b.hand.rotation.set(-b.a2.rotation.x, 0, -b.a2.rotation.z); // túi và ví luôn đứng thẳng
    }
    b.b.position.y = this.seated ? 0.2 : moving ? Math.abs(Math.cos(this.phase)) * 0.045 : 0;
    if (this.seated) b.l1.rotation.x = b.l2.rotation.x = -1.35;
    b.b.scale.y = moving || this.still ? 1 : 1 + Math.sin(t * 2.2) * 0.008;
  }
}

export class Npc {
  body: Person;
  constructor(scene: THREE.Object3D, look: PersonLook, public id: string, public x: number, public z: number,
    private ry: number, public h: number, public idle: string, private still: boolean, private pace = 0) {
    this.home = x;
    this.body = person(scene, look);
    this.body.g.position.set(x, 0, z);
    this.body.g.rotation.y = ry;
  }
  /** hướng đứng do cảnh dựng sẵn đặt ra, không xoay theo người chơi */
  face: number | null = null;
  /** đang chạy tới đâu */
  goTo: [number, number] | null = null;
  /** cầm đèn đi theo cô ấy trong đêm mưa: không chặn đường, không bắt chuyện */
  follow = false;
  act: "" | "shy" | "laugh" | "sing" | "wave" = "";
  place(x: number, z: number, ry: number, y = 0) {
    this.x = this.home = x;
    this.z = z;
    this.ry = ry;
    this.goTo = null;
    this.body.g.position.set(x, y, z);
    this.body.g.rotation.y = ry;
  }
  /** Thay đồ, son hay bông tai: dựng lại thân, giữ nguyên chỗ đứng. */
  wear(look: PersonLook) {
    const old = this.body.g, on = old.visible;
    this.body = person(old.parent!, look);
    this.body.g.position.copy(old.position);
    this.body.g.rotation.copy(old.rotation);
    this.body.g.visible = on;
    old.removeFromParent();
    old.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
  }
  /** Người đứng xa thì thôi đổ bóng, đỡ một nửa số lần vẽ. */
  private shadow(on: boolean) {
    if (this.lit === on && this.litOn === this.body) return;
    this.lit = on;
    this.litOn = this.body;
    this.body.g.traverse((o) => (o.castShadow = on));
  }
  private lit = true;
  private litOn: Person | null = null;
  readonly r = 0.45;
  private home: number;
  /** đang cuống lên chạy qua chạy lại */
  worried = false;
  /** khách ngồi ghế: không xoay người, buồn thì cúi đầu nhìn tô súp */
  seated = false;
  happy = false;
  /** ngồi bệt xuống đất, không ngoảnh lại */
  low = false;
  /** bỏ bóng đổ cho đỡ nặng máy */
  plain = false;
  /** ôm đồ trước ngực */
  hug = false;
  get shown() { return this.body.g.visible; }
  set shown(on: boolean) { this.body.g.visible = on; }
  update(dt: number, t: number, p: THREE.Vector3) {
    const far = Math.hypot(p.x - this.x, p.z - this.z), near = far < 3.2, b = this.body;
    this.shadow(far < 11 && !this.follow && !this.plain);
    if (this.hug) b.a1.rotation.x = b.a2.rotation.x = -1.1;
    if (this.low) {
      b.b.position.y = -0.2;
      b.l1.rotation.x = b.l2.rotation.x = -1.45;
      b.a1.rotation.x = b.a2.rotation.x = -0.9;
      b.hd.rotation.x = 0.16;
      if (!this.still) b.hd.rotation.z = Math.sin(t * 1.1) * 0.05;
      return;
    }
    if (this.seated) {
      b.b.position.y = 0.2;
      b.l1.rotation.x = b.l2.rotation.x = -1.35;
      const side = near ? Math.max(-0.7, Math.min(0.7, turn(0, Math.atan2(p.x - this.x, p.z - this.z) - this.ry, 1))) : 0;
      b.hd.rotation.y += (side - b.hd.rotation.y) * Math.min(1, dt * 4);
      b.hd.rotation.x += ((this.happy ? 0 : near ? 0.15 : 0.38) - b.hd.rotation.x) * Math.min(1, dt * 4);
      if (!this.still) b.hd.rotation.z = this.happy ? Math.sin(t * 3 + this.x) * 0.1 : 0;
      return;
    }
    if (this.goTo) {
      const dx = this.goTo[0] - this.x, dz = this.goTo[1] - this.z, d = Math.hypot(dx, dz), k = Math.min(1, ((this.follow ? Math.max(3.9, d * 2.2) : 3.6) * dt) / (d || 1));
      this.x += dx * k;
      this.z += dz * k;
      b.g.position.set(this.x, b.g.position.y, this.z);
      b.g.rotation.y = turn(b.g.rotation.y, Math.atan2(dx, dz), dt * 10);
      b.l1.rotation.x = Math.sin(t * 13) * 0.8;
      b.l2.rotation.x = -b.l1.rotation.x;
      if (d < 0.1) this.goTo = null;
      return;
    }
    if (this.act) {
      // trên sân khấu: run cầm cập, bật cười, hoặc hát
      const go = this.still ? 0 : 1, a = this.act;
      b.g.rotation.y = turn(b.g.rotation.y, this.face ?? this.ry, dt * 6);
      b.l1.rotation.x = b.l2.rotation.x = 0;
      b.b.position.x = a === "shy" ? Math.sin(t * 42) * 0.007 * go : 0;
      b.b.position.y = a === "laugh" ? Math.abs(Math.sin(t * 10)) * 0.05 * go : a === "sing" ? Math.abs(Math.sin(t * 4.3)) * 0.04 * go : 0;
      b.b.rotation.z = a === "sing" ? Math.sin(t * 2.15) * 0.07 * go : 0;
      b.hd.rotation.x = a === "shy" ? 0.24 : a === "laugh" ? -0.16 : -0.08;
      b.hd.rotation.z = a === "shy" ? 0 : Math.sin(t * 2.15) * 0.08 * go;
      b.a1.rotation.set(a === "shy" ? -0.9 : 0, 0, a === "shy" ? 0.5 : a === "sing" ? -0.9 - Math.sin(t * 2.15) * 0.3 * go : -0.2);
      b.a2.rotation.set(a === "sing" ? -2.25 : a === "shy" ? -0.9 : 0, 0, a === "sing" || a === "shy" ? -0.45 : 0.2);
      if (a === "wave") for (const [arm, k] of [[b.a1, -1], [b.a2, 1]] as const) arm.rotation.set(0, 0, k * (1.85 + Math.sin(t * 9) * 0.4 * go));
      return;
    }
    if (this.face !== null) {
      b.g.rotation.y = turn(b.g.rotation.y, this.face, dt * 6);
      b.a2.rotation.z = turn(b.a2.rotation.z, 0, dt * 6);
      return;
    }
    b.g.rotation.y = turn(b.g.rotation.y, near ? Math.atan2(p.x - this.x, p.z - this.z) : this.ry, dt * 4);
    const run = this.worried && !near && !this.still;
    if (run) {
      const x = this.home + Math.sin(t * 2.2) * this.pace;
      b.g.rotation.y = turn(b.g.rotation.y, x > this.x ? Math.PI / 2 : -Math.PI / 2, dt * 14);
      this.x = b.g.position.x = x;
    }
    const s = run ? Math.sin(t * 13) * 0.8 : 0;
    b.l1.rotation.x = s;
    b.l2.rotation.x = -s;
    if (this.still) return;
    b.hd.rotation.z = Math.sin(t * 1.3 + this.x) * 0.05;
    if (this.follow || this.hug) { b.a2.rotation.z = turn(b.a2.rotation.z, 0, dt * 6); return; }
    b.a2.rotation.z = near ? 2.3 + Math.sin(t * 9) * 0.35 : turn(b.a2.rotation.z, 0, dt * 6);
  }
}

export class Dog {
  private mat = fadeMat(0.1);
  /** nhân độ sáng của lông, dùng khi cả cảnh tối đi */
  lit(k: number) { this.mat.color.setScalar(k); }
  body: ReturnType<typeof dogMake>;
  heading = 0;
  /** follow: đi theo; stay: ngồi ì tại chỗ; come: đang chạy lại */
  /** lead: dẫn đường, đợi nếu cô ấy cách quá 4 m; run: chạy theo điểm do cảnh dựng sẵn đặt ra */
  mode: "follow" | "stay" | "come" | "lead" | "run" = "follow";
  private path: [number, number][] = [];
  runTo: [number, number] = [0, 0];
  /** lăn một vòng: 0 tới 1 */
  tumble = 0;
  /** ngáp: 0 tới 1 */
  yawn = 0;
  /** vểnh tai, ngẩng đầu nghe ngóng về phía một điểm */
  hear: [number, number] | null = null;
  /** giữ nguyên hướng này, không ngoảnh theo người chơi */
  hold: number | null = null;
  private perk = 0;
  /** kẹt mông: cả người lắc qua lắc lại tại chỗ */
  stuck = false;
  private spot: [number, number] | null = null;
  private idle = 0;
  private phase = 0;
  private hop = 0;
  constructor(scene: THREE.Object3D, private still: boolean) {
    this.body = dogMake(scene, this.mat);
    this.leaf = put(this.body.hd, "", [
      [ball(0.13, 12, 8), "#e0892f", [0, 0, 0], [0, 0.4, 0.12], [1, 0.14, 0.62]],
      [cyl(0.01, 0.01, 0.12, 5), "#a9714b", [0.16, 0.02, -0.05], [0, 0.4, 1.4]],
    ], [0.02, 0.385, 0.05]);
    this.leaf.visible = false;
  }
  /** chiếc lá rơi trên đầu lúc ngồi đợi */
  leaf: THREE.Mesh;
  get shown() { return this.body.g.visible; }
  set shown(on: boolean) { this.body.g.visible = on; }
  get pos() { return this.body.g.position; }

  private tag: THREE.Mesh | null = null;
  /** Tấm thẻ có tên, treo dưới chiếc nơ. */
  label(name: string | null) {
    if (this.tag?.userData.name === name) return;
    if (this.tag) { this.tag.removeFromParent(); (this.tag.material as THREE.MeshStandardMaterial).map?.dispose(); }
    this.tag = null;
    if (!name) return;
    const map = canvasTex(256, 128, (g) => {
      g.fillStyle = "#ffe08a";
      g.fillRect(0, 0, 256, 128);
      g.fillStyle = "#7a3b2a";
      g.textAlign = "center";
      g.textBaseline = "middle";
      let size = 70;
      do g.font = `700 ${size}px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`; while (g.measureText(name).width > 220 && (size -= 4) > 16);
      g.fillText(name, 128, 68);
    });
    const s = new THREE.Shape(), w = 0.23, h = 0.115, r = 0.07;
    s.absarc(w - r, h - r, r, 0, Math.PI / 2);
    s.absarc(r - w, h - r, r, Math.PI / 2, Math.PI);
    s.absarc(r - w, r - h, r, Math.PI, Math.PI * 1.5);
    s.absarc(w - r, r - h, r, Math.PI * 1.5, Math.PI * 2);
    const face = new THREE.ShapeGeometry(s, 6), p = face.attributes.position, uv = face.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + w) / (2 * w), (p.getY(i) + h) / (2 * h));
    this.tag = new THREE.Mesh(face, new THREE.MeshStandardMaterial({ map, roughness: 0.5, side: THREE.DoubleSide }));
    this.tag.position.set(0, 0.2 - HIP[0], 0.83 - HIP[1]);
    this.tag.rotation.x = 0.3;
    this.tag.userData.name = name;
    this.tag.raycast = () => {};
    this.body.bd.add(this.tag);
  }

  private wrapped: THREE.Mesh | null = null;
  /** Chiếc khăn len đỏ quấn quanh cổ lúc còn ướt. */
  wrap(on: boolean) {
    // gốc của thân cún nằm ở hông, nên phải bù HIP thì khăn mới về đúng cổ
    if (on && !this.wrapped) this.wrapped = put(this.body.bd, "", [
      [ring(0.325, 0.085, 40), "#d8343f", [0, 0.68, 0.24], [2.07, 0, 0], [1.14, 1.05, 1]],
      [ring(0.335, 0.07, 40), "#e2444e", [0, 0.61, 0.24], [2.07, 0, 0], [1.2, 1.1, 1]],
      [ball(0.1, 18, 14), "#d8343f", [0.2, 0.43, 0.57], [0, 0.3, 0], [1, 0.9, 0.75]],
      [caps(0.085, 0.2), "#d8343f", [0.23, 0.29, 0.6], [0.12, 0.3, 0.12], [1, 1, 0.45]],
      ...[0.25, 0.2].map((y): Part => [caps(0.016, 0.13), "#ef7a80", [0.24, y, 0.635], [0, 0.3, Math.PI / 2 + 0.12]]),
    ], [0, -HIP[0], -HIP[1]]);
    if (this.wrapped) this.wrapped.visible = on;
  }

  /** Lông vàng dần theo chương: chương 1 gần xám, chương 8 vàng óng. */
  coat(chapter: number) { this.mat.userData.sat.value = Math.min(1, chapter / 8); }
  stay(x: number, z: number) { this.mode = "stay"; this.spot = [x, z]; }
  come() { this.mode = "come"; this.spot = null; }
  lead(path: [number, number][]) { this.mode = "lead"; this.path = [...path]; }
  get arrived() { return !this.path.length; }
  place(x: number, z: number) { this.pos.set(x, 0, z); this.mode = "follow"; this.path = []; }
  jump() { this.hop = 1; }

  update(dt: number, t: number, p: THREE.Vector3, trail: [number, number][], cam: THREE.Vector3) {
    const q = this.pos, far = Math.hypot(p.x - q.x, p.z - q.z);
    let aim: [number, number] | null = null, speed = far > 3 ? 5 : 3.9;
    if (this.mode === "stay") { aim = this.spot; trail.length = 0; }
    else if (this.mode === "come") {
      aim = [p.x, p.z];
      speed = 4.6;
      if (far < 1.3) { this.mode = "follow"; this.jump(); trail.length = 0; aim = null; }
    } else if (this.mode === "lead") {
      trail.length = 0;
      speed = 3.3;
      if (far < 4) aim = this.path[0] ?? null;
    } else if (this.mode === "run") { trail.length = 0; aim = this.runTo; speed = 5.4; }
    else if (far > 1.75 && trail.length) aim = trail[0];

    let moving = false;
    if (aim) {
      const dx = aim[0] - q.x, dz = aim[1] - q.z, d = Math.hypot(dx, dz), v = speed * dt;
      if (d <= v) { if (this.mode === "follow") trail.shift(); else if (this.mode === "stay") this.spot = null; else if (this.mode === "lead") this.path.shift(); }
      if (d > 1e-4) {
        const k = Math.min(1, v / d);
        q.x += dx * k;
        q.z += dz * k;
        if (d > 0.03) this.heading = turn(this.heading, Math.atan2(dx, dz), 1 - Math.exp(-dt * 10));
        moving = true;
      }
    }
    if (this.mode === "run") moving = true; // tai bay phấp phới suốt cuộc rượt đuổi
    if (moving) this.idle = 0;
    else {
      this.idle += dt;
      while (trail.length > 90) trail.shift();
      const look = this.mode === "stay" || this.mode === "lead" ? Math.atan2(p.x - q.x, p.z - q.z) : Math.atan2(cam.x - q.x, cam.z - q.z) - 0.35;
      if (this.hear) this.heading = turn(this.heading, Math.atan2(this.hear[0] - q.x, this.hear[1] - q.z), Math.min(1, dt * 7));
      else if (this.hold !== null) this.heading = turn(this.heading, this.hold, Math.min(1, dt * 7));
      else if (this.idle > 0.5) this.heading = turn(this.heading, look, Math.min(1, dt * 2.5));
    }

    const b = this.body;
    b.g.rotation.y = this.heading;
    this.phase += dt * (moving ? 16 : 0);
    const s = moving ? Math.sin(this.phase) : 0;
    b.sit += ((this.idle > 1 ? 1 : 0) - b.sit) * Math.min(1, dt * 6);
    const z = b.sit;
    this.hop = Math.max(0, this.hop - dt * 1.6);
    b.legs.forEach((l, i) => {
      l.rotation.x = (i === 0 || i === 3 ? s : -s) * 0.8;
      if (i > 1) l.position.set((i === 2 ? -1 : 1) * (0.25 + z * 0.07), 0.24, HIP[1] + z * 0.2); // ngồi thì chân sau duỗi ra trước
    });
    b.b.position.y = (moving ? Math.abs(Math.cos(this.phase)) * 0.05 : 0) + (this.still ? 0 : Math.abs(Math.sin(this.hop * Math.PI * 2)) * 0.3);
    const roll = this.tumble * Math.PI * 2;
    b.b.rotation.z = s * 0.07 + roll;
    b.b.rotation.y = this.stuck && !this.still ? Math.sin(t * 13) * 0.13 : 0;
    b.b.position.x = Math.sin(roll) * 0.5; // lăn quanh giữa thân chứ không quanh bàn chân
    b.b.position.y += 0.5 - Math.cos(roll) * 0.5;
    // ngồi: mông hạ sát đất, thân nhổm lên quanh hông, đầu đi theo cổ
    const up = z * 0.36, low = HIP[0] - z * 0.1, hy = HEAD[0] - HIP[0], hz = HEAD[1] - HIP[1];
    b.bd.rotation.x = -up;
    b.bd.position.y = low;
    b.hd.position.set(0, low + hy * Math.cos(up) + hz * Math.sin(up), HIP[1] - hy * Math.sin(up) + hz * Math.cos(up));
    b.tail.position.y = 0.573 - z * 0.2;
    this.perk += ((this.hear ? 1 : 0) - this.perk) * Math.min(1, dt * 9);
    b.hd.rotation.x = -this.yawn * 0.38 - this.perk * 0.22;
    b.e1.rotation.z = -this.perk * 0.85;
    b.e2.rotation.z = this.perk * 0.85;
    b.mouth.visible = this.yawn > 0.05;
    b.mouth.scale.setScalar(0.4 + this.yawn * 0.95);
    b.lids.visible = this.yawn > 0.3;
    if (this.still) return;
    const flap = moving ? Math.abs(Math.sin(this.phase)) * 0.55 : 0.04;
    b.tail.rotation.z = Math.sin(t * (moving ? 17 : 9)) * 0.55;
    b.hd.rotation.z = moving ? 0 : Math.sin(t * 1.1) * 0.09 * (1 - this.perk) + this.perk * 0.16;
    b.e1.rotation.z = -flap - this.perk * 0.85;
    b.e2.rotation.z = flap + this.perk * 0.85;
  }
}

/** Mèo Đậu. Chạy bằng những cú nhảy, có thể ngậm giày. */
export class Cat {
  body;
  shoe: THREE.Group;
  running = false;
  constructor(scene: THREE.Object3D, private still: boolean) {
    this.body = catMake(scene);
    this.shoe = grp(this.body.hd, 0, -0.17, 0.3);
    this.shoe.rotation.y = Math.PI / 2;
    const s = oneShoe(this.shoe, [0, 0, 0]);
    s.scale.setScalar(0.9);
    this.body.g.visible = false;
  }
  get pos() { return this.body.g.position; }
  set shown(on: boolean) { this.body.g.visible = on; }
  update(t: number) {
    const b = this.body;
    b.b.position.y = this.running ? Math.abs(Math.sin(t * 9)) * 0.28 : 0;
    b.b.rotation.x = this.running ? 0.35 + Math.sin(t * 18) * 0.18 : 0;
    if (!this.still) b.tail.rotation.y = Math.sin(t * (this.running ? 12 : 2)) * 0.4;
  }
}

export const LOOKS = {
  girl: { w: "girl", topWord: "shirt", hair: "#7a4a3a", style: "long", top: "#fff4e8", collar: "#f2607d", skirt: "#f2607d", shoe: "#e8453c", bow: "#ffd257" },
  hoa: { w: "seller", hair: "#4d3a55", style: "bun", top: "#2f9aa0", apron: "#e84f6e", pants: "#4a4a6a", shoe: "#a77bd0" },
  bo: { w: "cook", hair: "#4a342c", style: "cook", top: "#fffaf4", apron: "#f2b13e", pants: "#4a6272", shoe: "#5b3a48", tache: true, scale: 1.16 },
  seller_onion: { w: "seller", hair: "#3b2a2a", style: "braid", top: "#f2b13e", apron: "#4f9b8f", pants: "#6b5a7a", shoe: "#5b3a48" },
  seller_carrot: { w: "seller", hair: "#6a6a72", style: "bun", top: "#7bb07a", apron: "#f0813a", pants: "#4a4a6a", shoe: "#a9714b", glass: true },
  seller_salt: { w: "seller", hair: "#2f2a33", style: "short", top: "#8fc3e8", apron: "#d9705c", pants: "#4a6272", shoe: "#3d2a2e", tache: true },
  guest_a: { w: "student", hair: "#5a3a2e", style: "short", top: "#9b7fc4", pants: "#4a4a6a", shoe: "#5b3a48", glass: true },
  guest_b: { w: "girl", hair: "#b5713c", style: "braid", top: "#fff4e8", collar: "#4f9b8f", skirt: "#4f9b8f", shoe: "#e8453c" },
  guest_c: { w: "", hair: "#c9c3c9", style: "bun", top: "#d9705c", pants: "#6b5a7a", shoe: "#5b3a48" },
  teacher: { w: "", hair: "#4a342c", style: "bun", top: "#5b72c0", collar: "#fff6e8", skirt: "#4a4a6a", shoe: "#5b3a48", glass: true, scale: 1.06 },
  linh: { w: "student", hair: "#33324a", style: "braid", top: "#ffe08a", collar: "#fff6e8", skirt: "#5b72c0", shoe: "#4a4a6a", glass: true },
  linh_out: { w: "student", hair: "#33324a", style: "braid", top: "#ffe08a", collar: "#fff6e8", skirt: "#5b72c0", shoe: "#4a4a6a", glass: true, book: true },
  seller_son: { w: "seller", hair: "#8a4a5a", style: "bun", top: "#fce0da", collar: "#a77bd0", skirt: "#a77bd0", shoe: "#7a55a8", lip: "#e8453c", ear: "small" },
  seller_home: { w: "seller", hair: "#b9b0b8", style: "bun", top: "#fff4e0", apron: "#5f93b8", pants: "#6b5a7a", shoe: "#a9714b", glass: true },
  pupil_a: { w: "student", hair: "#8a5a3c", style: "short", top: "#8fcf9b", pants: "#4a6272", shoe: "#5b3a48" },
  pupil_b: { w: "student", hair: "#3b2a2a", style: "long", top: "#ff9db0", collar: "#fff6e8", skirt: "#e8a95c", shoe: "#e8453c" },
  pupil_c: { w: "student", hair: "#d9a05c", style: "short", top: "#8fc3e8", pants: "#6b5a7a", shoe: "#4a4a6a", glass: true },
  sender: { w: "", hair: "#2b2430", style: "straight", top: "#dcc3a1", coat: "#dcc3a1", scarf: "#d8343f", pants: "#4a3f4a", shoe: "#5b3a48" },
} satisfies Record<string, PersonLook>;

export const SHIRTS = [
  { id: "cream", hex: "#fff4e8", vi: "kem", pt: "creme", zh: "米色", py: "mǐsè" },
  { id: "yellow", hex: "#ffd46b", vi: "vàng", pt: "amarelo", zh: "黄色", py: "huángsè" },
  { id: "blue", hex: "#7fb2e6", vi: "xanh dương", pt: "azul", zh: "蓝色", py: "lánsè" },
  { id: "green", hex: "#8fcf9b", vi: "xanh lá", pt: "verde", zh: "绿色", py: "lǜsè" },
] as const;
export const SIZES = [
  { id: "s", fit: 0.94, vi: "nhỏ", pt: "pequeno", zh: "小号", py: "xiǎo hào" },
  { id: "m", fit: 1, vi: "vừa", pt: "médio", zh: "中号", py: "zhōng hào" },
  { id: "l", fit: 1.1, vi: "lớn", pt: "grande", zh: "大号", py: "dà hào" },
] as const;

export const LIPS = [
  { id: "red", hex: "#e0322f", vi: "đỏ", pt: "vermelho", zh: "红色", py: "hóngsè" },
  { id: "pink", hex: "#f2568a", vi: "hồng", pt: "rosa", zh: "粉色", py: "fěnsè" },
  { id: "orange", hex: "#ff7a45", vi: "cam", pt: "laranja", zh: "橙色", py: "chéngsè" },
] as const;
export const EARS = [
  { id: "small", vi: "đôi nhỏ", pt: "o par menor", zh: "小的那对", py: "xiǎo de nà duì" },
  { id: "big", vi: "đôi lớn", pt: "o par maior", zh: "大的那对", py: "dà de nà duì" },
] as const;
/** Linh với son và bông tai đã chọn, lưu chung chỗ trang phục: "lip_<màu>", "ear_<cỡ>". */
export function linhLook(outfit: string[], more: Partial<PersonLook> = {}): PersonLook {
  const get = (k: string) => outfit.find((x) => x.startsWith(k))?.slice(k.length);
  return { ...LOOKS.linh, lip: LIPS.find((x) => x.id === get("lip_"))?.hex, ear: EARS.find((x) => x.id === get("ear_"))?.id, ...more };
}

/** Trang phục lưu dạng "shirt_<màu>" hoặc "shirt_<màu>_<cỡ>", đồ mua ở tiệm dì Hoa dạng "wear_<mã từ>". */
export function girlLook(outfit: string[]): PersonLook {
  const [, color, size] = (outfit.find((x) => x.startsWith("shirt_")) ?? "").split("_");
  return { ...LOOKS.girl, top: SHIRTS.find((s) => s.id === color)?.hex ?? LOOKS.girl.top, fit: SIZES.find((s) => s.id === size)?.fit ?? 1, dress: worn(outfit, "dress"), bottom: worn(outfit, "bottom"), feet: worn(outfit, "feet"), neck: worn(outfit, "neck"), waist: worn(outfit, "waist"), back: worn(outfit, "back"), hand: worn(outfit, "hand") };
}
