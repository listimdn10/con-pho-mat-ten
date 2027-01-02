import * as THREE from "three";
import { ball, box, canvasTex, caps, cyl, grp, lathe, mix, put, rbox, ring, rnd, type Part, type V3 } from "./kit";

type O = THREE.Object3D;

const wins = (p: Part[], x: number, y: number, z: number, sh: string, c = "#fff8ec") => {
  p.push(
    [box(1.25, 1.75, 0.12), c, [x, y, z + 0.03]],
    [box(1, 1.5, 0.14), "#8fc3d6", [x, y, z + 0.05]],
    [box(0.07, 1.5, 0.18), c, [x, y, z + 0.05]],
    [box(1, 0.07, 0.18), c, [x, y + 0.15, z + 0.05]],
  );
  for (const k of [-1, 1]) p.push([box(0.42, 1.6, 0.1), sh, [x + k * 0.86, y, z + 0.06]]);
  p.push([box(1.5, 0.13, 0.34), c, [x, y - 0.92, z + 0.12]]);
};
function block(parent: O, w: number, wall: string, roof: string, sh: string, key: string, floors = 2) {
  const g = grp(parent),
    p: Part[] = [],
    top = 3.9 + floors * 2.9;
  p.push(
    [box(w, top, 6), wall, [0, top / 2, -3]],
    [box(w + 0.35, 0.3, 6.3), "#fff6e8", [0, top, -3]],
    [box(w + 0.15, 0.18, 6.1), "#fff6e8", [0, 3.95, -3]],
  );
  const n = Math.round(w / 3.4);
  for (let f = 0; f < floors; f++)
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * (w / n),
        y = 5.45 + f * 2.9;
      wins(p, x, y, 0, sh);
      if ((i + f) % 2 == 0) {
        p.push([rbox(1.4, 0.3, 0.36, 0.08), "#d9805f", [x, y - 0.75, 0.28]]);
        for (let k = 0; k < 6; k++)
          p.push([ball(0.13, 8, 6), ["#f2607d", "#ffd257", "#ff9db0"][k % 3], [x - 0.55 + k * 0.22, y - 0.55 + (k % 2) * 0.07, 0.32]]);
        p.push([rbox(1.3, 0.14, 0.3, 0.05), "#6fb560", [x, y - 0.6, 0.27]]);
      }
    }
  put(g, key, p);
  const rf: Part[] = [[new THREE.CylinderGeometry(0.62, 0.72, 2.1, 4, 1), roof, [0, top + 1.2, -3], [0, 0.7854, 0], [w, 1, 6.1]]];
  for (let i = 0; i < n; i++) {
    const x = (i - (n - 1) / 2) * (w / n) * 0.86;
    rf.push(
      [box(1, 1.2, 1), "#fff6e8", [x, top + 0.95, -0.25]],
      [box(0.7, 0.8, 1.04), "#8fc3d6", [x, top + 0.95, -0.23]],
      [new THREE.CylinderGeometry(0.02, 0.86, 0.5, 4), roof, [x, top + 1.78, -0.25], [0, 0.7854, 0]],
    );
  }
  rf.push([box(0.7, 1.5, 0.7), "#dc9a80", [w * 0.3, top + 2.6, -3.6]], [box(0.85, 0.18, 0.85), "#fff6e8", [w * 0.3, top + 3.35, -3.6]]);
  put(g, "roof", rf);
  return g;
}
export interface ShopLook {
  wall: string;
  roof: string;
  shutter: string;
  front: string;
  awning: string;
}
export function shop(parent: O, look: ShopLook, sign: THREE.Material, items?: (g: THREE.Group) => void) {
  const { wall, roof, shutter: sh, front, awning: awn } = look,
    g = block(parent, 11, wall, roof, sh, "shop", 2);
  put(g, "shop", [
    [box(10.4, 3.7, 0.3), front, [0, 1.85, 0.1]],
    [box(10.6, 0.28, 0.5), mix(front, "#000000", 0.15), [0, 0.14, 0.2]],
    [box(0.3, 3.5, 0.42), mix(front, "#ffffff", 0.2), [-5.05, 1.85, 0.15]],
    [box(0.3, 3.5, 0.42), mix(front, "#ffffff", 0.2), [5.05, 1.85, 0.15]],
  ]);
  put(g, "shop_window", [
    [box(5.7, 2.15, 0.1), mix(front, "#ffffff", 0.45), [-1.7, 1.62, 0.25]],
    [box(5.35, 1.8, 0.12), "#ffefcf", [-1.7, 1.62, 0.27]],
    [box(5.7, 0.14, 0.85), "#c98f62", [-1.7, 0.62, 0.62]],
    [box(5.7, 0.5, 0.12), mix(front, "#000000", 0.12), [-1.7, 0.34, 0.3]],
  ]);
  put(g, "door", [
    [rbox(1.9, 2.75, 0.16, 0.1), mix(front, "#ffffff", 0.45), [3.1, 1.38, 0.24]],
    [rbox(1.55, 2.5, 0.2, 0.1), mix(front, "#000000", 0.22), [3.1, 1.27, 0.28]],
    [rbox(1.1, 1.25, 0.22, 0.08), "#bfe4ee", [3.1, 1.7, 0.3]],
    [ball(0.08), "#ffd257", [3.66, 1.1, 0.42]],
  ]);
  const a: Part[] = [];
  for (let i = 0; i < 12; i++) {
    const X = -4.95 + i * 0.9,
      c = i % 2 ? "#fffaf2" : awn;
    a.push([box(0.9, 0.07, 1.75), c, [X, 3.02, 1.02], [0.42, 0, 0]], [cyl(0.45, 0.45, 0.07, 16), c, [X, 2.62, 1.83], [1.5708, 0, 0]]);
  }
  put(g, "awning", a);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 0.86), sign);
  s.position.set(0, 3.83, 0.36);
  s.userData = { w: "shop", keep: true };
  put(g, "", [[rbox(5.9, 1.05, 0.14, 0.14), mix(front, "#000000", 0.25), [0, 3.83, 0.27]]]);
  g.add(s);
  items?.(g);
  return g;
}
const IT = 0.7;
export function hoaGoods(g: THREE.Group) {
  for (const [x, c] of [
    [-3.7, "#f2607d"],
    [-2.5, "#6f9be0"],
  ] as [number, string][])
    put(
      g,
      "dress",
      [
        [cyl(0.03, 0.03, 0.5, 8), "#a9714b", [0, 0.15, 0]],
        [cyl(0.2, 0.2, 0.05, 14), "#a9714b", [0, 0.03, 0]],
        [
          lathe([
            [0.34, 0],
            [0.3, 0.12],
            [0.13, 0.5],
            [0.17, 0.72],
            [0.13, 0.86],
            [0.03, 0.88],
          ]),
          c,
          [0, 0.32, 0],
        ],
        [ring(0.135, 0.025), "#fff4e0", [0, 0.82, 0], [1.5708, 0, 0]],
      ],
      [x, IT, 0.62],
    );
  put(
    g,
    "hat",
    [
      [cyl(0.36, 0.36, 0.04, 24), "#ffd257", [0, 0.42, 0]],
      [ball(0.21), "#ffd257", [0, 0.46, 0], [0, 0, 0], [1, 0.85, 1]],
      [ring(0.21, 0.03), "#e84f6e", [0, 0.48, 0], [1.5708, 0, 0]],
      [cyl(0.05, 0.14, 0.42, 12), "#a9714b", [0, 0.21, 0]],
    ],
    [-1.2, IT, 0.66],
  );
  put(
    g,
    "shoe",
    [-0.17, 0.17].flatMap((x): Part[] => [
      [ball(0.13), "#e8453c", [x, 0.1, 0.08], [0, 0, 0], [0.85, 0.75, 1.35]],
      [cyl(0.1, 0.11, 0.16, 14), "#e8453c", [x, 0.14, -0.08]],
      [box(0.18, 0.04, 0.42), "#fff4e0", [x, 0.02, 0.03]],
    ]),
    [0, IT, 0.72],
  );
}
export function sonGoods(g: THREE.Group) {
  (
    [
      ["#e8453c", -3.9],
      ["#f2607d", -3.35],
      ["#b83a66", -2.8],
    ] as [string, number][]
  ).forEach(([c, x]) =>
    put(
      g,
      "lipstick",
      [
        [cyl(0.13, 0.14, 0.36, 18), "#ffd98a", [0, 0.18, 0]],
        [cyl(0.11, 0.11, 0.14, 18), "#fff4e0", [0, 0.42, 0]],
        [cyl(0.09, 0.09, 0.24, 18), c, [0, 0.56, 0]],
        [ball(0.09), c, [0, 0.68, 0], [0.5, 0, 0], [1, 0.9, 1]],
      ],
      [x, IT, 0.66],
    ),
  );
  put(
    g,
    "mirror",
    [
      [cyl(0.38, 0.38, 0.07, 30), "#ffd98a", [0, 0.75, 0], [1.5708, 0, 0]],
      [cyl(0.32, 0.32, 0.09, 30), "#d5f0f7", [0, 0.75, 0.01], [1.5708, 0, 0]],
      [cyl(0.04, 0.04, 0.35, 10), "#ffd98a", [0, 0.22, 0]],
      [cyl(0.2, 0.24, 0.06, 18), "#ffd98a", [0, 0.04, 0]],
    ],
    [-1.6, IT, 0.62],
  );
  put(
    g,
    "bow",
    [
      [ball(0.2), "#ffb9c8", [-0.2, 0.22, 0], [0, 0, 0.3], [1, 0.75, 0.5]],
      [ball(0.2), "#ffb9c8", [0.2, 0.22, 0], [0, 0, -0.3], [1, 0.75, 0.5]],
      [ball(0.09), "#e84f6e", [0, 0.22, 0.05]],
    ],
    [-0.3, IT, 0.7],
  );
}
/** Chiếc nơ to, dùng cho tủ trưng bày và cho cún. */
export const bowParts = ([x, y, z]: V3, s = 1): Part[] => [
  ...[-1, 1].flatMap((k): Part[] => [
    [ball(0.19, 18, 14), "#f2607d", [x + k * 0.19 * s, y + 0.02 * s, z], [0, k * 0.2, k * 0.3], [s, 0.74 * s, 0.5 * s]],
    [ball(0.09, 12, 10), "#d84467", [x + k * 0.17 * s, y + 0.02 * s, z + 0.055 * s], [0, 0, k * 0.3], [s, 0.6 * s, 0.5 * s]],
    [rbox(0.11, 0.26, 0.04, 0.03), "#f2607d", [x + k * 0.09 * s, y - 0.17 * s, z], [0, 0, k * 0.4], s],
  ]),
  [ball(0.075, 14, 10), "#ffd257", [x, y, z + 0.06 * s], [0, 0, 0], s],
];
export function boGoods(g: THREE.Group) {
  put(
    g,
    "pan",
    [
      [cyl(0.42, 0.36, 0.42, 24), "#5d7387", [0, 0.22, 0]],
      [ring(0.42, 0.035), "#7f95a8", [0, 0.43, 0], [1.5708, 0, 0]],
      [cyl(0.38, 0.38, 0.04, 24), "#f5a24a", [0, 0.4, 0]],
      [ring(0.12, 0.03), "#5d7387", [-0.5, 0.3, 0]],
      [ring(0.12, 0.03), "#5d7387", [0.5, 0.3, 0]],
    ],
    [-3.7, IT, 0.66],
  );
  [-2.5, -2.05, -1.6].forEach((x) =>
    put(
      g,
      "bread",
      [
        [caps(0.13, 0.5), "#dda25c", [0, 0.17, 0], [1.35, 0, 0.15]],
        ...[-0.16, 0, 0.16].map((z): Part => [box(0.2, 0.02, 0.04), "#f8dca8", [0, 0.3, z], [0, 0.5, 0]]),
      ],
      [x, IT, 0.68],
    ),
  );
  [-0.75, -0.35, -0.55].forEach((x, i) =>
    put(
      g,
      "tomato",
      [
        [ball(0.18), "#e8453c", [0, 0.16, 0], [0, 0, 0], [1, 0.86, 1]],
        [new THREE.ConeGeometry(0.1, 0.05, 5), "#4f9b4a", [0, 0.32, 0]],
      ],
      [x, IT + (i == 2 ? 0.28 : 0), 0.68],
    ),
  );
}
export function house(parent: O, w: number, wall: string, roof: string, sh: string) {
  const g = block(parent, w, wall, roof, sh, "building", 2);
  put(g, "building", [[box(w - 0.4, 3.4, 0.2), mix(wall, "#ffffff", 0.35), [0, 1.75, 0.03]]]);
  for (let i = 0; i < 3; i++) {
    const X = ((i - 1) * w) / 3.2;
    if (i == 1)
      put(g, "door", [
        [rbox(1.7, 2.7, 0.2, 0.1), "#fff6e8", [X, 1.35, 0.12]],
        [rbox(1.35, 2.4, 0.26, 0.1), sh, [X, 1.2, 0.14]],
        [ball(0.07), "#ffd257", [X + 0.45, 1.1, 0.32]],
      ]);
    else {
      const p: Part[] = [];
      wins(p, X, 1.95, 0.12, sh);
      put(g, "building", p);
    }
  }
  return g;
}
const leaf = (p: Part[], x: number, y: number, z: number, r: number, c: string) =>
  p.push([new THREE.IcosahedronGeometry(r, r < 0.5 ? 1 : 2), c, [x, y, z], [rnd() * 3, rnd() * 3, 0], [1, 0.88, 1]]);
