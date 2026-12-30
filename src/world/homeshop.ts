import * as THREE from "three";
import { LOOKS, Npc } from "../actors/cast";
import { ball, box, caps, cyl, fadeMat, grp, merge, put, rbox, ring, type Part } from "./kit";
import { goodsOf, type Item } from "./furniture";
import { Room } from "./room";

/** Tiệm đồ gia dụng, cạnh phòng của cô ấy. */
export class HomeShop extends Room {
  id = "shop_home" as const;

  constructor(scene: THREE.Scene, still: boolean) {
    super(scene, 5.4, 4.2, { floor: "#e4c49c", plank: "#cda878", wall: "#fdf0d8", panel: "#86b6cf" }, 5.3);
    const r = this.fixed, D = this.D, wood = "#c98f62", blue = "#5f93b8";
    put(r, "", [[cyl(1.7, 1.7, 0.03, 48), "#bcd9e6", [0, 0.012, 0.8]], [cyl(1.4, 1.4, 0.034, 48), "#fff6e8", [0, 0.014, 0.8]], [rbox(1.7, 0.05, 0.8, 0.03), blue, [0, 0.02, D - 0.45]]], [0, 0, 0], 2);

    // quầy và người bán
    put(r, "", [
      [rbox(3.6, 1, 0.7, 0.08), wood, [0, 0.5, -2.1]], [rbox(3.8, 0.1, 0.86, 0.05), "#fff6e8", [0, 1.02, -2.1]],
      ...[-1.2, 0, 1.2].map((x): Part => [rbox(1, 0.62, 0.06, 0.05), "#e0b07f", [x, 0.5, -1.74]]),
    ]);
    for (const x of [-1.5, -0.75, 0, 0.75, 1.5]) this.solids.push([x, -2.1, 0.5]);
    put(r, "cup", ["#f2607d", "#ffd98a", "#8fcf9b"].flatMap((c, i): Part[] => [[cyl(0.12, 0.09, 0.22, 18), c, [i * 0.34, 0.11, 0]], [ring(0.065, 0.02, 16), c, [i * 0.34 + 0.13, 0.12, 0]]]), [-1.5, 1.07, -2]);
    put(r, "pot", [[cyl(0.18, 0.13, 0.26, 18), "#e8736f", [0, 0.13, 0]], ...[0, 1, 2, 3, 4].map((i): Part => [ball(0.12, 10, 8), i % 2 ? "#8ccf74" : "#6fb560", [Math.cos(i * 1.3) * 0.1, 0.34 + (i % 3) * 0.09, Math.sin(i * 1.3) * 0.1]])], [1.4, 1.07, -2]);
    this.npcs = [new Npc(this.root, LOOKS.seller_home, "seller_home", 0, -3, 0, 1.95, "idle_home", still)];

    // kệ trên tường: gối, chậu cây, ly
    put(r, "", [
      ...[1.75, 2.45].map((y): Part => [box(5.2, 0.06, 0.34), wood, [0, y, -D + 0.18]]),
      ...[...Array(9).keys()].map((i): Part => [i % 3 === 1 ? cyl(0.13, 0.1, 0.24, 16) : rbox(0.44, 0.26, 0.2, 0.09), ["#ffb9c8", "#ffd98a", "#8fcf9b", "#8fb4ea"][i % 4], [-2.2 + i * 0.55, 2.61, -D + 0.18]]),
      ...[...Array(8).keys()].map((i): Part => [i % 2 ? rbox(0.3, 0.3, 0.2, 0.05) : ball(0.15, 14, 10), ["#e8736f", "#fff6e8", "#5fb0a6", "#d9c2f0"][i % 4], [-2 + i * 0.57, 1.93, -D + 0.18]]),
    ]);
    // hàng bày bốn góc
    const show = (id: Item, x: number, z: number, top: number, ry: number, rad: number, h: number) => {
      if (top) put(r, "", [[cyl(0.62, 0.66, top - 0.06, 32), "#fff6e8", [0, (top - 0.06) / 2, 0]], [cyl(0.68, 0.68, 0.07, 32), wood, [0, top - 0.03, 0]]], [x, 0, z]);
      const mat = fadeMat(0), m = goodsOf(this.root, id, [x, top, z], mat, id === "blanket" ? 1.1 : 1);
      m.rotation.y = ry;
      m.userData.thing = id;
      this.things.push({ id, word: id, zone: "shop_home", x, z, r: rad, h, mats: [mat], on: false, t: 0 });
      this.solids.push([x, z, rad]);
    };
    show("lamp", -3.9, 0.7, 0.18, 0, 0.66, 2.3);
    show("blanket", 3.9, 1.6, 0.6, -1.1, 0.66, 1.6);
    show("dog_bed", -3.8, -2, 0.3, 0.9, 0.7, 1.2);
    // thảm treo trên giá cho dễ nhìn
    const g = grp(this.root, 4, 0, -1.2), mat = fadeMat(0);
    g.rotation.y = -1.1;
    put(r, "", [...[-1.5, 1.5].flatMap((k): Part[] => [[cyl(0.05, 0.05, 2.3, 12), wood, [4 + Math.cos(1.1) * k, 1.15, -1.2 + Math.sin(1.1) * k]], [cyl(0.2, 0.22, 0.06, 20), wood, [4 + Math.cos(1.1) * k, 0.03, -1.2 + Math.sin(1.1) * k]]])]);
    put(r, "", [[cyl(0.045, 0.045, 3.1, 12), wood, [4, 2.22, -1.2], [0, -1.1, Math.PI / 2]]]);
    const rug = goodsOf(g, "rug", [0, 1.24, 0.02], mat);
    rug.rotation.x = Math.PI / 2;
    rug.userData.thing = "rug";
    this.things.push({ id: "rug", word: "rug", zone: "shop_home", x: 4, z: -1.2, r: 0.7, h: 2.3, mats: [mat], on: false, t: 0 });
    for (const k of [-1.2, -0.6, 0, 0.6, 1.2]) this.solids.push([4 + Math.cos(1.1) * k, -1.2 + Math.sin(1.1) * k, 0.25]);

    for (const x of [-2.9, 2.9]) put(r, "", [[caps(0.05, 0.1), "#ffd98a", [x, 3.1, -D + 0.2]], [ball(0.13, 14, 10), "#fff3c4", [x, 2.92, -D + 0.26]]]);
    merge(r, this.tone);
    this.stock("shop_home", "#86b6cf", "#bcd9e6");
  }
}
