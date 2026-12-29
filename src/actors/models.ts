import * as THREE from "three";
import { ball, box, caps, cyl, grp, lathe, mix, put, rbox, ring, rnd, type Part } from "../world/kit";

export interface PersonLook {
  w: string;
  hair: string;
  style: "long" | "short" | "bun" | "braid" | "cook";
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
  scale?: number;
  /** mã từ của áo, nếu áo chạm được để học */
  topWord?: string;
  /** độ rộng của áo: 1 là vừa */
  fit?: number;
}
export interface Person {
  g: THREE.Group;
  b: THREE.Group;
  hd: THREE.Group;
  l1: THREE.Group;
  l2: THREE.Group;
  a1: THREE.Group;
  a2: THREE.Group;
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
  const fit = o.fit ?? 1;
  put(b, o.topWord ?? o.w, [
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
      o.top,
      [0, 0.8 * (1 - (fit + 1) / 2), 0],
      [0, 0, 0],
      [fit, (fit + 1) / 2, fit],
    ],
    ...(o.collar ? [[ring(0.14, 0.035, 20), o.collar, [0, 0.75, 0], [1.5708, 0, 0]] as Part] : []),
  ]);
  if (o.skirt)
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
  if (o.scarf)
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
        [ball(0.1), o.shoe, [0, -0.27, 0.035], [0, 0, 0], [0.9, 0.62, 1.35]],
      ]);
      return l;
    },
    arm = (s: number) => {
      const l = grp(b, s * 0.17, 0.69, 0);
      put(l, o.w, [
        [caps(0.058, 0.2), o.top, [s * 0.035, -0.1 * fit, 0], [0, 0, s * 0.24], [fit, fit, fit]],
        [ball(0.064), SK, [s * 0.082, -0.26, 0]],
      ]);
      return l;
    };
  a.l1 = leg(-1);
  a.l2 = leg(1);
  a.a1 = arm(-1);
  a.a2 = arm(1);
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
  if (!o.tache) f.push([ring(0.045, 0.011, 12, 3.1416), "#8c3b46", [0, -0.13, 0.374], [0.2, 0, 3.1416]]);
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
  if (o.scale) g.scale.setScalar(o.scale);
  return a;
}