export function tree(parent: O, s = 1) {
  const g = grp(parent);
  g.scale.setScalar(s);
  const p: Part[] = [
    [
      lathe(
        [
          [0.34, 0],
          [0.22, 0.3],
          [0.17, 1.2],
          [0.2, 2.4],
          [0.02, 2.5],
        ],
        12,
      ),
      "#a9714b",
    ],
  ];
  p.push([caps(0.08, 0.9), "#a9714b", [0.35, 2.1, 0], [0, 0, -0.8]], [caps(0.07, 0.8), "#a9714b", [-0.32, 2.2, 0.1], [0, 0, 0.8]]);
  (
    [
      [0, 3.5, 0, 1.25],
      [0.95, 3, 0.2, 0.85],
      [-0.95, 3.05, -0.1, 0.9],
      [0.1, 3, 0.95, 0.85],
      [-0.1, 3, -0.95, 0.85],
      [0.5, 4.2, -0.2, 0.8],
      [-0.5, 4.15, 0.25, 0.78],
    ] as [number, number, number, number][]
  ).forEach((a, i) => leaf(p, ...a, ["#7cc36a", "#8ccf74", "#6fb560"][i % 3]));
  for (let i = 0; i < 46; i++) {
    const a = rnd() * 6.28,
      b = rnd() * 2 - 0.5,
      r = 1.5;
    leaf(
      p,
      Math.cos(a) * r * Math.cos(b * 0.6),
      3.4 + Math.sin(b) * 1.15,
      Math.sin(a) * r * Math.cos(b * 0.6),
      0.24 + rnd() * 0.2,
      ["#9bdb82", "#7cc36a", "#86cb70"][i % 3],
    );
  }
  put(g, "tree", p);
  (
    [
      [1.3, 2.7, 0.9],
      [-1.2, 2.75, 1],
      [0.1, 2.55, 1.7],
      [1.5, 3.4, 0.3],
      [-1.4, 3.6, 0.6],
    ] as V3[]
  ).forEach((a) =>
    put(
      g,
      "apple",
      [
        [ball(0.17, 14, 10), "#ef4f45"],
        [cyl(0.02, 0.02, 0.14, 5), "#6b4632", [0, 0.2, 0]],
      ],
      a,
      1,
    ),
  );
  return g;
}
export function palm(parent: O, s = 1) {
  const g = grp(parent);
  g.scale.setScalar(s);
  const p: Part[] = [];
  for (let i = 0; i < 11; i++)
    p.push([
      cyl(0.17 - i * 0.006, 0.22 - i * 0.006, 0.42, 12),
      i % 2 ? "#c9976a" : "#b98556",
      [Math.sin(i * 0.12) * 0.5, 0.2 + i * 0.38, 0],
      [0, 0, -0.06],
    ]);
  const tx = 0.46,
    ty = 4.35;
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * 6.283;
    for (let k = 0; k < 6; k++) {
      const d = 0.28 + k * 0.34,
        y = ty + 0.3 + Math.sin(k * 0.55) * 0.32 - k * k * 0.055;
      p.push([
        new THREE.SphereGeometry(0.27, 8, 5),
        k % 2 ? "#5fbf8c" : "#4dae7c",
        [tx + Math.cos(a) * d, y, Math.sin(a) * d],
        [0, -a, -0.1 - k * 0.16],
        [1, 0.18, 0.85 - k * 0.08],
      ]);
    }
  }
  for (let i = 0; i < 3; i++) p.push([ball(0.17, 10, 8), "#8a5a3c", [tx + Math.cos(i * 2.1) * 0.22, ty - 0.05, Math.sin(i * 2.1) * 0.22]]);
  put(g, "palm", p);
  return g;
}
export function bench(parent: O) {
  const g = grp(parent);
  const p: Part[] = [];
  for (let i = 0; i < 4; i++) p.push([rbox(2.3, 0.07, 0.15, 0.04), i % 2 ? "#ef9d68" : "#e98f5c", [0, 0.52, -0.2 + i * 0.17]]);
  for (let i = 0; i < 3; i++)
    p.push([rbox(2.3, 0.15, 0.06, 0.04), i % 2 ? "#ef9d68" : "#e98f5c", [0, 0.75 + i * 0.19, -0.32 - i * 0.035], [-0.18, 0, 0]]);
  for (const k of [-0.95, 0.95])
    p.push(
      [rbox(0.1, 0.5, 0.55, 0.04), "#4a6272", [k, 0.25, 0]],
      [rbox(0.1, 0.72, 0.08, 0.03), "#4a6272", [k, 0.86, -0.37], [-0.18, 0, 0]],
      [caps(0.05, 0.45), "#4a6272", [k, 0.78, 0.02], [1.5708, 0, 0]],
    );
  put(g, "bench", p);
  return g;
}
export function flowers(parent: O) {
  const g = grp(parent);
  put(g, "pot", [
    [rbox(1.9, 0.55, 0.75, 0.1), "#d9805f", [0, 0.3, 0]],
    [rbox(2.05, 0.14, 0.88, 0.06), "#e8987a", [0, 0.58, 0]],
  ]);
  const p: Part[] = [];
  for (let i = 0; i < 15; i++) {
    const X = -0.8 + (i % 5) * 0.4 + (rnd() - 0.5) * 0.1,
      Z = -0.22 + ((i / 5) | 0) * 0.22,
      h = 0.32 + rnd() * 0.3,
      c = ["#f2607d", "#ffd257", "#b98be0", "#ff9db0", "#fff4e0"][(i * 2) % 5];
    p.push(
      [cyl(0.02, 0.02, h, 5), "#5aa45a", [X, 0.6 + h / 2, Z]],
      [ball(0.075, 8, 6), c == "#ffd257" ? "#e98f5c" : "#ffd257", [X, 0.62 + h, Z + 0.03]],
    );
    for (let k = 0; k < 6; k++)
      p.push([ball(0.075, 8, 6), c, [X + Math.cos(k * 1.047) * 0.11, 0.62 + h + Math.sin(k * 1.047) * 0.11, Z], [0, 0, 0], [1, 1, 0.6]]);
  }
  for (let i = 0; i < 8; i++) p.push([ball(0.13, 8, 6), "#7cc36a", [-0.8 + i * 0.23, 0.66, ((i % 2) - 0.5) * 0.3], [0, 0, 0], [1, 0.7, 1]]);
  put(g, "flower", p);
  return g;
}
export const streetLamp = (parent: O, x: number, z: number) =>
  put(
    parent,
    "street_lamp",
    [
      [cyl(0.2, 0.26, 0.25, 14), "#4a6272", [0, 0.12, 0]],
      [cyl(0.06, 0.09, 3.3, 12), "#4a6272", [0, 1.75, 0]],
      [ball(0.11), "#4a6272", [0, 0.9, 0]],
      [cyl(0.24, 0.15, 0.5, 6), "#ffe9a6", [0, 3.62, 0]],
      [cyl(0.05, 0.34, 0.25, 6), "#4a6272", [0, 3.98, 0]],
      [ball(0.07), "#4a6272", [0, 4.14, 0]],
      [cyl(0.2, 0.1, 0.1, 6), "#4a6272", [0, 3.35, 0]],
    ],
    [x, 0, z],
  );
