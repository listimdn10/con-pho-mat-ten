import * as THREE from "three";
import { ball, box, caps, cyl, grp, lathe, mix, put, rbox, ring, type Part, type V3 } from "../world/kit";
import { bowParts } from "../world/props";
import { GOWNS, HOLD, PANTS, carryParts, feet, packStraps, trim } from "./clothes";

export interface PersonLook {
  w: string;
  hair: string;
  style: "long" | "short" | "bun" | "braid" | "cook" | "straight";
  top: string;
  shoe: string;
  collar?: string;
  skirt?: string;
  apron?: string;
  pants?: string;
  bow?: string;
  coat?: string;
  scarf?: string;
  tache?: boolean;
  glass?: boolean;
  book?: boolean;
  /** màu son */
  lip?: string;
  ear?: "small" | "big";
  /** đang hát: há miệng, tay cầm micro */
  sing?: boolean;
  scale?: number;
  /** mã từ của áo, nếu áo chạm được để học */
  topWord?: string;
  /** độ rộng của áo: 1 là vừa */
  fit?: number;
  /** mã từ của váy liền, quần và giày mua ở tiệm dì Hoa */
  dress?: string;
  bottom?: string;
  neck?: string;
  waist?: string;
  back?: string;
  hand?: string;
  feet?: string;
}
export interface Person {
  g: THREE.Group;
  b: THREE.Group;
  hd: THREE.Group;
  l1: THREE.Group;
  l2: THREE.Group;
  a1: THREE.Group;
  a2: THREE.Group;
  /** món đang cầm ở tay phải, balo sau lưng; tạm ẩn khi truyện cần chỗ đó */
  hand?: THREE.Group;
  back?: THREE.Group;
  /** mã từ của món đang cầm */
  held?: string;
}
export interface DogBody {
  g: THREE.Group;
  b: THREE.Group;
  bd: THREE.Group;
  hd: THREE.Group;
  e1: THREE.Group;
  e2: THREE.Group;
  tail: THREE.Group;
  legs: THREE.Group[];
  /** miệng há và mí mắt khi ngáp */
  mouth: THREE.Group;
  lids: THREE.Object3D;
  bow: THREE.Object3D;
  sit: number;
}

export interface CatBody { g: THREE.Group; b: THREE.Group; hd: THREE.Group; tail: THREE.Group }

