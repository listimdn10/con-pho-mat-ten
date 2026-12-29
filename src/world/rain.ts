import * as THREE from "three";
import map from "../data/map.json";
import { ball, box, cyl, fadeMat, grp, mix, put, rbox, ring, type FadeMaterial, type Part, type V3 } from "./kit";
import { bench, paws } from "./props";

const R = map.rain;
export const LAMPS = R.lamps as [number, number][];
const TOP = 1.62; // bóng đèn cao bao nhiêu so với mặt đất
const H = 9; // chiều cao một lượt mưa

const glowTex = () => {
  const c = document.createElement("canvas"), g = c.getContext("2d")!;
  c.width = c.height = 128;
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, a] of [[0, 0.85], [0.25, 0.42], [0.6, 0.12], [1, 0]]) r.addColorStop(at, `rgba(255,168,70,${a})`);
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
};
let tex: THREE.Texture | null = null;
/** Ánh sáng giả: vẽ cộng màu, không thêm đèn thật để điện thoại khỏi nặng. */
const glow = () => ({ map: (tex ??= glowTex()), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });

/** Cái ô, gốc tọa độ ở chỗ tay cầm. */
export function umbrella(parent: THREE.Object3D, color: string, mat?: THREE.Material) {
  const p: Part[] = [[cyl(0.022, 0.022, 1.5, 8), "#8a5a3c", [0, 0.6, 0]], [ring(0.07, 0.022, 14, Math.PI), "#8a5a3c", [0.07, -0.15, 0], [0, 0, Math.PI]], [ball(0.035, 10, 8), "#fff6e8", [0, 1.4, 0]]];
  // tám múi, xen hai sắc cho dễ nhận ra
  for (let i = 0; i < 8; i++) {
    const g = new THREE.SphereGeometry(0.92, 4, 6, (i * Math.PI) / 4, Math.PI / 4, 0, Math.PI * 0.42);
    p.push([g, i % 2 ? color : mix(color, "#ffffff", 0.28), [0, 0.86, 0], [0, 0, 0], [1, 0.56, 1]]);
  }
  return put(parent, "umbrella", p, [0, 0, 0], 1, mat);
}

/** Đèn xách tay của người đi tìm cùng. */
export function handLamp(parent: THREE.Object3D) {
  const g = grp(parent, -0.33, 0.42, 0.3);
  put(g, "", [[rbox(0.17, 0.2, 0.17, 0.03), "#ffe3a0", [0, 0, 0]], [cyl(0.03, 0.14, 0.08, 6), "#4a6272", [0, 0.14, 0]], [box(0.2, 0.03, 0.2), "#4a6272", [0, -0.11, 0]], [ring(0.07, 0.012, 14), "#4a6272", [0, 0.23, 0]]], [0, 0, 0], 0, bright());
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ ...glow(), depthTest: false, opacity: 0.8 })); // không cắt vào mặt đất
  s.scale.setScalar(1.3);
  s.raycast = () => {};
  g.add(s);
  return g;
}
let brightMat: THREE.Material | null = null;
const bright = () => (brightMat ??= fadeMat(1, { emissive: "#c9893a", emissiveIntensity: 0.9 }));

/** Đêm mưa ở chương 7: hạt mưa, mười hai ngọn đèn nối nhau, dấu chân, ghế đá và chiếc ô đỏ. */
export class Rain {
  root: THREE.Group;
  /** món cần gọi tên ở đầu chương */
  brolly: THREE.Group;
  brollyMat: FadeMaterial;
  solids: [number, number, number][] = [...LAMPS.map(([x, z]): [number, number, number] => [x, z, 0.14]), [R.bench[0], R.bench[1], 0.95]];
  private drops: THREE.LineSegments;
  private bulbs: THREE.InstancedMesh;
  private pools: THREE.InstancedMesh;
  private halos: THREE.Points;
  private beads: THREE.Points;
  private print: THREE.Mesh;
  private gift: THREE.Group;
  /** đang có bao nhiêu hạt đèn trước ngọn đèn thứ i */
  private upto: number[] = [];
  private lit = 0;
  private pouring = true;
  private last: THREE.Mesh;
  private note: THREE.Mesh;
  private shown = 0;