export function fountain(parent: O) {
  const fg = grp(parent);
  put(fg, "fountain", [
    [
      lathe(
        [
          [2.75, 0],
          [2.8, 0.12],
          [2.6, 0.2],
          [2.6, 0.55],
          [2.78, 0.62],
          [2.78, 0.75],
          [2.4, 0.75],
          [2.4, 0.3],
          [0, 0.3],
        ],
        44,
      ),
      "#f4dccb",
    ],
    [
      lathe(
        [
          [0.55, 0.3],
          [0.3, 0.5],
          [0.24, 1.4],
          [0.4, 1.55],
          [1.25, 1.75],
          [1.3, 1.88],
          [1.12, 1.85],
          [0.2, 1.7],
        ],
        36,
      ),
      "#f9e8da",
    ],
    [
      lathe(
        [
          [0.2, 1.7],
          [0.15, 2.3],
          [0.28, 2.42],
          [0.62, 2.55],
          [0.64, 2.64],
          [0.5, 2.62],
          [0, 2.55],
        ],
        28,
      ),
      "#f4dccb",
    ],
    [ball(0.17), "#ffd98a", [0, 2.78, 0]],
  ]);
  put(
    fg,
    "water",
    [
      [cyl(2.42, 2.42, 0.04, 44), "#62c6df", [0, 0.58, 0]],
      [cyl(1.16, 1.16, 0.04, 32), "#7ad3e6", [0, 1.82, 0]],
      [cyl(0.52, 0.52, 0.04, 24), "#7ad3e6", [0, 2.6, 0]],
      [ring(1.7, 0.03, 40), "#c5eff6", [0, 0.6, 0], [1.5708, 0, 0]],
      [ring(1.1, 0.025, 36), "#c5eff6", [0, 0.6, 0], [1.5708, 0, 0]],
    ],
    [0, 0, 0],
    2,
  );
  return fg;
}
export function cafe(parent: O) {
  const cg = grp(parent);
  put(cg, "table", [
    [cyl(0.75, 0.75, 0.07, 28), "#fff6e8", [0, 0.86, 0]],
    [cyl(0.06, 0.06, 0.85, 10), "#4a6272", [0, 0.43, 0]],
    [cyl(0.36, 0.4, 0.06, 18), "#4a6272", [0, 0.03, 0]],
  ]);
  put(
    cg,
    "cup",
    [
      [
        lathe(
          [
            [0.02, 0],
            [0.09, 0.01],
            [0.13, 0.16],
            [0.11, 0.16],
            [0.08, 0.04],
          ],
          18,
        ),
        "#ffffff",
      ],
      [cyl(0.115, 0.1, 0.02, 16), "#8a5a3c", [0, 0.13, 0]],
      [ring(0.055, 0.016, 14), "#ffffff", [0.15, 0.09, 0]],
      [cyl(0.2, 0.17, 0.02, 18), "#ffffff"],
    ],
    [0.3, 0.9, 0.2],
  );
  for (const [x, z, r] of [
    [-1.15, 0.2, 1.4],
    [1.15, 0.1, -1.6],
  ]) {
    const h = grp(cg, x, 0, z);
    h.rotation.y = r;
    put(h, "chair", [
      [rbox(0.6, 0.07, 0.56, 0.05), "#f0657d", [0, 0.5, 0]],
      [rbox(0.58, 0.55, 0.07, 0.06), "#f0657d", [0, 0.92, -0.27], [-0.12, 0, 0]],
      ...[
        [-0.24, -0.22],
        [0.24, -0.22],
        [-0.24, 0.22],
        [0.24, 0.22],
      ].map(([a, b]): Part => [cyl(0.03, 0.03, 0.5, 8), "#4a6272", [a, 0.25, b]]),
    ]);
  }
  {
    const p: Part[] = [[cyl(0.04, 0.04, 3, 10), "#fff6e8", [0, 1.5, 0]]];
    for (let i = 0; i < 8; i++)
      p.push([new THREE.ConeGeometry(1.75, 0.65, 2, 1, false, i * 0.7854, 0.7854), i % 2 ? "#fffaf2" : "#f2b13e", [0, 3, 0]]);
    put(cg, "parasol", p);
  }
  return cg;
}
export const cloud = (parent: O, p: V3) =>
  put(
    parent,
    "cloud",
    [
      [ball(1.6), "#ffffff", [0, 0, 0], [0, 0, 0], [1.4, 0.8, 1]],
      [ball(1.2), "#ffffff", [1.9, -0.1, 0.2], [0, 0, 0], [1.2, 0.8, 1]],
      [ball(1.15), "#ffffff", [-1.9, -0.15, 0], [0, 0, 0], [1.2, 0.75, 1]],
      [ball(1), "#ffffff", [0.5, 0.8, 0]],
    ],
    p,
    0,
  );