/* Mọi nhân vật quay mặt về +z. */
const SK = "#ffdcc2";
export function person(root: THREE.Object3D, o: PersonLook): Person {
  const g = grp(root),
    b = grp(g),
    hd = grp(b, 0, 1.12, 0),
    a = { g, b, hd } as Person;
  const h = o.hair,
    h2 = mix(h, "#ffffff", 0.14);
  const gown = o.dress ? GOWNS[o.dress]?.() : undefined, trousers = !gown && o.bottom ? PANTS[o.bottom] : undefined;
  const fit = gown ? 1 : o.fit ?? 1, top = gown?.bare ? SK : gown?.color ?? o.top;
  put(b, gown ? o.dress! : o.topWord ?? o.w, [
    [
      lathe(
        [
          [0.02, 0.3],
          [0.24, 0.3],
          [0.25, 0.36],
          [0.19, 0.6],
          [0.15, 0.76],
          [0.02, 0.8],
        ],
        22,
      ),
      top,
      [0, 0.8 * (1 - (fit + 1) / 2), 0],
      [0, 0, 0],
      [fit, (fit + 1) / 2, fit],
    ],
    ...(o.collar && !gown ? [[ring(0.14, 0.035, 20), o.collar, [0, 0.75, 0], [1.5708, 0, 0]] as Part] : []),
    ...(gown?.parts ?? []),
  ]);
  if (trousers) put(b, o.bottom!, trousers.hip.map(([g, c, t, r]) => [g, c, t && [t[0], t[1], t[2] * Math.max(1, fit)], r, [Math.max(1, fit), 1, Math.max(1, fit)]]));
  else if (o.skirt && !gown)
    put(b, "skirt", [
      [
        lathe(
          [
            [0.2, 0.55],
            [0.235, 0.52],
            [0.4, 0.27],
            [0.38, 0.25],
            [0.2, 0.3],
          ],
          26,
        ),
        o.skirt,
      ],
      [ring(0.385, 0.018, 30), mix(o.skirt, "#ffffff", 0.5), [0, 0.29, 0], [1.5708, 0, 0]],
    ]);
  if (o.coat)
    put(b, o.w, [
      [
        lathe(
          [
            [0.02, 0.74],
            [0.16, 0.74],
            [0.24, 0.55],
            [0.3, 0.2],
            [0.34, 0.12],
            [0.3, 0.1],
            [0.02, 0.12],
          ],
          26,
        ),
        o.coat,
      ],
      [ball(0.02), mix(o.coat, "#000000", 0.35), [0, 0.5, 0.262]],
      [ball(0.02), mix(o.coat, "#000000", 0.35), [0, 0.36, 0.285]],
    ]);
  if (o.scarf && o.style == "straight")
    // khăn quàng ra ngoài tóc
    put(b, o.w, [
      [ring(0.37, 0.085, 30), o.scarf, [0, 0.79, -0.09], [1.5708, 0, 0], [1.05, 1, 1.15]],
      [rbox(0.15, 0.46, 0.06, 0.04), o.scarf, [-0.13, 0.53, -0.52], [0.06, 0, 0.08]],
      [rbox(0.15, 0.05, 0.065, 0.02), mix(o.scarf, "#ffffff", 0.45), [-0.147, 0.35, -0.53], [0.06, 0, 0.08]],
    ]);
  else if (o.scarf)
    put(b, o.w, [
      [ring(0.2, 0.09, 24), o.scarf, [0, 0.77, -0.02], [1.5708, 0, 0]],
      [rbox(0.13, 0.42, 0.06, 0.04), o.scarf, [-0.1, 0.52, -0.27], [0.16, 0, 0.08]],
      [rbox(0.13, 0.05, 0.065, 0.02), mix(o.scarf, "#ffffff", 0.45), [-0.115, 0.36, -0.3], [0.16, 0, 0.08]],
    ]);
  if (o.apron)
    put(b, "apron", [
      [rbox(0.3, 0.44, 0.05, 0.05), "#fff8ee", [0, 0.5, 0.225], [-0.17, 0, 0]],
      ...[
        [-0.07, 0.56],
        [0.07, 0.45],
        [-0.04, 0.36],
      ].map(([x, y]): Part => [ball(0.024, 8, 6), o.apron!, [x, y, 0.262]]),
    ]);
  const leg = (s: number) => {
      const l = grp(b, s * 0.11, 0.33, 0);
      put(l, o.w, [
        [caps(0.07, 0.14), o.pants || SK, [0, -0.1, 0]],
        ...(trousers?.leg ?? []),
        ...(o.feet ? feet(o.feet, SK) : [[ball(0.1), o.shoe, [0, -0.27, 0.035], [0, 0, 0], [0.9, 0.62, 1.35]] as Part]),
      ]);
      return l;
    },
    arm = (s: number) => {
      const l = grp(b, s * 0.17, 0.69, 0);
      put(l, o.w, [
        [caps(0.058, 0.2), top, [s * 0.035, -0.1 * fit, 0], [0, 0, s * 0.24], [fit, fit, fit]],
        [ball(0.064), SK, [s * 0.082, -0.26, 0]],
      ]);
      return l;
    };
  a.l1 = leg(-1);
  a.l2 = leg(1);
  a.a1 = arm(-1);
  a.a2 = arm(1);
  if (o.sing) put(a.a2, "", [[cyl(0.028, 0.036, 0.2, 12), "#4a4a6a", [0.08, -0.34, 0.02]], [ball(0.062, 14, 10), "#c9c3c9", [0.08, -0.46, 0.02]]]);
  const f: Part[] = [
    [ball(0.41, 30, 22), SK, [0, 0, 0], [0, 0, 0], [1.02, 0.95, 0.96]],
    [ball(0.07), SK, [-0.41, -0.05, 0]],
    [ball(0.07), SK, [0.41, -0.05, 0]],
  ];
  for (const s of [-1, 1])
    f.push(
      [ball(0.05), "#38222b", [s * 0.155, -0.035, 0.362], [0, s * 0.38, 0], [0.85, 1.28, 0.45]],
      [ball(0.017, 8, 6), "#ffffff", [s * 0.155 + 0.014, -0.002, 0.387]],
      [ball(0.055), "#ff9d99", [s * 0.255, -0.14, 0.295], [0, s * 0.7, 0], [1.15, 0.7, 0.3]],
    );
  f.push([ball(0.02), "#f0b596", [0, -0.085, 0.4]]);
  const lip = o.lip ?? "#8c3b46";
  if (o.sing) f.push([ball(0.058, 16, 12), "#7a2436", [0, -0.155, 0.362], [0.3, 0, 0], [0.85, 1, 0.4]], [ring(0.055, o.lip ? 0.018 : 0.011, 24), lip, [0, -0.155, 0.372], [0.3, 0, 0], [0.85, 1, 1]]);
  else if (!o.tache) f.push([ring(0.045, o.lip ? 0.02 : 0.011, 12, 3.1416), lip, [0, -0.13, 0.374], [0.2, 0, 3.1416]]);
  if (o.lip && !o.sing) f.push([ball(0.03, 12, 8), lip, [0, -0.173, 0.366], [0.4, 0, 0], [1.2, 0.6, 0.5]]);
  if (o.ear) for (const s of [-1, 1]) f.push(
    [ball(0.034, 12, 10), "#ffd257", [s * 0.43, -0.12, 0.13]],
    ...(o.ear === "big" ? [[ring(0.085, 0.02, 24), "#ffd257", [s * 0.45, -0.22, 0.14], [0, s * 0.5, 0]] as Part, [ball(0.035, 12, 10), "#f2607d", [s * 0.455, -0.31, 0.145]] as Part] : [[ball(0.03, 12, 10), "#8fdcec", [s * 0.435, -0.18, 0.135]] as Part]),
  );
  if (o.glass) for (const s of [-1, 1]) f.push([ring(0.092, 0.014, 24), "#4a3560", [s * 0.155, -0.035, 0.388], [0, s * 0.3, 0]]);
  if (o.glass) f.push([box(0.13, 0.018, 0.018), "#4a3560", [0, -0.02, 0.415]]);
  put(hd, o.w, f);
  const H: Part[] = [[new THREE.SphereGeometry(0.445, 30, 18, 0, 6.2832, 0, 1.75), h, [0, 0.035, -0.035], [-0.5, 0, 0], [1.03, 1, 1]]];
  if (o.style != "cook")
    for (let i = 0; i < 7; i++) {
      const t = (i - 3) / 3;
      H.push([
        ball(0.13, 14, 10),
        i % 2 ? h2 : h,
        [t * 0.31, 0.235 - Math.abs(t) * 0.09, 0.33 - Math.abs(t) * 0.13],
        [0.35, t * 0.7, t * 0.45],
        [0.85, 1.02, 0.45],
      ]);
    }
  if (o.style == "long") {
    H.push([ball(0.4, 22, 16), h, [0, -0.24, -0.17], [0, 0, 0], [1, 1.12, 0.62]]);
    for (const s of [-1, 1]) H.push([caps(0.085, 0.36), h, [s * 0.36, -0.17, 0.02], [0, 0, s * -0.05]]);
    for (let i = 0; i < 7; i++)
      H.push([ball(0.11, 12, 8), i % 2 ? h2 : h, [(i - 3) * 0.105, -0.58, -0.18 + Math.abs(i - 3) * 0.015], [0, 0, 0], [1, 1.15, 0.9]]);
  }
  if (o.style == "short")
    H.push(
      [ball(0.4, 22, 16), h, [0, -0.1, -0.13], [0, 0, 0], [1.06, 0.95, 0.72]],
      [caps(0.085, 0.2), h, [-0.37, -0.12, 0.02]],
      [caps(0.085, 0.2), h, [0.37, -0.12, 0.02]],
    );
  if (o.style == "straight") {
    // tóc dài thẳng ngang lưng, cài nơ nhỏ: nhân vật này chủ yếu được nhìn từ phía sau
    H.push([ball(0.4, 22, 16), h, [0, -0.1, -0.12], [0, 0, 0], [1.06, 0.95, 0.78]]);
    for (let i = -5; i <= 5; i++) {
      const a = i * 0.36;
      H.push([caps(0.1, 0.62 - Math.abs(i) * 0.03), i % 2 ? mix(h, "#ffffff", 0.06) : h, [Math.sin(a) * 0.36, -0.36 + Math.abs(i) * 0.015, -Math.cos(a) * 0.33 - 0.04], [Math.cos(a) * 0.05, 0, Math.sin(a) * 0.05]]);
    }
    for (const s of [-1, 1]) H.push([ball(0.1, 14, 10), "#e8505a", [s * 0.1, 0.16, -0.46], [0, 0, -s * 0.35], [1.05, 0.72, 0.42]]);
    H.push([ball(0.045, 12, 8), "#b8303c", [0, 0.16, -0.49]]);
  }
  if (o.style == "bun")
    H.push(
      [ball(0.17), h2, [0, 0.52, -0.1]],
      [ring(0.12, 0.035, 18), "#f2607d", [0, 0.41, -0.09], [1.4, 0, 0]],
      [ball(0.2), h, [0, -0.12, -0.33], [0, 0, 0], [1.6, 1.2, 0.7]],
    );
  if (o.style == "braid")
    for (const s of [-1, 1]) {
      for (let i = 0; i < 4; i++)
        H.push([ball(0.095 - i * 0.008, 14, 10), i % 2 ? h2 : h, [s * (0.4 + i * 0.008), -0.12 - i * 0.125, 0.04]]);
      H.push([ball(0.045), "#3aa7a0", [s * 0.42, -0.61, 0.04]], [ball(0.05), h, [s * 0.42, -0.68, 0.04]]);
    }
  if (o.style == "cook")
    H.push(
      [ball(0.3), h, [0, -0.1, -0.22], [0, 0, 0], [1.2, 0.9, 0.7]],
      [cyl(0.3, 0.32, 0.2, 24), "#ffffff", [0, 0.4, -0.05]],
      [ball(0.33, 20, 14), "#ffffff", [0, 0.56, -0.05], [0, 0, 0], [1.1, 0.62, 1.1]],
      [ring(0.31, 0.03), "#e8453c", [0, 0.33, -0.05], [1.5708, 0, 0]],
    );
  put(hd, "hair", H);
  if (o.tache)
    put(
      hd,
      o.w,
      [-1, 1].map((s) => [ball(0.09, 14, 10), h, [s * 0.08, -0.135, 0.385], [0, s * 0.3, -s * 0.3], [1.15, 0.5, 0.45]]),
    );
  if (o.bow)
    put(
      hd,
      "bow",
      [
        [ball(0.12, 14, 10), o.bow, [-0.11, 0, 0], [0, 0, 0.35], [1, 0.8, 0.42]],
        [ball(0.12, 14, 10), o.bow, [0.11, 0, 0], [0, 0, -0.35], [1, 0.8, 0.42]],
        [ball(0.055), mix(o.bow, "#e08a20", 0.5), [0, 0, 0.03]],
      ],
      [0.02, 0.4, -0.32],
    );
  if (o.book) {
    a.a1.rotation.x = -1.05;
    a.a2.rotation.x = -1.05;
    put(b, "book", [
      [rbox(0.34, 0.25, 0.07, 0.03), "#7b6fd0", [0, 0.56, 0.33], [-0.35, 0, 0]],
      [box(0.3, 0.21, 0.05), "#fff8ee", [0, 0.565, 0.345], [-0.35, 0, 0]],
      [rbox(0.34, 0.25, 0.02, 0.02), "#8f84e0", [0, 0.57, 0.375], [-0.35, 0, 0]],
    ]);
  }
  for (const id of [o.neck, o.waist]) if (id) put(b, id, trim(id, fit));
  if (o.back) {
    a.back = grp(b);
    const pack = put(a.back, o.back, carryParts(o.back), [0, 0.3, -0.42]);
    pack.rotation.y = Math.PI;
    put(a.back, o.back, packStraps());
  }
  if (o.hand) {
    const h = HOLD[o.hand];
    a.held = o.hand;
    a.hand = grp(a.a2, 0.082, -0.27, 0);
    a.hand.rotation.order = "ZYX"; // gỡ đúng thứ tự góc xoay của tay để món luôn đứng thẳng
    put(a.hand, o.hand, carryParts(o.hand), [0, h.drop, 0.03]).scale.setScalar(h.size);
  }
  if (o.scale) g.scale.setScalar(o.scale);
  return a;
}

