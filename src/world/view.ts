import * as THREE from "three";
import type { Walker } from "../actors/cast";
import { turn } from "../actors/cast";
import type { Area } from "./area";

const KEYS: Record<string, "u" | "d" | "l" | "r"> = { ArrowUp: "u", KeyW: "u", ArrowDown: "d", KeyS: "d", ArrowLeft: "l", KeyA: "l", ArrowRight: "r", KeyD: "r" };

export interface Taps { word(id: string, thing?: string): void; mine(o: THREE.Object3D): boolean; walk(): void; action(): void; escape(): void }

/** Camera, bàn phím, chuột, cảm ứng và việc đi lại của cô ấy. */
export class View {
  cam = new THREE.PerspectiveCamera(46, 1, 0.1, 160);
  renderer: THREE.WebGLRenderer;
  yaw = 0.12;
  /** khóa đi lại khi đang nói chuyện */
  locked = true;
  goal: { x: number; z: number; stuck: number } | null = null;
  private seen = 0;
  trail: [number, number][] = [];
  /** đang kéo đồ trong phòng: chạm hoặc kéo tới đâu thì báo điểm đó trên sàn */
  aim: ((x: number, z: number) => void) | null = null;
  focus: { x: number; y: number; z: number; dist: number; yaw: number; pitch?: number } | null = null;
  private pitch = 0.24;
  private dist = 6.2;
  private keys: Partial<Record<"u" | "d" | "l" | "r", boolean>> = {};
  private joy = { x: 0, y: 0 };
  private drag: { id: number; x: number; y: number; X: number; Y: number; moved: boolean } | null = null;
  private look = new THREE.Vector3(0, 1.3, 8);
  private want = new THREE.Vector3();
  private tgt = new THREE.Vector3();
  private first = true;
  private side = 1;
  private turnTo: number | null = null;
  private lift = 0;