/* ---------- đồ trong tiệm và công viên ---------- */

export const shirt = (parent: O, color: string, pos: V3) =>
  put(parent, "shirt", [
    [rbox(0.5, 0.6, 0.16, 0.09), color, [0, 0, 0]],
    [caps(0.09, 0.24), color, [-0.32, 0.12, 0], [0, 0, -0.55]],
    [caps(0.09, 0.24), color, [0.32, 0.12, 0], [0, 0, 0.55]],
    [ring(0.1, 0.03, 18), mix(color, "#ffffff", 0.5), [0, 0.3, 0.03], [Math.PI / 2, 0, 0]],
    ...[0.12, -0.02, -0.16].map((y): Part => [ball(0.022, 8, 6), "#ffffff", [0, y, 0.1]]),
    [cyl(0.014, 0.014, 0.2, 6), "#4a6272", [0, 0.42, 0]],
  ], pos);

export const pants = (parent: O, color: string, pos: V3) =>
  put(parent, "pants", [
    [rbox(0.4, 0.2, 0.16, 0.07), color, [0, 0.26, 0]],
    [caps(0.1, 0.46), color, [-0.1, -0.05, 0], [0, 0, -0.06]],
    [caps(0.1, 0.46), color, [0.1, -0.05, 0], [0, 0, 0.06]],
    [cyl(0.014, 0.014, 0.2, 6), "#4a6272", [0, 0.42, 0]],
  ], pos);

