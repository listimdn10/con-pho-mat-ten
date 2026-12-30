import * as THREE from "three";
import { word, wordText } from "../systems/content";
import type { Learn } from "../systems/types";
import { goods } from "./goods";
import { ball, box, canvasTex, cyl, mix, put, rbox, type Part } from "./kit";

/** Một tầng kệ: khoảng cao dành cho hàng, và mã các từ từ trái sang phải. Kệ xếp từ dưới lên. */
export interface Shelf { h: number; ids: string[] }
interface Slot { x: number; y: number; z: number; h: number }

const PLANK = 0.17, BASE = 0.14, DEEP = 0.66;

/** Kệ hàng để học từ: bấm vào món nào thì mở bảng từ món đó, không cần gọi tên. Quay mặt về phía nam. */
export class Cabinet {
  slots = new Map<string, Slot>();
  h: number;
  /** thứ tự xem: tầng trên trước, trái sang phải */
  order: string[];
  private tags: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>[] = [];

  constructor(root: THREE.Object3D, public x: number, public z: number, public w: number, private shelves: Shelf[], mat: THREE.Material, color: string) {
    this.order = [...shelves].reverse().flatMap((s) => s.ids);
    this.h = BASE + shelves.reduce((a, s) => a + s.h + PLANK, 0);
    const dark = mix(color, "#000000", 0.14), H = this.h, all: Part[] = [];
    const frame: Part[] = [
      [box(w, H, 0.06), mix(color, "#fff6e8", 0.72), [0, H / 2, -DEEP / 2]],
      [rbox(w + 0.2, BASE, DEEP + 0.06, 0.03), dark, [0, BASE / 2, 0]],
      ...[-1, 1].map((k): Part => [rbox(0.12, H, DEEP + 0.04, 0.03), color, [k * (w / 2 + 0.03), H / 2, 0]]),
      [rbox(w + 0.34, 0.16, DEEP + 0.16, 0.05), color, [0, H + 0.06, 0]],
      ...[...Array(7).keys()].map((i): Part => [ball(0.045, 10, 8), "#fff3c4", [((i - 3) * w) / 7.5, H - 0.03, DEEP / 2 + 0.05]]),
    ];
    let y = BASE;
    for (const s of shelves) {
      frame.push([rbox(w, PLANK, DEEP, 0.02), color, [0, y + PLANK / 2, 0]]);
      const top = y + PLANK, step = w / s.ids.length;
      s.ids.forEach((id, i) => {
        const X = (i - (s.ids.length - 1) / 2) * step;
        this.slots.set(id, { x: x + X, y: top + s.h * 0.42, z: z + 0.05, h: s.h });
        for (const [g, c, t = [0, 0, 0], r, k] of goods(id)) all.push([g, c, [t[0] + X, t[1] + top, t[2] + 0.05], r, k]);
      });
      // thanh treo quần áo
      if (s.h >= 1) frame.push([cyl(0.016, 0.016, w, 10), "#a9b6c2", [0, top + 0.93, 0.05], [0, 0, Math.PI / 2]]);
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, PLANK - 0.02), new THREE.MeshStandardMaterial({ roughness: 0.9 }));
      tag.position.set(x, y + PLANK / 2, z + DEEP / 2 + 0.012);
      this.tags.push(tag);
      root.add(tag);
      y = top + s.h;
    }
    const at = (p: THREE.Vector3) => this.nearest(p);
    for (const m of [put(root, "cabinet", frame, [x, 0, z], 2, mat), put(root, "cabinet", all, [x, 0, z], 2, mat), ...this.tags]) Object.assign(m.userData, { w: "cabinet", thing: "cabinet", at });
  }

  /** Món gần điểm vừa chạm nhất; chạm vào nhãn hay khoảng trống quanh món cũng tính. */
  private nearest(p: THREE.Vector3) {
    let best = "", d = Infinity;
    for (const [id, s] of this.slots) {
      const e = Math.abs(p.x - s.x) + Math.max(0, Math.abs(p.y + 0.1 - s.y) - s.h / 2) * 3;
      if (e < d) { d = e; best = id; }
    }
    return best;
  }

  /** Viết nhãn dưới mỗi món bằng tiếng đang học. */
  label(l: Learn) {
    this.tags.forEach((tag, i) => {
      const ids = this.shelves[i].ids, cell = 300, H = Math.round((cell * ids.length * (PLANK - 0.02)) / (this.w - 0.04));
      tag.material.map?.dispose();
      tag.material.map = canvasTex(cell * ids.length, H, (g) => {
        g.fillStyle = "#fff6e8";
        g.fillRect(0, 0, cell * ids.length, H);
        g.fillStyle = "#3d2a2e";
        g.textAlign = "center";
        g.textBaseline = "middle";
        ids.forEach((id, k) => {
          const text = wordText(word(id), l);
          let size = H * 0.62;
          do g.font = `700 ${size}px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif`; while (g.measureText(text).width > cell - 22 && (size -= 2) > 16);
          g.fillText(text, cell * (k + 0.5), H * 0.54);
          if (k) g.fillRect(cell * k - 1, H * 0.2, 2, H * 0.6);
        });
      });
      tag.material.needsUpdate = true;
    });
  }
}

/** Hàng trên kệ của từng tiệm. */
export const STOCK = {
  cafe_bo: [
    { h: 0.68, ids: ["rice", "noodles", "sesame", "egg", "tofu"] },
    { h: 0.68, ids: ["coconut_water", "rice_milk", "yogurt", "honey", "cheese"] },
    { h: 0.68, ids: ["croissant", "che", "ice_cream", "chocolate", "coffee", "tea"] },
  ],
  shop_home: [
    { h: 0.96, ids: ["fridge", "washing_machine", "vacuum", "fan", "heater"] },
    { h: 0.56, ids: ["induction_stove", "electric_stove", "infrared_stove", "charcoal_stove", "frying_pan", "kettle"] },
    { h: 0.64, ids: ["air_con", "tv", "robot_vacuum", "rice_cooker", "air_fryer", "nut_milk_maker", "glass"] },
  ],
  shop_son: [
    { h: 0.66, ids: ["shampoo", "deodorant", "face_mist", "sunscreen", "wig", "comb"] },
    { h: 0.66, ids: ["clay_mask", "sheet_mask", "fake_lashes", "fake_nails", "mascara", "eyeshadow"] },
    { h: 0.66, ids: ["lipstick", "foundation", "cushion", "concealer", "blush", "contour"] },
  ],
  shop_hoa: [
    { h: 0.5, ids: ["boots", "mary_jane", "high_heels", "sneakers", "slippers", "house_slippers"] },
    { h: 0.58, ids: ["handbag", "knapsack", "wallet", "card_holder", "shorts"] },
    { h: 1.0, ids: ["dress", "office_dress", "floral_dress", "strappy_dress", "silk_dress", "nightgown", "jeans", "scarf", "belt", "tie"] },
  ],
} satisfies Record<string, Shelf[]>;