  constructor(parent: THREE.Object3D, floor: (x: number, z: number) => number, private still: boolean) {
    this.root = grp(parent);
    const n = LAMPS.length, y = LAMPS.map(([x, z]) => floor(x, z)), m4 = new THREE.Matrix4();
    const iron = "#4a6272", posts: Part[] = LAMPS.flatMap(([x, z], i): Part[] => [
      [cyl(0.13, 0.17, 0.12, 12), iron, [x, y[i] + 0.06, z]], [cyl(0.035, 0.045, 1.4, 8), iron, [x, y[i] + 0.75, z]],
      [cyl(0.13, 0.1, 0.05, 6), iron, [x, y[i] + TOP - 0.17, z]], [cyl(0.03, 0.19, 0.13, 6), iron, [x, y[i] + TOP + 0.2, z]], [ball(0.035, 8, 6), iron, [x, y[i] + TOP + 0.28, z]],
    ]);
    put(this.root, "", posts, [0, 0, 0], 1);

    this.bulbs = new THREE.InstancedMesh(cyl(0.14, 0.1, 0.3, 6), new THREE.MeshBasicMaterial({ fog: false }), n);
    this.pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(5.4, 5.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial(glow()), n);
    LAMPS.forEach(([x, z], i) => {
      this.bulbs.setMatrixAt(i, m4.makeTranslation(x, y[i] + TOP, z));
      this.pools.setMatrixAt(i, m4.makeTranslation(x, y[i] + 0.05, z));
    });
    for (const m of [this.bulbs, this.pools]) { m.frustumCulled = false; m.raycast = () => {}; this.root.add(m); }

    const points = (pos: number[], size: number, opacity: number) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      const p = new THREE.Points(g, new THREE.PointsMaterial({ ...glow(), size, opacity, color: "#fff0d0" }));
      p.frustumCulled = false;
      p.raycast = () => {};
      this.root.add(p);
      return p;
    };
    this.halos = points(LAMPS.flatMap(([x, z], i) => [x, y[i] + TOP, z]), 2.6, 0.85);
    // dây hạt đèn nối từ ngọn này sang ngọn kế, võng ở giữa
    const bead: number[] = [];
    LAMPS.forEach(([x, z], i) => {
      this.upto.push(bead.length / 3);
      const to = LAMPS[i + 1];
      if (!to) return;
      const k = Math.round(Math.hypot(to[0] - x, to[1] - z) / 0.6);
      for (let j = 1; j < k; j++) {
        const t = j / k;
        bead.push(x + (to[0] - x) * t, y[i] + (y[i + 1] - y[i]) * t + TOP + 0.75 - Math.sin(t * Math.PI) * 0.35 - (1 - Math.min(1, Math.min(t, 1 - t) * 6)) * 0.5, z + (to[1] - z) * t);
      }
    });
    this.beads = points(bead, 0.42, 1);

    // mưa: hai lớp giống nhau chồng lên, trôi xuống rồi lặp lại, chỉ một lần vẽ
    const drop: number[] = [];
    for (let i = 0; i < 520; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.2 + Math.sqrt(Math.random()) * 15, x = Math.cos(a) * r, z = Math.sin(a) * r, h = Math.random() * H;
      for (const up of [0, H]) drop.push(x, h + up, z, x + 0.05, h + up + 0.42, z);
    }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute("position", new THREE.Float32BufferAttribute(drop, 3));
    this.drops = new THREE.LineSegments(dg, new THREE.LineBasicMaterial({ color: "#c3d3f5", transparent: true, opacity: 0.55, depthWrite: false, fog: false }));
    this.drops.frustumCulled = false;
    this.drops.raycast = () => {};
    this.root.add(this.drops);

    this.brollyMat = fadeMat(0);
    this.brolly = grp(this.root, R.umbrella[0], 0.75, R.umbrella[1]);
    const u = umbrella(this.brolly, "#ffcf4a", this.brollyMat);
    u.userData.thing = "umbrella";
    // giá cắm ô
    put(this.brolly, "", [[cyl(0.2, 0.24, 0.42, 16), "#5f93b8", [0, -0.52, 0]], [ring(0.2, 0.025, 20), "#fff6e8", [0, -0.31, 0], [Math.PI / 2, 0, 0]]]);

    const prints = (this.print = paws(this.root, R.paws));
    prints.material = new THREE.MeshBasicMaterial({ color: "#fff0c4", transparent: true, opacity: 0.6, depthWrite: false });
    prints.position.y = 0.2;