export const oneShoe = (parent: O, pos: V3, mat?: THREE.Material) =>
  put(parent, "shoe", [
    [ball(0.13), "#e8453c", [0, 0.1, 0.08], [0, 0, 0], [0.85, 0.75, 1.35]],
    [cyl(0.1, 0.11, 0.16, 14), "#e8453c", [0, 0.14, -0.08]],
    [box(0.18, 0.04, 0.42), "#fff4e0", [0, 0.02, 0.03]],
  ], pos, 3, mat);

export function fishStand(parent: O) {
  put(parent, "", [
    [rbox(0.8, 0.5, 0.6, 0.06), "#c98f62", [0, 0.25, 0]],
    [cyl(0.4, 0.3, 0.07, 26), "#ffffff", [0, 0.54, 0]],
  ]);
  put(parent, "fish", [
    [ball(0.2), "#5aa9d6", [0.03, 0.68, 0], [0, 0, 0], [1.5, 0.7, 0.55]],
    [new THREE.ConeGeometry(0.15, 0.22, 4), "#3d86b8", [-0.34, 0.7, 0], [0, 0, -Math.PI / 2], [1, 1, 0.4]],
    [new THREE.ConeGeometry(0.09, 0.14, 4), "#3d86b8", [0.02, 0.84, 0], [0, 0, 0.3], [1, 1, 0.3]],
    [ball(0.028, 8, 6), "#38222b", [0.21, 0.72, 0.075]],
    [ball(0.13), "#d5f0f7", [0.05, 0.63, 0.02], [0, 0, 0], [1.6, 0.5, 0.75]],
  ]);
}