  constructor(private stage: HTMLElement, stick: HTMLElement, private scene: THREE.Scene, public area: Area, private taps: Taps) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    stage.append(this.renderer.domElement);
    new ResizeObserver(() => this.fit()).observe(stage);
    this.fit();
    this.listen();
    this.stick(stick);
  }

  private fit() {
    const w = this.stage.clientWidth, h = this.stage.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.cam.aspect = w / h;
    this.cam.fov = w < h ? 56 : 46;
    this.cam.updateProjectionMatrix();
  }

  private listen() {
    addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "Escape") return this.taps.escape();
      const k = KEYS[e.code], busy = document.activeElement?.closest("button,aside,input,select,dialog");
      if (k && !busy) {
        e.preventDefault();
        if (this.locked) return;
        this.keys[k] = true;
        this.goal = null;
        this.taps.walk();
      } else if (/^(Space|KeyE|Enter)$/.test(e.code) && !busy && !this.locked) {
        e.preventDefault();
        this.taps.action();
      }
    });
    addEventListener("keyup", (e) => { const k = KEYS[e.code]; if (k) this.keys[k] = false; });
    addEventListener("blur", () => this.stop());

    const s = this.stage;
    s.addEventListener("pointerdown", (e) => {
      if (this.drag) return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, X: e.clientX, Y: e.clientY, moved: false };
      s.setPointerCapture(e.pointerId);
      s.focus({ preventScroll: true });
      if (this.aim) this.drop(e.clientX, e.clientY);
    });
    s.addEventListener("pointermove", (e) => {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      if (this.aim) return this.drop(e.clientX, e.clientY);
      if (Math.hypot(e.clientX - d.X, e.clientY - d.Y) > 7) d.moved = true;
      if (d.moved) {
        this.yaw -= (e.clientX - d.x) * 0.006;
        this.pitch = Math.max(0.05, Math.min(1, this.pitch + (e.clientY - d.y) * 0.004));
      }
      d.x = e.clientX;
      d.y = e.clientY;
    });
    s.addEventListener("pointercancel", () => (this.drag = null));
    s.addEventListener("pointerup", (e) => {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      if (!d.moved && !this.locked) this.tap(e.clientX, e.clientY);
    });
    s.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.dist = Math.max(3.4, Math.min(10, this.dist + e.deltaY * 0.005));
    }, { passive: false });
  }

  private ray(cx: number, cy: number) {
    const r = this.stage.getBoundingClientRect(), ray = new THREE.Raycaster();
    ray.setFromCamera(new THREE.Vector2(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1), this.cam);
    return ray;
  }
  private drop(cx: number, cy: number) {
    const p = this.ray(cx, cy).ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
    if (p) this.aim?.(p.x, p.z);
  }

  private tap(cx: number, cy: number) {
    const ray = this.ray(cx, cy);
    const shown = (o: THREE.Object3D | null) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
    const hits = ray.intersectObjects(this.scene.children, true).filter((h) => shown(h.object) && (h.object.userData.w || h.object === this.area.ground));
    const hit = hits.find((h) => h.object.userData.w === "letter") ?? this.past(hits); // lá thư nhỏ, hay bị chính cô ấy đứng chắn
    if (!hit) return;
    if (hit.object === this.area.ground) {
      this.taps.walk();
      this.goal = { x: hit.point.x, z: hit.point.z, stuck: 0 };
    } else this.taps.word(hit.object.userData.at?.(hit.point) ?? hit.object.userData.w, hit.object.userData.thing);
  }

  /** Cô ấy và cún hay đứng chắn trước món đồ: món nằm ngay phía sau được ưu tiên hơn mái tóc hay bộ lông. */
  private past(hits: THREE.Intersection[]) {
    const mine = (o: THREE.Object3D | null) => { for (; o; o = o.parent) if (this.taps.mine(o)) return true; return false; };
    const first = hits[0], next = hits.find((h) => !mine(h.object));
    return first && next && next.object !== this.area.ground && next.distance - first.distance < 5 ? next : first;
  }

  private stick(el: HTMLElement) {
    const knob = el.firstElementChild as HTMLElement;
    const move = (e: PointerEvent) => {
      if (this.locked) return;
      const r = el.getBoundingClientRect();
      let x = (e.clientX - r.left - r.width / 2) / 46, y = (e.clientY - r.top - r.height / 2) / 46;
      const l = Math.hypot(x, y);
      if (l > 1) { x /= l; y /= l; }
      this.joy = { x, y };
      knob.style.transform = `translate(${x * 36}px,${y * 36}px)`;
      this.goal = null;
      this.taps.walk();
    };
    const up = () => { this.joy = { x: 0, y: 0 }; knob.style.transform = ""; };
    el.addEventListener("pointerdown", (e) => { el.setPointerCapture(e.pointerId); move(e); });
    el.addEventListener("pointermove", (e) => { if (el.hasPointerCapture(e.pointerId)) move(e); });
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
  }

  /** Quay dần camera để nhìn về một điểm. */
  face(from: THREE.Vector3, x: number, z: number) { this.turnTo = Math.atan2(from.x - x, from.z - z); }

  stop() { this.keys = {}; this.joy = { x: 0, y: 0 }; this.goal = null; }

  /** Đi một bước; trả về có thật sự di chuyển không. */
  walk(me: Walker, dt: number) {
    if (this.locked) return false;
    const p = me.pos, k = this.keys;
    const ix = (k.r ? 1 : 0) - (k.l ? 1 : 0) + this.joy.x, iz = (k.d ? 1 : 0) - (k.u ? 1 : 0) + this.joy.y;
    let dx = 0, dz = 0;
    if (Math.hypot(ix, iz) > 0.12) {
      const c = Math.cos(this.seen), s = Math.sin(this.seen); // theo hướng đang nhìn thật, kể cả khi camera bị đẩy lệch
      dx = ix * c + iz * s;
      dz = -ix * s + iz * c;
    } else if (this.goal) {
      dx = this.goal.x - p.x;
      dz = this.goal.z - p.z;
      if (Math.hypot(dx, dz) < 0.15 || this.goal.stuck > 25) { this.goal = null; return false; }
    } else return false;
    const base = Math.atan2(dx, dz), v = 3.7 * dt;
    // Vướng vật cản thì lách dần sang một bên, giữ nguyên bên đã chọn để không giật qua lại.
    for (const off of [0, 0.5, 1, 1.45]) for (const side of off ? [this.side, -this.side] : [1]) {
      const a = base + off * side, x = p.x + Math.sin(a) * v, z = p.z + Math.cos(a) * v;
      if (!this.area.free(x, z)) continue;
      if (off) this.side = side;
      p.x = x;
      p.z = z;
      this.trail.push([x, z]);
      me.heading = turn(me.heading, a, 1 - Math.exp(-dt * 12));
      const behind = Math.atan2(-Math.sin(a), -Math.cos(a));
      if (!this.drag) this.yaw = turn(this.yaw, behind, dt * (Math.cos(behind - this.yaw) < -0.5 ? 0 : 0.75));
      return true;
    }
    if (this.goal) this.goal.stuck++;
    return false;
  }

  render(p: THREE.Vector3, dt: number) {
    if (this.turnTo !== null) {
      this.yaw = turn(this.yaw, this.turnTo, 1 - Math.exp(-dt * 6));
      if (this.drag || Math.abs(Math.sin(this.yaw - this.turnTo)) < 0.02) this.turnTo = null;
    }
    const f = this.focus, tall = this.cam.aspect < 1 ? 1.1 : 1;
    const D = (f?.dist ?? this.dist) * tall, yaw = f?.yaw ?? this.yaw, pitch = f ? (f.pitch ?? 0.16) : this.pitch;
    if (f) this.tgt.set(f.x, f.y, f.z);
    else this.tgt.set(p.x, 1.35, p.z);
    const w = this.want.set(
      this.tgt.x + Math.sin(yaw) * Math.cos(pitch) * D,
      this.tgt.y + Math.sin(pitch) * D,
      this.tgt.z + Math.cos(yaw) * Math.cos(pitch) * D,
    );
    if (!f) {
      this.area.clamp(w, p);
      this.seen = Math.atan2(w.x - p.x, w.z - p.z);
    }
    const k = this.first ? 1 : 1 - Math.exp(-dt * (f ? 4 : 9));
    this.first = false;
    this.cam.position.lerp(w, k);
    this.look.lerp(this.tgt, k);
    this.cam.lookAt(this.look);
    // điện thoại: khung hỏi chiếm nửa dưới, nên đẩy cảnh lên để vẫn thấy nhân vật
    const c = document.body.classList, w0 = this.stage.clientWidth, h0 = this.stage.clientHeight;
    const lift = w0 <= 700 && (c.contains("asking") || c.contains("reading")) ? 0.17 : 0;
    this.lift += (lift - this.lift) * Math.min(1, dt * 8);
    if (this.lift > 0.001) this.cam.setViewOffset(w0, h0, 0, this.lift * h0, w0, h0);
    else if (this.cam.view?.enabled) this.cam.clearViewOffset();
    this.renderer.render(this.scene, this.cam);
  }

  /** Nhảy thẳng tới góc nhìn mới, dùng khi đổi cảnh. */
  cut(yaw: number) { this.yaw = yaw; this.first = true; this.trail.length = 0; this.stop(); }

  /** Mục tiêu đang khuất bên nào của màn hình, null nếu đang thấy. */
  hiddenSide(x: number, y: number, z: number): "left" | "right" | null {
    const s = this.project(x, y, z);
    if (s && s.x > 0 && s.x < this.stage.clientWidth) return null;
    return new THREE.Vector3(x, y, z).applyMatrix4(this.cam.matrixWorldInverse).x < 0 ? "left" : "right";
  }

  /** Vị trí trên màn hình của một điểm trong phố, null nếu ở sau lưng camera. */
  project(x: number, y: number, z: number) {
    const v = new THREE.Vector3(x, y, z).project(this.cam);
    if (v.z > 1) return null;
    return { x: ((v.x + 1) / 2) * this.stage.clientWidth, y: ((1 - v.y) / 2) * this.stage.clientHeight };
  }
}