    this.last = paws(this.root, map.last.paws);
    this.last.material = prints.material;
    this.last.position.y = 0.2;
    // lá thư cuối, dựng trước cửa phòng
    this.note = put(this.root, "", [
      [rbox(0.74, 0.5, 0.035, 0.012), "#fff6e8", [0, 0, 0]],
      ...[-1, 1].map((k): Part => [box(0.42, 0.016, 0.008), "#c9566a", [k * 0.185, 0.12, 0.02], [0, 0, k * 0.6]]),
      [ball(0.065, 14, 10), "#d8343f", [0, 0.01, 0.025], [0, 0, 0], [1, 1, 0.4]],
    ], [map.last.letter[0], 0.36, map.last.letter[1]]);
    this.note.rotation.set(0.25, Math.PI - 0.12, 0, "YXZ");

    const [bx, bz, ry] = R.bench, b = bench(this.root);
    b.position.set(bx, 0.2, bz);
    b.rotation.y = ry;
    // chiếc ô đỏ dựng nghiêng bên ghế, cán buộc lá thư
    const g = (this.gift = grp(this.root, bx, 0.2, bz));
    g.rotation.y = ry;
    const red = grp(g, 0.35, 0.72, 0.05);
    red.rotation.set(0.1, 0, -0.3);
    umbrella(red, "#d8343f");
    const note = grp(g, -0.02, 0.92, 0.3);
    note.rotation.set(-0.12, 0, 0.08);
    put(note, "", [
      [rbox(0.62, 0.42, 0.03, 0.012), "#fff0dc", [0, 0, 0]],
      ...[-1, 1].map((k): Part => [box(0.36, 0.014, 0.008), "#c9566a", [k * 0.155, 0.1, 0.018], [0, 0, k * 0.6] as V3]),
      [ball(0.05, 14, 10), "#d8343f", [0, 0, 0.02], [0, 0, 0], [1, 1, 0.4]], [cyl(0.008, 0.008, 0.4, 5), "#c9566a", [0.24, 0.3, -0.06], [-0.3, 0, -0.35]],
    ]);
    this.set(0, true);
    this.show(false, false, false);
  }

  /** `prints`: Linh đã thấy dấu chân; `gift`: đã tới chỗ chiếc ô đỏ */
  show(on: boolean, prints: boolean, gift: boolean) {
    this.root.visible = on;
    this.print.visible = prints;
    this.gift.visible = gift;
    this.morning(false, false, false);
  }
  /** Chương 8: mưa đã tạnh. `prints`: vết chân tới gốc cây; `note`: lá thư cuối trước cửa. */
  morning(dry: boolean, prints: boolean, note: boolean) {
    this.pouring = this.drops.visible = !dry;
    this.last.visible = prints;
    this.note.visible = note;
  }

  /** Bao nhiêu ngọn đèn đã sáng; dây đèn chạy dần tới ngọn mới. */
  set(n: number, instant = false) {
    this.lit = n;
    const on = new THREE.Color("#ffe9b0"), off = new THREE.Color("#4c5478");
    for (let i = 0; i < LAMPS.length; i++) this.bulbs.setColorAt(i, i < n ? on : off);
    this.bulbs.instanceColor!.needsUpdate = true;
    this.pools.count = n;
    this.pools.visible = n > 0;
    this.halos.geometry.setDrawRange(0, n);
    if (instant) this.shown = this.goal;
    this.beads.geometry.setDrawRange(0, Math.floor(this.shown));
  }
  private get goal() { return this.lit ? this.upto[this.lit - 1] : 0; }

  /** Cho dây đèn chạy lại từ đầu, dùng khi nhìn từ trên cao. */
  rerun() { this.shown = 0; }
  /** Nhìn từ xa thì hạt đèn phải to hơn mới thấy; mưa thì thôi che. */
  aerial(on: boolean) {
    (this.beads.material as THREE.PointsMaterial).size = on ? 1.1 : 0.42;
    (this.halos.material as THREE.PointsMaterial).size = on ? 5 : 2.6;
    this.drops.visible = !on && this.pouring;
  }

  update(dt: number, p: THREE.Vector3) {
    if (!this.root.visible) return;
    if (this.shown < this.goal) {
      this.shown = Math.min(this.goal, this.shown + dt * (this.still ? 1e4 : 60));
      this.beads.geometry.setDrawRange(0, Math.floor(this.shown));
    }
    const d = this.drops.position;
    d.x = p.x;
    d.z = p.z;
    if (!this.still) d.y = d.y - dt * 11 < -H ? 0 : d.y - dt * 11;
  }
}