/** Dấu chân mèo dọc theo một đường. */
export function paws(parent: O, points: number[][]) {
  const p: Part[] = [];
  for (let i = 0; i + 1 < points.length; i++) {
    const [x, z] = points[i], [x2, z2] = points[i + 1], d = Math.hypot(x2 - x, z2 - z), n = Math.max(1, Math.round(d / 0.55));
    const ux = (x2 - x) / d, uz = (z2 - z) / d;
    for (let k = 0; k < n; k++) {
      const s = k % 2 ? 0.12 : -0.12, X = x + ux * (k / n) * d - uz * s, Z = z + uz * (k / n) * d + ux * s;
      p.push([cyl(0.08, 0.08, 0.012, 12), "#8b6b53", [X, 0.02, Z]]);
      for (const a of [-0.7, 0, 0.7]) {
        const c = Math.cos(a), q = Math.sin(a), dx = ux * c - uz * q, dz = uz * c + ux * q;
        p.push([cyl(0.032, 0.032, 0.012, 8), "#8b6b53", [X + dx * 0.13, 0.02, Z + dz * 0.13]]);
      }
    }
  }
  return put(parent, "", p, [0, 0, 0], 2);
}

/* ---------- chợ ---------- */

export const onion = (parent: O, pos: V3, s = 1, mat?: THREE.Material) =>
  put(parent, "onion", onionParts(s), pos, 3, mat);
const onionParts = (s: number, at: V3 = [0, 0, 0]): Part[] => [
  [ball(0.15 * s, 14, 10), "#dd9a55", [at[0], at[1] + 0.13 * s, at[2]], [0, 0, 0], [1, 0.88, 1]],
  [new THREE.ConeGeometry(0.055 * s, 0.13 * s, 8), "#c98343", [at[0], at[1] + 0.3 * s, at[2]]],
  [ring(0.146 * s, 0.006 * s, 18), "#b9713a", [at[0], at[1] + 0.13 * s, at[2]], [0, 0.6, 0], [1, 0.88, 1]],
  [ring(0.146 * s, 0.006 * s, 18), "#b9713a", [at[0], at[1] + 0.13 * s, at[2]], [0, 2.1, 0], [1, 0.88, 1]],
];

const carrotParts = (s: number, at: V3 = [0, 0, 0], ry = 0): Part[] => {
  const c = Math.cos(ry), n = Math.sin(ry), on = (d: number, y: number): V3 => [at[0] + n * d * s, at[1] + y * s, at[2] + c * d * s];
  return [
    [new THREE.ConeGeometry(0.085 * s, 0.46 * s, 12), "#f0813a", on(0, 0.085), [Math.PI / 2, 0, -ry]],
    ...[-0.35, 0, 0.35].map((a): Part => [caps(0.022 * s, 0.16 * s), "#5aa94e", on(-0.3, 0.11), [Math.PI / 2, 0, -ry + a]]),
  ];
};
export const carrot = (parent: O, pos: V3, s = 1, mat?: THREE.Material) => put(parent, "carrot", carrotParts(s), pos, 3, mat);

export const salt = (parent: O, pos: V3, s = 1, mat?: THREE.Material) =>
  put(parent, "salt", [
    [cyl(0.12 * s, 0.13 * s, 0.26 * s, 18), "#f4fbff", [0, 0.13 * s, 0]],
    [cyl(0.13 * s, 0.13 * s, 0.07 * s, 18), "#4a90c8", [0, 0.29 * s, 0]],
    [cyl(0.134 * s, 0.14 * s, 0.1 * s, 18), "#8cc4ea", [0, 0.12 * s, 0]],
  ], pos, 3, mat);

/** Món bày trên sạp: một đống đủ lớn để thấy từ xa. */
export function goods(parent: O, id: string, mat: THREE.Material) {
  const crate: Part[] = [[rbox(1.15, 0.2, 0.62, 0.04), "#c98f62", [0, 0.1, 0]]];
  put(parent, "", crate);
  if (id === "onion") {
    const p: Part[] = [];
    for (let i = 0; i < 8; i++) p.push(...onionParts(0.95, [-0.38 + (i % 4) * 0.255, 0.17, i < 4 ? 0.13 : -0.13]));
    for (const x of [-0.25, 0, 0.25]) p.push(...onionParts(0.95, [x, 0.37, 0]));
    put(parent, "onion", p, [0, 0, 0], 3, mat);
  } else if (id === "carrot") {
    const p: Part[] = [];
    for (let i = 0; i < 6; i++) p.push(...carrotParts(1.15, [-0.42 + i * 0.168, 0.19, (i % 2) * 0.05], (i % 3) * 0.12 - 0.1));
    for (let i = 0; i < 4; i++) p.push(...carrotParts(1.15, [-0.27 + i * 0.18, 0.33, 0.03], 0.15 - i * 0.1));
    put(parent, "carrot", p, [0, 0, 0], 3, mat);
  } else {
    put(parent, "salt", [[lathe([[0.44, 0], [0.3, 0.14], [0.13, 0.27], [0.01, 0.31]], 22), "#fbfdff", [-0.17, 0.19, 0], [0, 0, 0], [0.8, 1, 0.62]]], [0, 0, 0], 3, mat);
    for (const z of [-0.13, 0.15]) salt(parent, [0.38, 0.19, z], 0.95, mat);
  }
}

