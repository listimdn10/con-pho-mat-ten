import * as THREE from "three";
import map from "../data/map.json";
import { LOOKS, Npc } from "../actors/cast";
import { person } from "../actors/models";
import type { AreaId, Learn } from "../systems/types";
import { colorThing, fadeThings, type Area, type Door, type Thing, type Zone } from "./area";
import { canvasTex, ball, box, cyl, fadeMat, grp, MAT, merge, mix, POOLS, put, rbox, ring, rnd, townMat, type FadeMaterial, type Part, type V3 } from "./kit";
import { homeGoods } from "./furniture";
import { Rain } from "./rain";
import * as P from "./props";

type Sign = "home" | "hoa" | "son" | "bo" | "school";

const SIGNS: Record<Sign, { front: string; text: Record<Learn, string> }> = {
  hoa: { front: "#4fa79a", text: { pt: "Loja da Tia Hoa", zh: "花阿姨服装店" } },
  son: { front: "#a77bd0", text: { pt: "Cosméticos", zh: "口红店" } },
  bo: { front: "#e98a4b", text: { pt: "Bar do Tio Bo", zh: "阿波小吃店" } },
  home: { front: "#5f93b8", text: { pt: "Casa e Conforto", zh: "家居店" } },
  school: { front: "#7b8fd6", text: { pt: "Escola", zh: "学校" } },
};


/** Gọi đúng tên món nào ở chương 1 thì màu loang ra xung quanh món đó, bán kính chừng này. */
const SPREAD: Record<string, number> = { tree: 9.5, bench: 9.5, flower: 10, fountain: 24 };
/** Trời ngày: lúc đủ màu và lúc phố mất màu. */
const DAY = [["#7fc4e8", "#c3c1bd"], ["#cdebf3", "#d6d3ce"], ["#fdeeda", "#e6e2db"]], FOG = ["#d5ecef", "#d6d3ce"];

/** Lúc chỉ còn một quầng sáng, ánh sáng chung giảm đi chừng này. */
export const DARK = 0.76;

/** Phố nhìn từ trên: +x là đông, +z là nam. Đài phun nước ở gốc tọa độ. */
export class Town implements Area {
  id = "town" as const;
  root = new THREE.Group();
  npcs: Npc[];
  doors: Door[] = map.doors.map((d) => ({ door: true, to: d.to as AreaId, from: d.from, yaw: d.yaw, out: d.out as [number, number] | undefined, x: d.x, z: d.z, r: 0 }));
  entry: [number, number] = [-13.2, -3.1];
  gateOpen = false;
  private gate: THREE.Group[] = [];
  private posts: THREE.Mesh[] = [];
  private slide = 1;
  private pawsMesh: THREE.Mesh;
  private parkTrees: THREE.Group;
  private sun = new THREE.DirectionalLight("#ffe6bd", 0.92 * Math.PI);
  things: Thing[] = [];
  /** vật cản tròn [x, z, bán kính] */
  solids: [number, number, number][] = [];
  ground: THREE.Mesh;
  private square = townMat();
  private far = townMat();
  /** mây, dây cờ, dì Hoa và chú Bo: xám cùng trời cho tới khi đài phun nước có tên */
  private airMat = townMat();
  private air = { now: 1, goal: 1 };
  /** chữ trên bảng hiệu: 0 là gió thổi bay hết, 1 là đủ chữ */
  private letters = { now: 1, goal: 1, drawn: 1 };
  private learn: Learn = "pt";
  private spreads = Object.entries(SPREAD).map(([id, r]) => ({ id, r, on: false, k: 0 }));
  /** vật cùng loại với món ở chương 1 (mọi cái cây, mọi ghế, mọi bông hoa): gọi đúng tên thì cả loại lên màu */
  private kin: { id: string; base: FadeMaterial; mat: FadeMaterial }[] = [];
  /** Tách vật cùng loại trong khối đã gộp sang vật liệu riêng. `kinds`: mã từ của khối → món ở chương 1. */
  private kindred(root: THREE.Object3D, base: FadeMaterial, kinds: (w: string) => string | undefined) {
    root.traverse((o) => {
      const id = o instanceof THREE.Mesh && kinds(o.userData.w ?? "");
      if (!id) return;
      let kin = this.kin.find((x) => x.id === id && x.base === base);
      if (!kin) this.kin.push((kin = { id, base, mat: townMat() }));
      (o as THREE.Mesh).material = kin.mat;
    });
  }
  private paveMat: FadeMaterial;
  private signs: { key: Sign; mat: FadeMaterial }[] = [];
  private deco = {} as Record<Learn, THREE.Group>;
  private palms: THREE.Group;
  private clouds: THREE.Mesh[] = [];
  private drops: THREE.InstancedMesh;
  rain: Rain;
  private squareSat = { now: 1, goal: 1 };
  private hemi = new THREE.HemisphereLight("#e6f3ff", "#c9a68f", 0.72 * Math.PI);
  private skies: THREE.Texture[] = [];