function tufts(p: Part[], rx: number, ry: number, rz: number, cx: number, cy: number, cz: number, n: number, r: number, cs: string[]) {
  for (let i = 0; i < n; i++) {
    const y = 1 - ((i + 0.5) / n) * 2,
      q = Math.sqrt(1 - y * y),
      a = i * 2.39996;
    p.push([
      ball(r * (0.92 + rnd() * 0.25), 8, 6),
      cs[i % cs.length],
      [cx + Math.cos(a) * q * rx, cy + y * ry, cz + Math.sin(a) * q * rz],
      [0, -a, -0.35],
      [0.75, 1.5, 1.05],
    ]);
  }
}
export function dogMake(root: THREE.Object3D, mat: THREE.Material): DogBody {
  const g = grp(root),
    b = grp(g),
    bd = grp(b, 0, 0.4, -0.1),
    hd = grp(b, 0, 0.76, 0.33),
    A = "#f3b544",
    A2 = "#f1b03c",
    Lt = "#f9c868",
    K = "#fff3d8",
    D = "#df9830",
    a = { g, b, bd, hd, sit: 0 } as DogBody;
  let p: Part[] = [[ball(0.36, 22, 16), A, [0, 0, 0], [0, 0, 0], [1.02, 0.9, 1.22]]];
  tufts(p, 0.35, 0.3, 0.43, 0, 0, 0, 130, 0.088, [A, A2, A, Lt, A2]);
  p.push([ball(0.25, 18, 14), "#fbd68c", [0, 0.0, 0.33], [0, 0, 0], [0.95, 1.1, 0.62]]);
  tufts(p, 0.17, 0.2, 0.08, 0, -0.0, 0.43, 24, 0.06, ["#fbd68c", "#fbdc9d", "#f9cd74"]);
  put(bd, "dog", p, [0, 0, 0], 3, mat);
  p = [[ball(0.31, 24, 18), A, [0, 0, 0], [0, 0, 0], [1.06, 0.98, 0.98]]];
  for (let i = 0; i < 110; i++) {
    const y = 1 - ((i + 0.5) / 110) * 2,
      q = Math.sqrt(1 - y * y),
      t = i * 2.39996,
      X = Math.cos(t) * q,
      Zz = Math.sin(t) * q;
    if (Zz > 0.42 && y < 0.62) continue;
    p.push([ball(0.078, 8, 6), [A, A2, A, Lt][i % 4], [X * 0.305, y * 0.285, Zz * 0.285], [0, -t, -0.35], [0.75, 1.45, 1.05]]);
  }
  for (const s of [-1, 1])
    p.push(
      [ball(0.098, 18, 12), K, [s * 0.125, 0.03, 0.262], [0, s * 0.38, 0], [1, 1.08, 0.45]],
      [ball(0.05, 14, 10), "#38222b", [s * 0.12, 0.035, 0.307], [0, s * 0.3, 0], [0.9, 1.12, 0.5]],
      [ball(0.017, 8, 6), "#ffffff", [s * 0.12 + 0.014, 0.062, 0.333]],
      [ball(0.095), K, [s * 0.055, -0.1, 0.3], [0, 0, 0], [1, 0.8, 0.85]],
    );
  p.push(
    [ball(0.052), "#4a2d38", [0, -0.045, 0.385], [0, 0, 0], [1.2, 0.85, 0.8]],
    [ball(0.05), "#ff8d9a", [0, -0.185, 0.325], [0.3, 0, 0], [0.8, 1, 0.5]],
  );
  for (let i = 0; i < 5; i++)
    p.push([ball(0.075, 8, 6), i % 2 ? A : Lt, [(i - 2) * 0.06, 0.31, 0.1 + (i % 2) * 0.04], [0.5, 0, 0], [1, 1.2, 0.8]]);
  put(hd, "dog", p, [0, 0, 0], 3, mat);
  const ear = (s: number) => {
    const e = grp(hd, s * 0.27, 0.15, 0.02),
      q: Part[] = [[ball(0.13, 14, 10), D, [s * 0.05, -0.2, 0], [0, 0, s * 0.12], [0.62, 1.75, 1]]];
    tufts(q, 0.07, 0.22, 0.12, s * 0.055, -0.21, 0, 40, 0.055, [D, "#e39e36", "#dc942c"]);
    put(e, "ear", q, [0, 0, 0], 3, mat);
    return e;
  };
  a.e1 = ear(-1);
  a.e2 = ear(1);
  a.tail = grp(b, 0, 0.54, -0.5);
  p = [];
  for (let i = 0; i < 6; i++)
    p.push([ball(0.13 - Math.abs(i - 3) * 0.015, 10, 8), i % 2 ? Lt : A, [0, i * 0.075, -0.05 - Math.sin(i * 0.45) * 0.1]]);
  tufts(p, 0.11, 0.2, 0.12, 0, 0.2, -0.12, 34, 0.06, [Lt, A, "#fbd68c"]);
  put(a.tail, "tail", p, [0, 0, 0], 3, mat);
  a.legs = [
    [-1, 0.2],
    [1, 0.2],
    [-1, -0.36],
    [1, -0.36],
  ].map(([s, z]) => {
    const l = grp(b, s * 0.18, 0.24, z);
    put(
      l,
      "dog",
      [
        [caps(0.085, 0.1), A, [0, -0.08, 0]],
        [ball(0.1), K, [0, -0.17, 0.03], [0, 0, 0], [1, 0.65, 1.2]],
      ],
      [0, 0, 0],
      3,
      mat,
    );
    return l;
  });
  put(b, "dog", [
    [ring(0.21, 0.035, 24), "#2f9aa0", [0, 0.6, 0.2], [1.15, 0, 0]],
    [cyl(0.07, 0.07, 0.025, 18), "#ffe9a0", [0, 0.49, 0.41], [1.4, 0, 0]],
  ]);
  g.scale.setScalar(1.05);
  return a;
}

export function catMake(root:THREE.Object3D):CatBody{const g=grp(root),b=grp(g),A='#c5a68b',D='#8b6b53',K='#fff4e0',a={g,b} as CatBody;put(b,'cat',[[lathe([[.02,0],[.24,.02],[.26,.15],[.17,.42],[.02,.52]],20),A],[ball(.13),K,[0,.2,.16],[0,0,0],[1,1.4,.6]],[ball(.075),K,[-.09,.04,.22]],[ball(.075),K,[.09,.04,.22]],...[.14,.25,.36].map((y):Part=>[ring(.245-y*.17,.022,24,3.1416),D,[0,y,0],[1.5708,0,3.1416]])]);const h=a.hd=grp(b,0,.66,.05),p:Part[]=[[ball(.25,24,18),A,[0,0,0],[0,0,0],[1.1,.92,.95]],[ball(.075),K,[-.045,-.08,.21]],[ball(.075),K,[.045,-.08,.21]],[ball(.025),'#e8788a',[0,-.045,.28]]];for(const s of[-1,1])p.push([new THREE.ConeGeometry(.095,.2,4),A,[s*.16,.25,0],[0,.7854,-s*.22]],[new THREE.ConeGeometry(.055,.13,4),'#f4b6b0',[s*.16,.24,.035],[0,.7854,-s*.22]],[ball(.042),'#38222b',[s*.11,.02,.215],[0,s*.4,0],[.85,1.2,.5]],[ball(.013,8,6),'#ffffff',[s*.11+.012,.042,.238]]);for(let i=-1;i<2;i++)p.push([box(.03,.1,.03),D,[i*.06,.2,.12],[-.8,0,0]]);put(h,'cat',p);a.tail=grp(b,.18,.08,-.14);put(a.tail,'cat',[0,1,2,3,4,5].map((i):Part=>[ball(.062,10,8),i%2?D:A,[.06+i*.05,.02+i*i*.017,-.02]]));g.scale.setScalar(1.05);return a}