/** Sạp chợ, mặt bán quay về +z; người bán đứng phía sau. */
export function stall(parent: O, awn: string) {
  put(parent, "", [
    [rbox(2.2, 0.84, 0.8, 0.06), "#d9a878", [0, 0.42, 0]],
    [rbox(2.36, 0.08, 0.94, 0.04), "#fff1df", [0, 0.88, 0]],
    ...[-0.7, 0, 0.7].map((x): Part => [rbox(0.6, 0.6, 0.04, 0.03), "#c98f62", [x, 0.42, 0.4]]),
    ...[[-1.08, 0.42], [1.08, 0.42], [-1.08, -1.2], [1.08, -1.2]].map(([x, z]): Part => [cyl(0.045, 0.045, 2.6, 10), "#a9714b", [x, 1.3, z]]),
  ]);
  const p: Part[] = [];
  for (let i = 0; i < 6; i++) {
    const x = -1.05 + i * 0.42, c = i % 2 ? "#fffaf2" : awn;
    p.push([box(0.42, 0.06, 2.1), c, [x, 2.68, -0.35], [0.16, 0, 0]], [cyl(0.21, 0.21, 0.06, 14), c, [x, 2.5, 0.68], [Math.PI / 2, 0, 0]]);
  }
  put(parent, "awning", p);
}

const loaf = (parent: O, pos: V3) => put(parent, "bread", [
  [caps(0.13, 0.42), "#dda25c", [0, 0.13, 0], [Math.PI / 2, 0, 0.4]],
  ...[-0.13, 0, 0.13].map((z): Part => [box(0.18, 0.02, 0.04), "#f8dca8", [-z * 0.4, 0.255, z]]),
], pos);
const bowl = (parent: O, pos: V3) => put(parent, "", [
  [lathe([[0.02, 0], [0.12, 0.01], [0.22, 0.13], [0.2, 0.13], [0.1, 0.03], [0.02, 0.03]], 22), "#ffffff"],
  [cyl(0.18, 0.17, 0.02, 20), "#c9c3bb", [0, 0.1, 0]], // súp chưa có tên nên vẫn xám
], pos);
const water = (parent: O, pos: V3) => put(parent, "", [
  [lathe([[0.02, 0], [0.17, 0.01], [0.2, 0.1], [0.18, 0.1], [0.15, 0.03], [0.02, 0.03]], 22), "#f2607d"],
  [cyl(0.17, 0.16, 0.02, 20), "#8fdcec", [0, 0.075, 0]],
], pos);
const FOOD = { onion, carrot, salt, bread: loaf, bowl, water };
export type Food = "onion" | "carrot" | "salt";
export const food = (parent: O, id: keyof typeof FOOD, pos: V3, s = 1) => FOOD[id](parent, pos, s);

/** Giỏ đi chợ, đựng những món đã mua. */
export function basket(parent: O, items: Food[]) {
  put(parent, "", [
    [lathe([[0.02, 0], [0.15, 0.01], [0.21, 0.18], [0.19, 0.18], [0.13, 0.03], [0.02, 0.03]], 20), "#d9a05c"],
    [ring(0.2, 0.02, 24), "#b97f42", [0, 0.18, 0], [Math.PI / 2, 0, 0]],
    [ring(0.19, 0.016, 20, Math.PI), "#b97f42", [0, 0.17, 0]],
  ]);
  items.forEach((id, i) => food(parent, id, [[-0.08, 0.08, 0][i], 0.08, [0.03, 0.02, -0.09][i]], 0.62));
}

/* ---------- đi học ---------- */

export const pencils = (parent: O, pos: V3, mat?: THREE.Material) =>
  put(parent, "pencil", [0, 1].flatMap((i): Part[] => {
    const z = i * 0.09, c = i ? "#5aa9d6" : "#ffc83d";
    return [
      [cyl(0.026, 0.026, 0.4, 6), c, [0, 0.03, z], [0, 0, Math.PI / 2]],
      [new THREE.ConeGeometry(0.026, 0.08, 6), "#f3d7ad", [-0.24, 0.03, z], [0, 0, Math.PI / 2]],
      [ball(0.012, 6, 5), "#38222b", [-0.275, 0.03, z]],
      [cyl(0.028, 0.028, 0.05, 8), "#ff8d9a", [0.21, 0.03, z], [0, 0, Math.PI / 2]],
    ];
  }), pos, 3, mat);

export const backpack = (parent: O, pos: V3, mat?: THREE.Material) =>
  put(parent, "backpack", [
    [rbox(0.44, 0.52, 0.24, 0.12), "#f2b13e", [0, 0.27, 0]],
    [rbox(0.34, 0.24, 0.1, 0.06), "#e0892f", [0, 0.17, 0.14]],
    [rbox(0.45, 0.16, 0.26, 0.07), "#e0892f", [0, 0.48, 0.01]],
    [ball(0.028, 8, 6), "#fff6e8", [0, 0.4, 0.15]],
    [ring(0.07, 0.018, 14, Math.PI), "#a9714b", [0, 0.54, 0]],
    ...[-0.13, 0.13].map((x): Part => [ring(0.17, 0.028, 16, Math.PI), "#a9714b", [x, 0.28, -0.1], [0, Math.PI / 2, Math.PI / 2]]),
  ], pos, 3, mat);