/** Một chùm lông liền khối chạy theo đường cong: có rãnh dọc, thuôn ở ngọn. `rad` là bán kính dọc đường. */
function plume(pts: V3[], rad: number[], n: number, amp: number, flat = 1) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), S = 18, U = 32, P: number[] = [], I: number[] = [], f = c.computeFrenetFrames(S);
  for (let j = 0; j <= S; j++) {
    const t = j / S, o = c.getPoint(t), k = t * (rad.length - 1), q = Math.min(rad.length - 2, Math.floor(k)), R = rad[q] + (rad[q + 1] - rad[q]) * (k - q);
    for (let i = 0; i <= U; i++) {
      const a = (i / U) * Math.PI * 2, w = R * (1 + amp * (Math.abs(Math.cos((a * n) / 2 + t * 2)) - 0.6));
      const v = o.clone().addScaledVector(f.normals[j], Math.cos(a) * w).addScaledVector(f.binormals[j], Math.sin(a) * w * flat);
      P.push(v.x, v.y, v.z);
      if (i < U && j < S) { const m = j * (U + 1) + i, b = m + U + 1; I.push(m, m + 1, b, b, m + 1, b + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3));
  g.setIndex(I);
  g.computeVertexNormals();
  return g;
}

/** Hông sau, điểm tựa khi cún ngồi. Dog.update dùng để tính chỗ đặt đầu. */
export const HIP = [0.3, -0.34], HEAD = [0.89, 0.43];

/** Golden con mập ú: thân phình ngang, bụng xệ, chân ngắn, má phính, tai và đuôi dài. */
export function dogMake(root: THREE.Object3D, mat: THREE.Material): DogBody {
  const g = grp(root), b = grp(g), bd = grp(b, 0, HIP[0], HIP[1]), hd = grp(b, 0, HEAD[0], HEAD[1]);
  const A = "#f3b544", Lt = "#f9c868", Lt2 = "#fbd98f", D = "#d98f2b", K = "#fff3d8", eye = "#3b2530";
  const a = { g, b, bd, hd, sit: 0 } as DogBody, body: V3 = [0, -HIP[0], -HIP[1]];
  let p: Part[] = [
    [ball(0.3, 40, 28), A, [0, 0.415, -0.08], [0, 0, 0], [1.53, 1.21, 1.51]],
    [ball(0.27, 34, 24), Lt2, [0, 0.32, -0.04], [0, 0, 0], [1.5, 1.05, 1.3]], // bụng xệ màu sáng
    [ball(0.22, 28, 20), A, [0, 0.575, 0.22], [0.5, 0, 0], [1.4, 1.22, 1.14]],
  ];
  // yếm lông trước ngực
  for (const [x, y, r] of [[-0.18, 0.575, 0.112], [0.18, 0.575, 0.112], [0, 0.595, 0.134], [-0.112, 0.475, 0.127], [0.112, 0.475, 0.127]])
    p.push([plume([[x * 0.8, y + 0.08, 0.424], [x, y - 0.04, 0.519], [x * 0.7, y - 0.2, 0.454]], [r * 0.6, r, r * 0.8, 0.004], 5, 0.18), Lt2]);
  for (const s of [-1, 1]) p.push(
    [ball(0.195, 24, 18), A, [s * 0.25, 0.315, -0.32], [0, 0, 0], [0.85, 1.15, 1.05]],
    [plume([[s * 0.25, 0.315, -0.45], [s * 0.26, 0.185, -0.51], [s * 0.25, 0.113, -0.45]], [0.05, 0.08, 0.055, 0.004], 5, 0.18), Lt],
  );
  put(bd, "dog", p, body, 3, mat);
  put(bd, "dog", [
    [ring(0.31, 0.04, 40), "#2f9aa0", [0, 0.575, 0.27], [1.15, 0, 0]],
    [cyl(0.07, 0.07, 0.03, 22), "#ffe9a0", [0, 0.425, 0.657], [1.4, 0, 0]],
  ], body);

  p = [[ball(0.32, 36, 26), A, [0, 0, 0], [0, 0, 0], [1.17, 0.96, 0.98]], [ball(0.105, 18, 14), K, [0, -0.06, 0.36], [0, 0, 0], [1, 0.8, 1.38]]];
  for (const s of [-1, 1]) p.push(
    [ball(0.15, 24, 18), A, [s * 0.217, -0.115, 0.13], [0, 0, 0], [1.14, 0.85, 1]], // má phính
    [ball(0.105, 20, 14), K, [s * 0.145, 0.055, 0.25], [0, s * 0.45, 0], [1, 1.12, 0.5]],
    [ball(0.062, 18, 14), eye, [s * 0.138, 0.055, 0.295], [0, s * 0.4, 0], [0.95, 1.12, 0.55]],
    [ball(0.021, 10, 8), "#ffffff", [s * 0.138 + 0.02, 0.088, 0.329]],
    [ball(0.1, 18, 14), K, [s * 0.062, -0.105, 0.377], [0, 0, 0], [1, 0.82, 1.32]],
    // mái ngắn nằm sát trán, dựng lên là thành mào gà
    [plume([[0, 0.285, 0], [s * 0.05, 0.315, 0.11], [s * 0.12, 0.25, 0.21], [s * 0.17, 0.17, 0.25]], [0.03, 0.055, 0.045, 0.004], 5, 0.15), Lt],
  );
  p.push(
    [ball(0.062, 18, 14), eye, [0, -0.03, 0.497], [0, 0, 0], [1.25, 0.88, 0.8]],
    [ball(0.018, 8, 6), "#8a6a76", [0.02, -0.004, 0.54]],
    [ball(0.058, 14, 10), "#ff8d9a", [0, -0.205, 0.423], [0.5, 0, 0], [0.85, 1.1, 0.4]],
  );
  put(hd, "dog", p, [0, 0, 0], 3, mat);
  a.mouth = grp(hd, 0, -0.15, 0.4);
  put(a.mouth, "dog", [[ball(0.1, 18, 14), "#5a2433", [0, -0.07, 0], [0.35, 0, 0], [1, 1.15, 0.75]], [ball(0.06, 14, 10), "#ff8d9a", [0, -0.12, 0.045], [0.35, 0, 0], [1, 0.8, 0.6]]], [0, 0, 0], 0, mat);
  a.lids = put(hd, "dog", [-1, 1].flatMap((s): Part[] => [
    [ball(0.112, 18, 12), A, [s * 0.145, 0.055, 0.258], [0, s * 0.45, 0], [1, 1.12, 0.56]],
    [ring(0.06, 0.012, 14, Math.PI), eye, [s * 0.15, 0.075, 0.315], [0, s * 0.4, Math.PI]],
  ]), [0, 0, 0], 0, mat);
  a.bow = put(bd, "bow", bowParts([0, 0.5, 0.74], 1.1), body);
  a.mouth.visible = a.lids.visible = a.bow.visible = false;
  const ear = (s: number) => {
    const e = grp(hd, s * 0.2, 0.24, -0.06);
    put(e, "ear", [[plume([[0, 0, 0], [s * 0.189, -0.09, 0.02], [s * 0.243, -0.3, 0.06], [s * 0.203, -0.51, 0.11]], [0.05, 0.1, 0.13, 0.105, 0.005], 7, 0.13), D]], [0, 0, 0], 3, mat);
    return e;
  };
  a.e1 = ear(-1);
  a.e2 = ear(1);
  a.tail = grp(b, 0, 0.573, -0.48);
  put(a.tail, "tail", [[plume([[0, -0.03, 0.05], [0, 0.03, -0.14], [0, 0.14, -0.3], [0, 0.32, -0.38]], [0.05, 0.09, 0.135, 0.12, 0.005], 8, 0.2, 0.8), Lt]], [0, 0, 0], 3, mat);
  // chân trước dài lên tận trong thân, để lúc ngồi ngực nhổm lên vẫn liền
  a.legs = [[-1, 0.24, 0.2], [1, 0.24, 0.2], [-1, -0.34, 0.08], [1, -0.34, 0.08]].map(([s, z, h]) => {
    const l = grp(b, s * 0.25, 0.24, z), r = 0.128;
    put(l, "dog", [
      [caps(r, h), A, [0, h / 2 - 0.12, 0]],
      [ball(r * 1.22, 18, 12), K, [0, -0.165, 0.035], [0, 0, 0], [1, 0.62, 1.25]],
      ...[-1, 0, 1].map((k): Part => [ball(r * 0.42, 10, 8), K, [k * r * 0.62, -0.185, 0.03 + r * 1.2], [0, 0, 0], [1, 0.9, 1]]),
    ], [0, 0, 0], 3, mat);
    return l;
  });
  g.scale.setScalar(0.98);
  return a;
}

export function catMake(root:THREE.Object3D):CatBody{const g=grp(root),b=grp(g),A='#c5a68b',D='#8b6b53',K='#fff4e0',a={g,b} as CatBody;put(b,'cat',[[lathe([[.02,0],[.24,.02],[.26,.15],[.17,.42],[.02,.52]],20),A],[ball(.13),K,[0,.2,.16],[0,0,0],[1,1.4,.6]],[ball(.075),K,[-.09,.04,.22]],[ball(.075),K,[.09,.04,.22]],...[.14,.25,.36].map((y):Part=>[ring(.245-y*.17,.022,24,3.1416),D,[0,y,0],[1.5708,0,3.1416]])]);const h=a.hd=grp(b,0,.66,.05),p:Part[]=[[ball(.25,24,18),A,[0,0,0],[0,0,0],[1.1,.92,.95]],[ball(.075),K,[-.045,-.08,.21]],[ball(.075),K,[.045,-.08,.21]],[ball(.025),'#e8788a',[0,-.045,.28]]];for(const s of[-1,1])p.push([new THREE.ConeGeometry(.095,.2,4),A,[s*.16,.25,0],[0,.7854,-s*.22]],[new THREE.ConeGeometry(.055,.13,4),'#f4b6b0',[s*.16,.24,.035],[0,.7854,-s*.22]],[ball(.042),'#38222b',[s*.11,.02,.215],[0,s*.4,0],[.85,1.2,.5]],[ball(.013,8,6),'#ffffff',[s*.11+.012,.042,.238]]);for(let i=-1;i<2;i++)p.push([box(.03,.1,.03),D,[i*.06,.2,.12],[-.8,0,0]]);put(h,'cat',p);a.tail=grp(b,.18,.08,-.14);put(a.tail,'cat',[0,1,2,3,4,5].map((i):Part=>[ball(.062,10,8),i%2?D:A,[.06+i*.05,.02+i*i*.017,-.02]]));g.scale.setScalar(1.05);return a}