  constructor(private scene: THREE.Scene, private still: boolean) {
    scene.add(this.root);
    this.parkTrees = grp(this.root);
    this.light();
    const pave = canvasTex(512, 512, (g) => {
      g.fillStyle = "#c7a491";
      g.fillRect(0, 0, 512, 512);
      const c = ["#e3c6b4", "#dfbfad", "#e7ccbb", "#dabaa8", "#e4c3b5"];
      for (let y = 0; y < 8; y++) for (let x = -1; x < 5; x++) {
        g.fillStyle = c[(x * 3 + y * 7 + 20) % 5];
        g.fillRect(x * 128 + (y % 2) * 64 + 2, y * 64 + 2, 124, 60);
      }
    });
    pave.wrapS = pave.wrapT = THREE.RepeatWrapping;
    pave.repeat.set(26, 26);
    this.paveMat = townMat({ map: pave, vertexColors: false, roughness: 0.95 });
    this.ground = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), this.paveMat);
    this.ground.rotation.x = -Math.PI / 2;
    this.ground.receiveShadow = true;
    this.root.add(this.ground);

    this.buildings();
    this.park();
    this.street();
    this.makeThings();
    this.palms = this.makePalms();
    this.stalls = this.makeMarket();
    this.makeItems();
    this.makeFest();
    this.drops = this.makeDrops();
    this.rain = new Rain(this.root, (x, z) => this.floor(x, z), still);
    const [ux, uz] = map.rain.umbrella;
    this.things.push({ id: "umbrella", word: "umbrella", zone: "square", x: ux, z: uz, r: 0.35, h: 2.3, mats: [this.rain.brollyMat], on: false, t: 0, locked: true });
    for (const l of ["pt", "zh"] as const) this.deco[l] = this.strings(l);
    for (const [x, y, z, s] of [[-22, 19, -46, 1.7], [6, 23, -50, 2], [30, 20, -38, 1.6], [-38, 20, 4, 1.7], [38, 21, 8, 1.6], [0, 22, 46, 1.8]]) {
      const m = P.cloud(this.root, [x, y, z]);
      m.material = this.airMat;
      m.scale.setScalar(s);
      m.lookAt(0, y, 0);
      this.clouds.push(m);
    }
    this.pawsMesh = P.paws(this.root, map.paws);
    this.pawsMesh.visible = false;
    this.npcs = map.npcs.map((n) => new Npc(this.root, LOOKS[(n.id === "linh" ? "linh_out" : n.id) as "hoa" | "bo"], n.id, n.x, n.z, n.ry, n.h, n.idle, still));
    for (const s of map.market.stalls) this.npcs.push(new Npc(this.root, LOOKS[`seller_${s.id as "onion"}`], `seller_${s.id}`, s.x + 0.85, s.z, -Math.PI / 2, 1.95, "idle_market", still));
    for (const n of this.npcs) if (n.id === "hoa" || n.id === "bo") n.body.g.traverse((o) => { if (o instanceof THREE.Mesh && o.material === MAT) o.material = this.airMat; });
    this.market(false);
  }

  private light() {
    const s = this.scene;
    const sky = (c: [string, string, string]) => canvasTex(8, 256, (g) => {
      const a = g.createLinearGradient(0, 0, 0, 256);
      c.forEach((x, i) => a.addColorStop([0, 0.6, 1][i], x));
      g.fillStyle = a;
      g.fillRect(0, 0, 8, 256);
    });
    this.skies = [sky(DAY.map((c) => c[0]) as [string, string, string]), sky(["#2f2f6e", "#7d5a9e", "#f0a27c"]), sky(["#161c42", "#2b3468", "#4d5088"]), sky(["#7c8fc4", "#d3b3c6", "#ffdcb8"])];
    s.background = this.skies[0];
    s.fog = new THREE.Fog(FOG[0], 38, 95);
    // Cường độ trong skill-ui.md dành cho r128; bản Three.js mới cần nhân thêm π.
    s.add(this.hemi);
    const sun = this.sun;
    sun.position.set(-17, 24, 17);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 27, bottom: -27, near: 1, far: 80 });
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.09;
    s.add(sun, sun.target);
  }

  private buildings() {
    const root = grp(this.root) as THREE.Group;
    const at = (g: THREE.Object3D, x: number, z: number, ry: number) => { g.position.set(x, 0, z); g.rotation.y = ry; };
    const E = Math.PI / 2, W = -Math.PI / 2, N = Math.PI;
    const sign = (key: Sign) => {
      const mat = townMat( { vertexColors: false });
      this.signs.push({ key, mat });
      return mat;
    };
    const hoa = P.shop(root, { wall: "#ffe2c4", roof: "#d9705c", shutter: "#7fb9ac", front: SIGNS.hoa.front, awning: "#f0657d" }, sign("hoa"), P.hoaGoods);
    const son = P.shop(root, { wall: "#fbd3da", roof: "#9b7fc4", shutter: "#c89ad0", front: SIGNS.son.front, awning: "#a77bd0" }, sign("son"), P.sonGoods);
    const bo = P.shop(root, { wall: "#fff0b8", roof: "#4f9b8f", shutter: "#e8a95c", front: SIGNS.bo.front, awning: "#f2b13e" }, sign("bo"), P.boGoods);
    at(hoa, -16, 0, E);
    at(son, -16, 11.6, E);
    at(bo, 16, 0, W);
    // Nhà thường, để phố kín bốn phía. Khe giữa quán chú Bo và nhà phía bắc là con hẻm của người gửi thư.
    at(P.house(root, 8, "#cfe6f3", "#7d8fc4", "#5f86c0"), -16, -10, E);
    at(P.house(root, 8, "#e3d8f3", "#9b7fc4", "#9b7fc4"), 16, -12.4, W);
    at(P.house(root, 11, "#cfe9e2", "#7d8fc4", "#5aa39a"), 16, 11.6, W);
    at(P.house(root, 11, "#ffd9c9", "#d9705c", "#a32f3c"), 0, 19.2, N); // phòng của cô ấy
    at(P.shop(root, { wall: "#ffe7c8", roof: "#d9705c", shutter: "#dd9360", front: SIGNS.home.front, awning: "#8fc3e8" }, sign("home"), homeGoods), 11.6, 19.2, N);
    at(P.house(root, 11, "#d3e8f5", "#7d8fc4", "#6a93c9"), -11.6, 19.2, N);
    at(P.house(root, 14, "#ffd9e0", "#9b7fc4", "#c878a0"), 29, -7, W);
    // phía sau công viên
    at(P.house(root, 14, "#fff0c4", "#d9705c", "#e0a04a"), -24, -36, 0);
    at(P.house(root, 14, "#dff0c8", "#4f9b8f", "#7bb07a"), -9, -38, 0);
    at(P.house(root, 14, "#ffe7c8", "#d9705c", "#dd9360"), 7, -38, 0);
    at(P.house(root, 14, "#d3e8f5", "#7d8fc4", "#6a93c9"), 23, -36, 0);
    merge(root, this.far);
  }

  private park() {
    const root = grp(this.root);
    put(root, "", [
      [rbox(44, 0.24, 20, 0.2), "#f3e2d2", [0, 0.02, -24.6]],
      [rbox(20, 0.3, 19.4, 0.2), "#a8d882", [-12, 0.05, -24.6]],
      [rbox(20, 0.3, 19.4, 0.2), "#a8d882", [12, 0.05, -24.6]],
    ], [0, 0, 0], 2);
    const hedge: Part[] = [];
    for (let i = 0; i < 30; i++) {
      const x = -14.5 + i;
      if (Math.abs(x) < 2) continue;
      hedge.push([ball(0.62, 12, 9), i % 2 ? "#7cc36a" : "#6fb560", [x, 0.45, -13.4], [0, i, 0], [1, 0.95, 0.75]]);
    }
    // cổng công viên, còn đóng ở chương 1
    for (const x of [-1.9, 1.9]) this.posts.push(put(this.root, "", [[rbox(0.4, 2.6, 0.4, 0.08), "#fff6e8", [0, 1.3, 0]], [ball(0.27), "#ffd98a", [0, 2.8, 0]]], [x, 0, -13.4], 2, this.far));
    for (const s of [-1, 1]) {
      const g = grp(this.root, s * 1.7, 0, -13.4), p: Part[] = [];
      for (let i = 0; i < 5; i++) p.push([cyl(0.045, 0.045, 1.5 + i * 0.11, 8), "#4a6272", [-s * (0.12 + i * 0.36), 0.8 + i * 0.055, 0]]);
      for (const y of [0.35, 1.3]) p.push([box(1.66, 0.08, 0.08), "#4a6272", [-s * 0.84, y, 0]]);
      put(g, "", p, [0, 0, 0], 3, this.far);
      this.gate.push(g);
    }
    put(root, "", hedge);
    // sân khấu ở phía đông công viên
    put(root, "", [
      [rbox(7, 0.9, 4.4, 0.15), "#d98a6a", [15, 0.6, -28]],
      [rbox(7.4, 4.2, 0.3, 0.1), "#b98be0", [15, 2.9, -30.2]],
      [rbox(7.8, 0.6, 4.8, 0.15), "#f0657d", [15, 5, -28.2]],
      ...[-3.4, 3.4].map((x): Part => [cyl(0.13, 0.13, 4.2, 12), "#fff6e8", [15 + x, 2.9, -26.2]]),
    ]);
    // trường học ở phía tây công viên
    const school = P.house(root, 12, "#fff6e8", "#d9705c", "#5b72c0");
    school.position.set(-18.1, 0, map.school.gate[1]);
    school.rotation.y = Math.PI / 2;
    const sign = townMat({ vertexColors: false }), gate = this.schoolGate = grp(this.root, map.school.gate[0], 0, map.school.gate[1]);
    this.signs.push({ key: "school", mat: sign });
    P.schoolGate(gate, sign, map.school.half, map.school.end);
    for (const g of [root, gate]) {
      g.traverse((o) => (o.castShadow = false));
      merge(g, this.far);
    }
    const trees = this.parkTrees, [cx, cz] = map.catTree;
    for (const [x, z, s] of map.parkTrees) P.tree(grp(trees, x, 0.1, z), s).rotation.y = rnd() * 6;
    P.tree(grp(trees, cx, 0.1, cz), 1.15);
    put(trees, "tree", [[cyl(0.09, 0.14, 1.9, 10), "#a9714b", [cx + 0.95, 2.05, cz + 0.55], [0, -0.5, -1.45]]]); // cành cho Mèo Đậu ngồi
    trees.traverse((o) => (o.receiveShadow = true));
    merge(trees, this.far);
    this.kindred(trees, this.far, () => "tree");
    this.parkSolids = [...map.parkTrees.map(([x, z]) => [x, z, 0.5]), [cx, cz, 0.5], [15, -28, 4.2], ...this.schoolFence()] as [number, number, number][];
    this.shade(false);
  }

  private street() {
    const root = grp(this.root);
    put(root, "", [
      [ring(4.3, 0.22, 56), "#f6b8a8", [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.3]],
      [ring(5.1, 0.14, 56), "#fff1df", [0, 0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.3]],
      [rbox(3, 0.1, 1.3, 0.05), "#f2b7a6", [0, 0.03, 18.3]],
    ], [0, 0, 0], 2);
    for (const [x, z] of map.lamps) { P.streetLamp(root, x, z); this.solids.push([x, z, 0.25]); }
    for (const [x, z, s] of map.trees) { P.tree(grp(root, x, 0, z), s).rotation.y = rnd() * 6; this.solids.push([x, z, 0.5]); }
    for (const [x, z, ry] of map.benches) { const b = P.bench(root); b.position.set(x, 0, z); b.rotation.y = ry; this.solids.push([x, z, 1]); }
    for (const [x, z, ry] of map.planters) { const f = P.flowers(root); f.position.set(x, 0, z); f.rotation.y = ry; this.solids.push([x, z, 1]); }
    const [cx, cz] = map.cafe;
    P.cafe(root).position.set(cx, 0, cz);
    this.solids.push([cx, cz, 0.85], [cx - 1.15, cz + 0.2, 0.4], [cx + 1.15, cz + 0.1, 0.4]);
    merge(root, this.square);
    this.kindred(root, this.square, (w) => ({ tree: "tree", apple: "tree", bench: "bench", flower: "flower", pot: "flower" })[w]);
  }

  private makeThings() {
    const make: Record<string, (g: THREE.Group) => void> = { tree: (g) => P.tree(g), bench: (g) => P.bench(g), flower: (g) => P.flowers(g), fountain: (g) => P.fountain(g), fish: (g) => P.fishStand(g) };
    for (const t of map.things) {
      const g = grp(this.root, t.x, t.zone === "park" ? 0.2 : 0, t.z);
      g.rotation.y = t.ry;
      make[t.id](g);
      const mat = fadeMat(0);
      merge(g, mat);
      g.traverse((o) => { o.userData.thing = t.id; });
      this.things.push({ id: t.id, word: t.id, zone: (t.zone ?? "square") as Zone, x: t.x, z: t.z, r: t.r, h: t.h, mats: [mat], on: false, t: 0 });
      this.solids.push([t.x, t.z, t.r]);
    }
  }

  /** Cổng trường để riêng một khối: cảnh nhìn từ cửa sổ lớp phải cất nó đi kẻo chắn ống kính. */
  schoolGate!: THREE.Group;
  private schoolFence() {
    const { gate: [x, z], half, end } = map.school, out: [number, number, number][] = [];
    for (let d = half; d <= end + 0.5; d += 0.5) out.push([x, z - d, 0.28], [x, z + d, 0.28]);
    return out;
  }

  /** Đồng hồ, cặp và sách trên đường đi học, chỉ có từ chương 4. */
  private makeItems() {
    const make = { clock: P.streetClock, backpack: P.backpack, book: P.bigBook };
    for (const s of map.school.items) {
      const zone = (s.zone ?? "square") as Zone, y = zone === "park" ? 0.2 : 0, g = grp(this.root, s.x, y, s.z), mat = fadeMat(0);
      g.rotation.y = s.ry;
      make[s.id as "clock"](g, [0, 0, 0], mat).userData.thing = s.id;
      this.things.push({ id: s.id, word: s.id, zone, x: s.x, z: s.z, r: s.r, h: s.h, mats: [mat], on: false, t: 0, locked: true });
      this.items[s.id] = g;
    }
    this.schoolDay(false, []);
  }
  private items: Record<string, THREE.Group> = {};
  /** `taken`: những món cô ấy đã cầm theo */
  schoolDay(open: boolean, taken: string[]) {
    for (const [id, g] of Object.entries(this.items)) {
      g.visible = open && !taken.includes(id);
      this.thing(id)!.locked = !open;
    }
  }

  /* ---------- đêm hội ở sân khấu ---------- */

  /** Dây đèn quanh sân khấu, có từ chương 5; gọi đúng tên thì đèn có màu, tới lúc diễn mới sáng. */
  private makeFest() {
    const { stage: [x, z], lights: [lx, lz] } = map.fest, mat = fadeMat(0), root = (this.festRoot = grp(this.root, x, 0, z)), glow = (this.glowRoot = grp(root));
    const wire: Part[] = [], bulbs: Part[] = [], col = ["#ffd257", "#f2607d", "#8fdcec", "#a5dd86"];
    const run = (a: V3, b: V3, sag: number, n: number) => {
      const at = (t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * sag, a[2] + (b[2] - a[2]) * t];
      for (let i = 0; i < n; i++) {
        const p = at(i / n), q = at((i + 1) / n), m = at((i + 0.5) / n);
        wire.push([cyl(0.016, 0.016, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]), 5), "#5b3a48", m, [0, 0, Math.atan2(q[1] - p[1], q[0] - p[0]) - Math.PI / 2]]);
        bulbs.push([ball(0.1, 10, 8), col[i % 4], [m[0], m[1] - 0.12, m[2]]]);
      }
    };
    for (const [a, b] of [[-3.8, -1.27], [-1.27, 1.27], [1.27, 3.8]]) run([a, 4.7, 2.3], [b, 4.7, 2.3], 0.45, 6);
    for (let i = 0; i < 14; i++) bulbs.push([ball(0.085, 10, 8), col[i % 4], [-3.3 + i * 0.507, 0.95, 2.24]]);
    put(root, "lights", [...wire, ...bulbs], [0, 0, 0], 0, mat).userData.thing = "lights";
    this.things.push({ id: "lights", word: "lights", zone: "park", x: lx, z: lz, r: 1.6, h: 2.2, mats: [mat], on: false, t: 0, locked: true });

    // ánh sáng giả: vẽ cộng màu, không thêm đèn thật để điện thoại khỏi nặng
    const lit = (color: string, opacity: number) => new THREE.MeshBasicMaterial({ color, opacity, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const cones: Part[] = [], halo: Part[] = bulbs.map(([, c, p]) => [ball(0.17, 10, 8), c, p]);
    for (const k of [-1, 0, 1]) cones.push([new THREE.CylinderGeometry(0.12, 1.15, 3.7, 28, 1, true), "#ffffff", [k * 2.3, 2.95, 0.2], [0, 0, -k * 0.12]], [new THREE.CircleGeometry(1.15, 32), "#ffffff", [k * 2.5, 1.07, 0.2], [-Math.PI / 2, 0, 0]]);
    put(glow, "", cones, [0, 0, 0], 0, lit("#ffdf9a", 0.2));
    put(glow, "", halo, [0, 0, 0], 0, Object.assign(lit("#ffffff", 0.75), { vertexColors: true }));
    // lá thư dựng ở mép sân khấu sau khi hát xong
    this.note = grp(root, 0.1, 1.27, 1.85);
    this.note.rotation.set(-0.3, 0.12, 0);
    put(this.note, "", [
      [rbox(0.62, 0.42, 0.03, 0.012), "#f2929c", [0, 0, 0]],
      ...[-1, 1].map((k): Part => [box(0.36, 0.014, 0.008), "#c9566a", [k * 0.155, 0.1, 0.018], [0, 0, k * 0.6]]),
      [ball(0.05, 14, 10), "#d8343f", [0, 0, 0.02], [0, 0, 0], [1, 1, 0.4]],
    ]);
    this.letter(false);
    this.fest(false, false);
  }
  private note!: THREE.Group;
  letter(on: boolean) { this.note.visible = on; }
  /** Mặt đất cao bao nhiêu: cỏ và lối đi trong công viên nhô lên khỏi mặt phố. */
  floor(x: number, z: number) {
    const slab = (x0: number, x1: number, z0: number, z1: number, h: number) => h * Math.max(0, Math.min(1, Math.min(x - x0, x1 - x, z - z0, z1 - z) / 0.25));
    return Math.max(slab(-22, 22, -34.6, -14.6, 0.14), slab(2, 22, -34.3, -14.9, 0.2), slab(-22, -2, -34.3, -14.9, 0.2));
  }
  private festRoot!: THREE.Group;
  private glowRoot!: THREE.Group;
  /** `up`: đã treo đèn; `ready`: đã tới lúc gọi tên chúng */
  fest(up: boolean, ready: boolean) {
    this.festRoot.visible = up;
    this.thing("lights")!.locked = !ready;
  }
  /** bật đèn sân khấu */
  glow(on: boolean) { this.glowRoot.visible = on; }

  private pool: THREE.Mesh | null = null;
  /** Khán đài tối dần (`k` từ 0 đến 1), chỉ còn quầng sáng dưới chân một người. Đèn chiếu chỉ có trên sân khấu. */
  spot(x: number, z: number, k: number) {
    if (!this.pool) {
      const c = document.createElement("canvas"), g = c.getContext("2d")!;
      c.width = c.height = 128;
      const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      for (const [at, a] of [[0, 1], [0.45, 0.8], [0.75, 0.3], [1, 0]]) r.addColorStop(at, `rgba(255,214,140,${a})`);
      g.fillStyle = r;
      g.fillRect(0, 0, 128, 128);
      this.pool = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.8).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      this.root.add(this.pool);
    }
    this.pool.visible = true;
    this.pool.position.set(x, 0.23, z); // mặt cỏ công viên cao 0,2
    (this.pool.material as THREE.MeshBasicMaterial).opacity = k * 0.9;
    this.hemi.intensity = 0.8 * Math.PI * (1 - DARK * k);
    this.sun.intensity = 0.5 * Math.PI * (1 - DARK * k);
  }
  spotOff() {
    if (this.pool) this.pool.visible = false;
    this.evening(true);
  }

  /** Ánh sáng trong phòng cô ấy: `k` = 0 là tối om, 1 là đèn đã bật. */
  indoor(k: number) {
    const mix = (a: string, b: string) => new THREE.Color(a).lerp(new THREE.Color(b), k);
    this.scene.background = this.skies[1];
    this.hemi.color.copy(mix("#8f9ad6", "#fff0dc"));
    this.hemi.groundColor.copy(mix("#4a4468", "#d9a582"));
    this.hemi.intensity = (0.4 + 0.4 * k) * Math.PI;
    this.sun.color.copy(mix("#8f9ee0", "#ffd9a8"));
    this.sun.intensity = (0.16 + 0.5 * k) * Math.PI;
  }

  /** Trời tối dần về đêm hội. */
  evening(on: boolean) {
    this.scene.background = this.skies[on ? 1 : 0];
    if (on) this.scene.fog!.color.set("#a97f9c"); else this.paintDay();
    this.hemi.color.set(on ? "#b7aef0" : "#e6f3ff");
    this.hemi.groundColor.set(on ? "#a8788c" : "#c9a68f");
    this.hemi.intensity = (on ? 0.8 : 0.72) * Math.PI;
    this.sun.color.set(on ? "#ffae86" : "#ffe6bd");
    this.sun.intensity = (on ? 0.5 : 0.92) * Math.PI;
  }

  /** Đêm mưa: trời xanh thẫm, đất ướt. `k` từ 0 đến 1: bao nhiêu phần đèn đã sáng lại. */
  storm(k: number) {
    this.scene.background = this.skies[2];
    this.scene.fog!.color.set("#333b70");
    this.hemi.color.set("#93a0e6");
    this.hemi.groundColor.set("#5c5684");
    this.hemi.intensity = (0.5 + 0.12 * k) * Math.PI;
    this.sun.color.set("#a9b6f2");
    this.sun.intensity = 0.2 * Math.PI;
  }
  /** Rạng đông ở chương 8: `k` = 0 là lúc trời hửng, 1 là nắng sớm. */
  dawn(k: number) {
    const mix = (a: string, b: string) => new THREE.Color(a).lerp(new THREE.Color(b), k);
    this.scene.background = this.skies[k < 0.5 ? 3 : 0];
    this.scene.fog!.color.copy(mix("#b9b4d0", "#d5ecef"));
    this.hemi.color.copy(mix("#c3c9ee", "#fff0dc"));
    this.hemi.groundColor.copy(mix("#8d83a4", "#cfa68c"));
    this.hemi.intensity = (0.62 + 0.12 * k) * Math.PI;
    this.sun.color.copy(mix("#ffc9b0", "#ffe0ae"));
    this.sun.intensity = (0.3 + 0.6 * k) * Math.PI;
  }
  /** Đất ướt thì bóng hơn. */
  wet(on: boolean) { this.paveMat.roughness = on ? 0.45 : 0.95; }
  /** Nhìn cả phố từ trên cao thì sương mù phải lùi ra xa. */
  aerial(on: boolean) {
    Object.assign(this.scene.fog!, on ? { near: 120, far: 220 } : { near: 38, far: 95 });
    this.rain.aerial(on);
    this.sun.shadow.autoUpdate = !on; // nhìn từ xa thì giữ bóng cũ, đỡ một nửa số lần vẽ
  }
  /** Chớp: cả cảnh sáng lóa lên, `k` từ 0 đến 1. */
  flash(k: number) { this.hemi.intensity = (0.8 + 1.5 * k) * Math.PI; }
  /** Đêm mưa làm cả những món đã có màu cũng nhạt đi. */
  dim(k: number) {
    for (const h of this.things) if (h.on && h.t >= 1 && h.id !== "umbrella") h.mats.forEach((m) => (m.userData.sat.value = k));
  }

  /** Khán giả đêm hội: gộp thành hai khối nhún so le, chỉ dựng khi cần. */
  crowd(on: boolean) {
    if (on && !this.crowds.length) {
      const seats: [keyof typeof LOOKS, number, number][] = [["hoa", -3.3, 4.6], ["pupil_a", -2.3, 4.3], ["bo", 2.9, 5], ["pupil_b", 1.7, 4.4], ["teacher", -2.9, 5.9], ["pupil_c", 3.9, 4.4], ["guest_c", -4.3, 5.5], ["seller_onion", 0.3, 5.9]];
      for (const k of [0, 1]) {
        const g = grp(this.root, map.fest.stage[0], 0.2, map.fest.stage[1]);
        seats.forEach(([id, x, z], i) => {
          if (i % 2 !== k) return;
          const p = person(g, LOOKS[id]);
          p.g.position.set(x, 0, z);
          p.g.rotation.y = Math.PI + x * 0.09;
          if (i % 3 === 0) p.a1.rotation.z = p.a2.rotation.z = 0; else { p.a1.rotation.set(-0.9, 0, 0.5); p.a2.rotation.set(-0.9, 0, -0.5); }
        });
        g.traverse((o) => { o.userData = {}; o.castShadow = o.receiveShadow = false; }); // một kiểu duy nhất thì gộp được thành một khối
        merge(g, this.crowdMat);
        this.crowds.push(g);
      }
    }
    this.crowds.forEach((g) => (g.visible = on));
  }
  private crowds: THREE.Group[] = [];
  private crowdMat = fadeMat(1);

  /** Chợ phiên trước quán chú Bo, chỉ họp từ chương 3. */
  private makeMarket() {
    const root = grp(this.root), fixed = grp(root);
    for (const s of map.market.stalls) {
      const st = grp(fixed, s.x, 0, s.z), g = grp(root, s.x - 0.1, 0.92, s.z), mat = fadeMat(0);
      st.rotation.y = g.rotation.y = -Math.PI / 2;
      P.stall(st, s.awning);
      P.goods(g, s.id, mat);
      g.traverse((o) => { o.userData.thing = s.id; });
      this.things.push({ id: s.id, word: s.id, zone: "market", x: s.x - 0.2, z: s.z, r: 0.9, h: 1.7, mats: [mat], on: false, t: 0 });
      this.stallSolids.push([s.x, s.z - 0.7, 0.55], [s.x, s.z, 0.55], [s.x, s.z + 0.7, 0.55]);
    }
    merge(fixed, this.square);
    return root;
  }
  market(open: boolean) {
    this.stalls.visible = open;
    this.things.forEach((t) => t.zone === "market" && (t.locked = !open));
    this.npcs.forEach((n) => n.id.startsWith("seller_") && (n.shown = open));
  }
  private stalls: THREE.Group;
  private stallSolids: [number, number, number][] = [];

  private makePalms() {
    const root = grp(this.root);
    for (const [x, z, s] of map.palms) P.palm(grp(root, x, 0, z), s).rotation.y = rnd() * 6;
    merge(root, this.square);
    this.kindred(root, this.square, () => "tree");
    return root;
  }

  private makeDrops() {
    const mat = fadeMat(0, { vertexColors: false, color: "#8fdcec", roughness: 0.3, transparent: true, opacity: 0.85 });
    this.thing("fountain")!.mats.push(mat);
    const d = new THREE.InstancedMesh(ball(0.055, 8, 6), mat, 132);
    d.frustumCulled = false;
    d.visible = false; // chưa có tên thì đài cũng chưa phun nước
    this.root.add(d);
    return d;
  }

  /** Dây trang trí theo tiếng đang học: cờ cho tiếng Bồ, đèn lồng cho tiếng Trung. */
  private strings(l: Learn) {
    const root = grp(this.root);
    const p: Part[] = [];
    for (const z of [5.4, -5.2]) {
      const n = 26, x0 = -15.8, x1 = 15.8;
      const at = (i: number) => {
        const t = i / n;
        return [x0 + (x1 - x0) * t, 5.7 - Math.sin(t * Math.PI) * 1.1] as const;
      };
      for (let i = 0; i < n; i++) {
        const [x, y] = at(i), [x2, y2] = at(i + 1);
        p.push([cyl(0.018, 0.018, Math.hypot(x2 - x, y2 - y), 5), "#5b3a48", [(x + x2) / 2, (y + y2) / 2, z], [0, 0, Math.atan2(y2 - y, x2 - x) - Math.PI / 2]]);
        if (i % 2 === 0) continue;
        if (l === "pt") {
          p.push([new THREE.ConeGeometry(0.24, 0.5, 3), ["#ffd257", "#3aa7a0", "#f2607d", "#fffaf2"][(i >> 1) % 4], [x, y - 0.27, z], [Math.PI, 0, 0], [1, 1, 0.2]]);
        } else {
          p.push([ball(0.27, 14, 10), "#e8453c", [x, y - 0.38, z], [0, 0, 0], [1, 0.85, 1]]);
          for (const d of [0.14, 0.62]) p.push([cyl(0.12, 0.12, 0.07, 12), "#ffd257", [x, y - d, z]]);
        }
      }
    }
    put(root, l === "pt" ? "flags" : "lantern", p, [0, 0, 0], 1, this.airMat);
    return root;
  }

  thing(id: string) { return this.things.find((t) => t.id === id); }

  /** Tô màu một món. instant dùng khi nạp lại tiến độ. */
  color(id: string, instant = false) {
    colorThing(this.thing(id), instant);
    if (id === "fountain") this.drops.visible = true;
  }

  /** Độ đậm của cả quảng trường, và của những khu chưa mở. */
  mood(square: number, far: number, instant = false) {
    this.squareSat.goal = square;
    if (instant) this.squareSat.now = square;
    this.farGoal = far;
    if (instant) this.far.userData.sat.value = far;
  }
  private farGoal = 1;

  /** Trời, mây, dây cờ và chữ trên bảng hiệu: 1 là đủ màu, đủ chữ. */
  sky(k: number, letters = k, instant = false) {
    this.air.goal = k;
    this.letters.goal = letters;
    if (!instant) return;
    this.air.now = k;
    this.letters.now = letters;
    this.airMat.userData.sat.value = k;
    this.paintDay();
    this.write();
  }
  private paintDay() {
    const k = this.air.now, tex = this.skies[0], g = (tex.image as HTMLCanvasElement).getContext("2d")!, a = g.createLinearGradient(0, 0, 0, 256);
    DAY.forEach(([c, grey], i) => a.addColorStop([0, 0.6, 1][i], mix(grey, c, k)));
    g.fillStyle = a;
    g.fillRect(0, 0, 8, 256);
    tex.needsUpdate = true;
    if (this.scene.background === tex) this.scene.fog!.color.set(mix(FOG[1], FOG[0], k));
  }

  /** Những vùng quanh món đã gọi tên. Vùng mới thì loang dần ra, trừ khi nạp lại tiến độ. */
  spread(ids: string[], instant = false) {
    this.spreads.forEach((s, i) => {
      const at = this.thing(s.id)!, p = POOLS.value[i];
      s.on = ids.includes(s.id);
      p.x = at.x;
      p.y = at.z;
      if (!s.on) { p.z = -10; s.k = 0; }
      else if (instant) { p.z = s.r; s.k = 1; }
      else p.z = Math.max(0, p.z);
    });
  }

  dress(l: Learn) {
    this.deco.pt.visible = l === "pt";
    this.deco.zh.visible = l === "zh";
    this.palms.visible = l === "pt";
    this.learn = l;
    this.write();
  }

  /** Viết chữ lên bảng hiệu. Lúc chữ đang bay thì từng chữ rời bảng lần lượt từ trái sang phải. */
  private write() {
    const k = (this.letters.drawn = this.letters.now);
    for (const s of this.signs) {
      s.mat.map?.dispose();
      s.mat.map = canvasTex(1024, 158, (g) => {
        g.fillStyle = mix(SIGNS[s.key].front, "#000000", 0.25);
        g.fillRect(0, 0, 1024, 158);
        g.fillStyle = "#fff6e4";
        g.font = '700 92px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif';
        g.textBaseline = "middle";
        const text = SIGNS[s.key].text[this.learn];
        if (k >= 1) {
          g.textAlign = "center";
          g.fillText(text, 512, 85);
          return;
        }
        let x = 512 - g.measureText(text).width / 2;
        [...text].forEach((c, i, all) => {
          const gone = Math.max(0, Math.min(1, (1 - k) * 2 - i / all.length)), w = g.measureText(c).width;
          if (gone < 1) {
            g.save();
            g.globalAlpha = 1 - gone;
            if (!this.still) { g.translate(x + gone * gone * 260, 85 - gone * 60); g.rotate(gone * 0.9); } else g.translate(x, 85);
            g.fillText(c, 0, 0);
            g.restore();
          }
          x += w;
        });
      });
      s.mat.needsUpdate = true;
    }
  }

  free(x: number, z: number, pad = 0.38) {
    const inside = (b: { x0: number; x1: number; z0: number; z1: number }) => x > b.x0 && x < b.x1 && z > b.z0 && z < b.z1;
    if (!inside(map.bounds) && !(this.gateOpen && (inside(map.gate) || inside(map.park) || inside(map.school.yard)))) return false;
    const clear = (c: [number, number, number]) => Math.hypot(x - c[0], z - c[1]) > c[2] + pad;
    if (this.palms.visible && !map.palms.every(([px, pz]) => clear([px, pz, 0.25]))) return false; // cây cọ chỉ có khi học tiếng Bồ
    if (this.items.clock.visible && !clear([map.school.items[0].x, map.school.items[0].z, 0.35])) return false;
    return this.solids.every(clear) && (!this.stalls.visible || this.stallSolids.every(clear)) && this.parkSolids.every(clear) && (!this.rain.root.visible || this.rain.solids.every(clear)) && this.npcs.every((n) => !n.shown || n.follow || clear([n.x, n.z, n.r]));
  }
  private parkSolids: [number, number, number][] = [];

  zone(z: number, x: number): Zone {
    const m = map.market.zone;
    return z < -13.4 ? "park" : this.stalls.visible && x > m.x0 && z > m.z0 && z < m.z1 ? "market" : "square";
  }

  clamp(cam: THREE.Vector3, p: THREE.Vector3) {
    // sát mặt tiền thì trượt sang bên cho khỏi chui vào mái hiên, vẫn giữ khoảng cách
    const far = Math.hypot(cam.x - p.x, cam.z - p.z);
    const park = p.z < -13, x = Math.max(park ? -17 : -11.8, Math.min(park ? 17 : 11.8, cam.x));
    if (x !== cam.x) {
      if (Math.abs(cam.z - p.z) > 1) this.slide = Math.sign(cam.z - p.z); // giữ nguyên bên đã chọn để không giật qua lại
      cam.z = p.z + this.slide * Math.sqrt(Math.max(0, far * far - (x - p.x) ** 2));
    }
    // lùi hết cỡ thì nâng cao lên
    const z = Math.max(this.gateOpen ? -34 : -12.6, Math.min(p.x > 5 && p.z > 6 ? 15.6 : 18.2, cam.z)); // mái hiên tiệm đồ gia dụng nhô ra phố
    cam.y += Math.min(3, Math.abs(cam.z - z) * 0.6);
    cam.x = x;
    cam.z = z;
    this.dodge(cam, p);
    // cột và cánh cổng nằm giữa camera với nhân vật thì tạm ẩn
    const k = (-13.4 - p.z) / (cam.z - p.z || 1e-6), cross = p.x + (cam.x - p.x) * k;
    this.posts.forEach((m, i) => (m.visible = this.gate[i].visible = !(k > 0 && k < 1.15 && Math.abs(cross - m.position.x) < 1)));
  }

  /** Tán cây hay mái sạp chắn giữa camera và cô ấy thì kéo camera lại gần, đứng trước vật chắn. */
  private dodge(cam: THREE.Vector3, p: THREE.Vector3) {
    const dx = cam.x - p.x, dy = cam.y - 1.35, dz = cam.z - p.z, L = Math.hypot(dx, dy, dz);
    let best = L;
    for (const [x, y, z, r, market] of this.covers) {
      if (market && !this.stalls.visible) continue;
      const ox = p.x - x, oy = 1.35 - y, oz = p.z - z, c = ox * ox + oy * oy + oz * oz - r * r;
      if (c <= 0) continue; // cô ấy đang đứng ngay bên dưới
      const b = (ox * dx + oy * dy + oz * dz) / L, h = b * b - c;
      if (h > 0 && -b - Math.sqrt(h) > 0) best = Math.min(best, -b - Math.sqrt(h));
    }
    if (best >= L) return;
    const k = Math.max(2.6, best - 0.15) / L;
    if (k < 1) cam.set(p.x + dx * k, 1.35 + dy * k, p.z + dz * k);
  }
  /** những khối che tầm nhìn: [x, y, z, bán kính, chỉ có khi họp chợ] */
  private covers: [number, number, number, number, boolean?][] = [
    ...[...map.trees, ...map.parkTrees, [map.things[0].x, map.things[0].z, 1], [...map.catTree, 1.15]].map(([x, z, s]): [number, number, number, number] => [x, 3.4 * s, z, 1.95 * s]),
    [map.cafe[0], 3.05, map.cafe[1], 1.6],
    ...[-1.7, 0, 1.7].map((d): [number, number, number, number] => [map.school.gate[0], 2.8, map.school.gate[1] + d, 1]), // cổng trường
    ...map.market.stalls.flatMap((s) => [-0.75, 0.75].map((d): [number, number, number, number, boolean] => [s.x - 0.1, 2.6, s.z + d, 0.95, true])),
  ];

  openGate(on: boolean, instant = false) {
    this.gateOpen = on;
    if (instant) this.gate.forEach((g, i) => (g.rotation.y = on ? (i ? -1.5 : 1.5) : 0));
  }
  paws(on: boolean) { this.pawsMesh.visible = on; }

  /** Vùng đổ bóng chỉ phủ được một nơi: quảng trường hoặc công viên. */
  shade(park: boolean) {
    const z = park ? -24 : 0;
    this.sun.position.set(-17, 24, 17 + z);
    this.sun.target.position.set(0, 0, z);
    this.parkTrees.traverse((o) => (o.castShadow = park && o instanceof THREE.Mesh));
  }
  dispose() {} // phố luôn ở trong bộ nhớ, chỉ ẩn đi

  private m4 = new THREE.Matrix4();
  update(dt: number, t: number) {
    fadeThings(this.things, dt);
    if (this.gateOpen) this.gate.forEach((g, i) => (g.rotation.y += ((i ? -1.5 : 1.5) - g.rotation.y) * Math.min(1, dt * 3)));
    const s = this.squareSat, far = this.far.userData.sat;
    s.now += Math.sign(s.goal - s.now) * Math.min(Math.abs(s.goal - s.now), dt * 0.5);
    far.value += Math.sign(this.farGoal - far.value) * Math.min(Math.abs(this.farGoal - far.value), dt * 0.4);
    this.square.userData.sat.value = this.paveMat.userData.sat.value = s.now;
    this.signs.forEach((x) => (x.mat.userData.sat.value = far.value));
    const toward = (v: { now: number; goal: number }, step: number) => (v.now += Math.sign(v.goal - v.now) * Math.min(Math.abs(v.goal - v.now), step));
    if (this.air.now !== this.air.goal) {
      this.airMat.userData.sat.value = toward(this.air, dt * 0.6);
      this.paintDay();
    }
    if (this.letters.now !== this.letters.goal) toward(this.letters, dt * 0.6);
    if (this.letters.drawn !== this.letters.now && (Math.abs(this.letters.drawn - this.letters.now) > 0.03 || this.letters.now === this.letters.goal)) this.write();
    this.spreads.forEach((x, i) => { const p = POOLS.value[i]; if (x.on && p.z < x.r) p.z = Math.min(x.r, p.z + (dt * x.r) / 1.5); if (x.on) x.k = Math.min(1, x.k + dt / 1.5); });
    for (const x of this.kin) x.mat.userData.sat.value = Math.max(x.base.userData.sat.value, this.spreads.find((s) => s.id === x.id)!.k);
    if (!this.still) this.crowds.forEach((g, i) => (g.position.y = g.visible ? 0.2 + Math.abs(Math.sin(t * 4.3 + i * 1.5)) * 0.05 : 0));
    if (this.drops.visible) {
      for (let i = 0; i < 132; i++) {
        const top = i < 44, n = top ? 8 : 22, a = ((i % n) / n) * Math.PI * 2 + (top ? 0 : 0.1);
        const k = this.still ? ((i * 7) % 22) / 22 : (t * 0.75 + i * 0.618) % 1;
        const r0 = top ? 0.1 : 0.62, r1 = top ? 0.95 : 1.95, y0 = top ? 2.8 : 2.62, y1 = top ? 1.86 : 0.62;
        const r = r0 + (r1 - r0) * k, y = y0 + (y1 - y0) * k * k + Math.sin(k * Math.PI) * (top ? 0.5 : 0.32);
        this.drops.setMatrixAt(i, this.m4.makeTranslation(Math.cos(a) * r, y, Math.sin(a) * r));
      }
      this.drops.instanceMatrix.needsUpdate = true;
    }
    if (!this.still) this.clouds.forEach((c, i) => (c.position.x += dt * 0.12 * (i % 2 ? 1 : -1)));
  }
}