export const bigBook = (parent: O, pos: V3, mat?: THREE.Material) => {
  const m = put(parent, "book", [
    [rbox(0.5, 0.05, 0.64, 0.02), "#7b6fd0", [0, 0.03, 0]],
    [box(0.45, 0.1, 0.59), "#fff8ee", [0.01, 0.1, 0]],
    [rbox(0.5, 0.05, 0.64, 0.02), "#7b6fd0", [0, 0.17, 0]],
    [rbox(0.07, 0.19, 0.64, 0.03), "#5f54b5", [-0.24, 0.1, 0]],
    [rbox(0.26, 0.02, 0.14, 0.01), "#ffe08a", [0.02, 0.2, -0.1]],
  ], pos, 3, mat);
  return m;
};

/** Túi áo ngực với phong thư thò ra một góc. `fit` là độ rộng của áo. */
export function pocketLetter(parent: O, shirt: string, fit: number) {
  const g = grp(parent, 0.07, 0.645, 0.172 * fit), w = 0.13, h = 0.09, edge = mix(shirt, "#7a4a3a", 0.5);
  g.rotation.set(-0.24, 0.36, 0);
  put(g, "", [[rbox(0.125, 0.085, 0.022, 0.01), mix(shirt, "#7a4a3a", 0.24), [0, -0.035, 0.014]], [box(0.125, 0.01, 0.026), edge, [0, 0.005, 0.014]]], [0, 0, 0], 2);
  const note = grp(g, 0, -0.008, 0.012);
  put(note, "", [[rbox(w, h, 0.006, 0.003), "#ee6f80"], [ball(0.0115, 12, 8), "#d8343f", [0, 0.006, 0.006], [0, 0, 0], [1, 1, 0.35]]], [0, 0, 0], 0);
  const paper = put(note, "", [[box(w * 0.88, h * 0.86, 0.002), "#fffaf0"], ...[0.02, 0.005, -0.01].map((y): Part => [box(w * 0.6, 0.004, 0.003), "#d9a7a0", [0, y, 0]])], [0, 0, -0.005], 0);
  const flap = grp(note, 0, h / 2, 0.0035), tri = new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, -h * 0.55)]);
  flap.add(new THREE.Mesh(new THREE.ShapeGeometry(tri), new THREE.MeshStandardMaterial({ color: "#d9566a", roughness: 0.8, side: THREE.DoubleSide })));
  const halo = new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (c) => {
    const r = c.createRadialGradient(64, 64, 4, 64, 64, 64);
    r.addColorStop(0, "#fff3c400"); // giữa trong suốt để vẫn thấy rõ phong thư
    r.addColorStop(0.22, "#fff3c420");
    r.addColorStop(0.42, "#fff3c4ee");
    r.addColorStop(1, "#ffd98a00");
    c.fillStyle = r;
    c.fillRect(0, 0, 128, 128);
  }), transparent: true, depthWrite: false, fog: false });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.32), halo);
  glow.position.z = 0.03;
  glow.renderOrder = 2;
  note.add(glow);
  return { g, note, paper, flap, halo };
}

/** Đồng hồ đứng ngoài phố, chỉ tám giờ kém năm. */
export const streetClock = (parent: O, pos: V3, mat?: THREE.Material) =>
  put(parent, "clock", [
    [cyl(0.26, 0.32, 0.16, 20), "#3f6f8f", [0, 0.08, 0]],
    [cyl(0.07, 0.09, 2.3, 12), "#3f6f8f", [0, 1.2, 0]],
    [cyl(0.5, 0.5, 0.24, 36), "#3f6f8f", [0, 2.7, 0], [Math.PI / 2, 0, 0]],
    ...[1, -1].flatMap((s): Part[] => [
      [cyl(0.42, 0.42, 0.02, 36), "#fffaf0", [0, 2.7, s * 0.125], [Math.PI / 2, 0, 0]],
      ...Array.from({ length: 12 }, (_, i): Part => [ball(i % 3 ? 0.018 : 0.032, 8, 6), "#a32f3c", [Math.sin((i * Math.PI) / 6) * 0.35, 2.7 + Math.cos((i * Math.PI) / 6) * 0.35, s * 0.14]]),
      [rbox(0.045, 0.24, 0.02, 0.01), "#38222b", [s * -0.09, 2.655, s * 0.145], [0, 0, s * 2.05]],
      [rbox(0.03, 0.33, 0.02, 0.01), "#38222b", [s * -0.07, 2.84, s * 0.15], [0, 0, s * 0.52]],
      [ball(0.035, 10, 8), "#ffd257", [0, 2.7, s * 0.15]],
    ]),
    [ball(0.1), "#ffd257", [0, 3.28, 0]],
  ], pos, 3, mat);

/** Cổng trường dọc theo trục z, lối vào ở giữa. `sign` là vật liệu của tấm biển. */
export function schoolGate(parent: O, sign: THREE.Material, half: number, end: number) {
  const p: Part[] = [];
  for (const s of [-1, 1]) {
    p.push([rbox(0.46, 2.9, 0.46, 0.08), "#e9836a", [0, 1.45, s * half]], [rbox(0.6, 0.16, 0.6, 0.05), "#fff6e8", [0, 2.95, s * half]]);
    p.push([rbox(0.3, 0.5, end - half, 0.05), "#e9836a", [0, 0.25, (s * (half + end)) / 2]]);
    for (let z = half + 0.4; z < end; z += 0.36) p.push([cyl(0.035, 0.035, 0.95, 8), "#5b72c0", [0, 0.95, s * z]]);
    p.push([box(0.06, 0.07, end - half), "#5b72c0", [0, 1.35, (s * (half + end)) / 2]]);
  }
  p.push([rbox(0.2, 0.74, half * 2 + 0.7, 0.08), "#5b72c0", [0, 3.35, 0]]);
  put(parent, "", p);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(half * 2 + 0.3, 0.56), sign);
  m.position.set(0.12, 3.35, 0);
  m.rotation.y = Math.PI / 2;
  m.userData.keep = true;
  parent.add(m);
}
