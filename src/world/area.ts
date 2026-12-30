import type * as THREE from "three";
import type { Npc } from "../actors/cast";
import type { AreaId } from "../systems/types";
import type { FadeMaterial } from "./kit";

export interface Thing { id: string; word: string; zone: Zone; x: number; z: number; r: number; h: number; mats: FadeMaterial[]; on: boolean; t: number; /** chưa tới lúc gọi tên */ locked?: boolean }
export type Zone = "square" | "park" | "market" | "shop_hoa" | "shop_son" | "cafe_bo" | "school" | "shop_home" | "room";
export interface Door { door: true; to: AreaId; /** chương đầu tiên cửa này mở */ from?: number; /** hướng camera khi vừa bước ra */ yaw?: number; /** đứng cách cửa bao xa khi vừa bước ra, mặc định theo hướng đông tây */ out?: [number, number]; x: number; z: number; r: number }

/** Chỗ bấm nút được: dời hoặc lấy đồ trong phòng (sau chương 6), xem kệ hàng, đọc lá thư. `item` là mã món đồ, "closet" là tủ đồ, "cabinet" là kệ hàng học từ, "letter" là lá thư đọc lại được. */
export interface Spot { spot: true; item: string; x: number; z: number; r: number }

/** Một nơi đi lại được: phố, hoặc một cảnh bên trong tải khi mở cửa. */
export interface Area {
  id: AreaId;
  root: THREE.Group;
  ground: THREE.Mesh;
  things: Thing[];
  npcs: Npc[];
  doors: Door[];
  spots?: Spot[];
  /** chỗ đứng khi vừa bước vào; ngoài phố thì tùy cửa vừa ra */
  entry: [number, number];
  free(x: number, z: number, pad?: number): boolean;
  zone(z: number, x: number): Zone;
  /** giữ camera trong khoảng nhìn được; p là chỗ cô ấy đứng */
  clamp(cam: THREE.Vector3, p: THREE.Vector3): void;
  color(id: string, instant?: boolean): void;
  update(dt: number, t: number): void;
  dispose(): void;
}

/** Món đang lên màu dần trong 0,7 giây. */
export function fadeThings(things: Thing[], dt: number) {
  for (const h of things) {
    if (!h.on || h.t >= 1) continue;
    h.t = Math.min(1, h.t + dt / 0.7);
    h.mats.forEach((m) => (m.userData.sat.value = h.t));
  }
}

export function colorThing(t: Thing | undefined, instant: boolean) {
  if (!t) return;
  t.on = true;
  if (instant) { t.t = 1; t.mats.forEach((m) => (m.userData.sat.value = 1)); }
}
