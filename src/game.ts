import * as THREE from "three";
import { WEAR, noDress, putOn, shirtOnly, takeOff, wearing, worn } from "./actors/clothes";
import { Cat, Dog, EARS, LIPS, LOOKS, Npc, Walker, girlLook, linhLook, turn } from "./actors/cast";
import map from "./data/map.json";
import { CHAPTERS, EARLY, WORDS, line, nearWords, shuffle, word, wordRead, wordText, wrongLines, wrongWords } from "./systems/content";
import { RAIN, pickRain, review, type Store } from "./systems/store";
import type { AreaId, Chapter, Lang, Learn, Line, Step } from "./systems/types";
import { grammarButton } from "./ui/grammar";
import { bell, chime, plop, song, thunder, whistle, wind } from "./systems/voice";
import { ask, escapeAsk } from "./ui/ask";
import { chooseOne, chooseShirt } from "./ui/choose";
import { pickOne } from "./ui/pick";
import { nameCard } from "./ui/name";
import { photoPicture, placeCard, press } from "./ui/place";
import { chapterEnd, settings } from "./ui/dialogs";
import { $, ICON, button, el, say, setUiLang, soundButton, t, type Key } from "./ui/dom";
import { Panels, fillLine, meaningLang, pet } from "./ui/panels";
import { Room } from "./world/room";
import { CORNER, CafeBo, POT } from "./world/cafe";
import type { Area, Door, Spot, Thing } from "./world/area";
import { Bedroom, CLOSET, PHOTO, type Placed } from "./world/bedroom";
import { ITEMS, type Item } from "./world/furniture";
import { HomeShop } from "./world/homeshop";
import { ball, box, canvasTex, fadeMat, MAT, WAVE, grp, put, rbox, type Part } from "./world/kit";
import { backpack, basket, bowParts, food, oneShoe, pocketLetter, type Food } from "./world/props";
import { Classroom, SEAT } from "./world/classroom";
import { LINH, SonShop } from "./world/cosmetics";
import { HoaShop } from "./world/shop";
import { LAMPS, handLamp, umbrella } from "./world/rain";
import { DARK, Town } from "./world/town";
import { View } from "./world/view";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const COINS = { name: 5, chapter: 30 };
type Near = Npc | Thing | Door | Spot;
const isDoor = (n: Near | null): n is Door => !!n && "door" in n;
const isSpot = (n: Near | null): n is Spot => !!n && "spot" in n;
const isThing = (n: Near | null): n is Thing => !!n && "mats" in n;
const BIG = 1.5; // cái áo rộng thùng thình dì Hoa đưa thử
interface Anchor { x: number; y: number; z: number }

export class Game {
  scene = new THREE.Scene();
  town: Town;
  view: View;
  me: Walker;
  dog: Dog;
  cat: Cat;
  area: Area;
  private carried: THREE.Group | null = null;
  private basket: THREE.Group | null = null;
  private pack: THREE.Group | null = null;
  /** cảnh dựng sẵn đang điều khiển nhân vật */
  private script: ((dt: number) => boolean) | null = null;
  private sender: Walker;
  private senderGo = false;
  private panels: Panels;
  private marker: THREE.Mesh;
  private target: (() => Anchor) | null = null;
  private near: Near | null = null;
  private bubbleAt: (() => Anchor) | null = null;
  private busy = false;
  private objective: { key: Key; name?: () => string } = { key: "goalStory" };
  private checks: { test: () => boolean; done: () => void }[] = [];
  private still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  constructor(private store: Store) {
    this.town = new Town(this.scene, this.still);
    this.area = this.town;
    this.view = new View($("stage"), $("stick"), this.scene, this.town, {
      walk: () => this.panels.close(),
      word: (id, thing) => this.openWord(id, thing),
      mine: (o) => o === this.me.body.g || o === this.dog.body.b,
      action: () => this.act(),
      escape: () => { escapeAsk(); this.panels.close(); },
    });
    this.me = new Walker(this.scene, girlLook(store.data.player.outfit), this.still);
    this.me.pos.set(map.start[0], 0, map.start[1]);
    this.me.heading = Math.PI;
    this.dog = new Dog(this.scene, this.still);
    this.dog.pos.set(map.dogStart[0], 0, map.dogStart[1]);
    this.cat = new Cat(this.scene, this.still);
    this.sender = new Walker(this.scene, LOOKS.sender, this.still);
    this.sender.body.g.visible = false;
    const arrow: Part[] = [[new THREE.ConeGeometry(0.24, 0.42, 20), "#ffd46b", [0, 0, 0], [Math.PI, 0, 0]]];
    this.marker = put(this.scene, "", arrow, [0, 0, 0], 0, fadeMat(1, { emissive: "#a86f10", fog: false, depthTest: false, transparent: true }));
    this.marker.renderOrder = 10; // luôn thấy, kể cả khi bị tán cây che
    this.marker.visible = false;

    this.panels = new Panels(store, () => this.hud(), () => $("stage").focus({ preventScroll: true }));
    $("act").onclick = () => this.act();
    $("point").innerHTML = ICON.point;
    $("point").onclick = () => { const g = this.target?.(); if (g) this.view.face(this.me.pos, g.x, g.z); $("stage").focus({ preventScroll: true }); };
    $("bag").onclick = () => (this.panels.open === "kho" ? this.panels.close() : this.panels.openKho());
    $("gear").onclick = () => { this.panels.close(); this.view.stop(); settings(store, (l) => this.setUi(l), () => this.replay(), () => void this.rename(), () => this.relabel()); };
    $("gear").innerHTML = ICON.gear;
    $("shelf").onclick = () => this.browse();
    this.restore();
    this.drawLangs();
    this.town.dress(store.lang);
    void document.fonts?.ready.then(() => this.town.dress(store.lang));
    this.hud();
    this.loop();
  }

  /* ---------- tiến độ ---------- */

  private get chapter(): Chapter | undefined { return CHAPTERS.find((c) => c.chapter === this.store.data.story.chapter); }

  private restore() {
    const st = this.store.data.story;
    pet.name = this.store.data.dogName ?? "";
    st.colored.forEach((id) => this.town.color(id, true));
    this.dog.coat(st.chapter);
    this.mood(true);
    this.sync();
    if (this.fresh) { WAVE.value.set(0, 0, 95); this.town.sky(1, 1, true); } // màn đầu thấy phố còn đủ màu, để cảnh mở màn làm nó phai đi
    // chương 8 chơi dở trong công viên thì bắt đầu lại ngay ở đó
    if (st.chapter === 8 && st.step > 0 && st.step < 9 && this.area === this.town) {
      const L = map.last, [x, z] = st.step === 1 ? L.start : [L.seat[0] + 1.6, L.seat[1] - 1.3];
      this.me.pos.set(x, 0.2, z);
      this.me.heading = st.step === 1 ? -Math.PI / 2 : 0;
      if (this.lastPast("call")) this.dog.place(x + 0.3, z + 1.8);
      this.view.cut(st.step === 1 ? 1.5 : Math.PI);
      this.town.shade(true);
      this.sync();
    }
  }

  /** Bày cảnh cho khớp với bước đang chơi, kể cả khi vừa tải lại trang. */
  private sync() {
    const st = this.store.data.story, two = st.chapter === 2, steps = CHAPTERS.find((c) => c.chapter === 2)!.steps;
    const at = (name: string) => steps.findIndex((s) => s.type === "event" && s.event === name);
    const chase = at("chase"), down = at("cat_down"), big = at("try_big");
    const hoa = this.town.npcs.find((n) => n.id === "hoa")!;
    hoa.shown = st.chapter === 1 || st.chapter === 7 || st.chapter === 8; // từ chương 2, dì Hoa ở trong tiệm
    this.town.npcs.find((n) => n.id === "bo")!.shown = st.chapter < 3 || st.chapter === 7 || st.chapter === 8;
    this.town.market(st.chapter >= 3);
    this.syncCook();
    this.syncSchool();
    this.syncFest();
    this.syncRoom();
    this.syncRain();
    this.syncLast();
    const prints = two && st.step >= 2 && st.step <= chase;
    this.town.paws(prints);
    this.town.openGate(st.chapter > 2 || (two && st.step > chase), st.step !== chase + 1);
    if (this.area instanceof HoaShop) {
      this.area.paws(prints);
      this.area.npcs[0].worried = two && st.step < 2;
    }
    const c = this.cat, inTree = two && st.step > chase && st.step <= down;
    c.running = false;
    c.shown = this.area === this.town && (st.chapter > 2 || (two && st.step > chase));
    c.shoe.visible = inTree;
    if (inTree) { c.pos.set(...this.branch()); c.body.g.rotation.y = 0.6; }
    else if (st.chapter > 2) { c.pos.set(map.catHome[0], 0, map.catHome[1]); c.body.g.rotation.y = 0.9; }
    else { c.pos.set(...this.byFish()); c.body.g.rotation.y = 0.9; }
    this.carry(two && st.step === down + 1);
    if (two && st.step === big + 1) this.me.wear({ ...girlLook(shirtOnly(this.store.data.player.outfit)), fit: BIG });
  }
  /** Chương 3: giỏ trên tay đựng đúng những món đã mua, nồi súp chín hay chưa. */
  private syncCook() {
    const st = this.store.data.story, three = st.chapter === 3, steps = CHAPTERS.find((c) => c.chapter === 3)!.steps;
    const cook = steps.findIndex((s) => s.type === "event" && s.event === "cook");
    const bought = steps.slice(0, st.step).flatMap((s) => (s.type === "buy" ? [s.stall as Food] : []));
    this.holdBasket(three && st.step > 0 && st.step <= cook ? bought : null);
    if (this.area instanceof CafeBo) this.area.cooked(st.chapter > 3 || (three && st.step > cook));
  }
  /** Chương 4: những món đã nhặt, hộp bút của Linh, và cún đang đợi ở cổng hay không. */
  private syncSchool() {
    const st = this.store.data.story, four = st.chapter === 4, steps = CHAPTERS.find((c) => c.chapter === 4)!.steps;
    const at = (name: string) => steps.findIndex((s) => s.type === "event" && s.event === name);
    const named = (id: string) => four && steps.slice(0, st.step).some((s) => s.type === "name" && s.object === id);
    this.town.schoolDay(st.chapter >= 4, st.chapter > 4 ? ["backpack", "book"] : ["backpack", "book"].filter(named));
    this.pack?.removeFromParent();
    this.pack = null;
    if (named("backpack")) {
      this.pack = grp(this.me.body.b, 0, 0.32, -0.33);
      this.pack.rotation.y = Math.PI;
      this.pack.scale.setScalar(0.85);
      backpack(this.pack, [0, 0, 0]);
    }
    const wait = steps.findIndex((s) => s.type === "speak" && s.line === "c4_01");
    this.waiting = four && st.step > wait && st.step <= at("reunite");
    this.dog.leaf.visible = this.waiting && st.step > at("window");
    this.dog.shown = !this.waiting || this.area === this.town;
    if (this.waiting) {
      const [x, z] = map.school.dog;
      if (this.area !== this.town || Math.hypot(this.dog.pos.x - x, this.dog.pos.z - z) > 6) this.dog.place(x, z);
      this.dog.stay(x, z);
    }
    if (this.area instanceof Classroom) {
      this.area.lend(st.chapter > 4 || (four && st.step > at("lesson")));
      this.area.npcs.find((n) => n.id === "linh")!.shown = four;
    }
    this.town.npcs.find((n) => n.id === "linh")!.shown = st.chapter > 4 || (four && st.step === at("reunite"));
    this.schoolShut = four && st.step <= at("signs");
  }
  /** Chương 5: Linh đang ở đâu, trời tối chưa, đèn sân khấu và chiếc nơ của cún. */
  private syncFest() {
    const st = this.store.data.story, five = st.chapter === 5, steps = CHAPTERS.find((c) => c.chapter === 5)!.steps;
    const at = (name: string) => steps.findIndex((s) => s.type === "event" && s.event === name);
    const past = (name: string) => st.chapter > 5 || (five && st.step > at(name));
    const out = this.town.npcs.find((n) => n.id === "linh")!, F = map.fest, home = map.npcs.find((n) => n.id === "linh")!, look = this.store.data.player.outfit;
    const night = five && past("dogbow");
    out.act = "";
    out.face = null;
    out.h = home.h;
    if (five) {
      out.shown = !past("ahead") || night;
      if (night) out.place(F.foot[0], F.foot[1], 0.9);
      else out.place(F.hide[0], F.hide[1], 1.2);
    } else if (st.chapter !== 7 && st.chapter !== 8) out.place(home.x, home.z, home.ry);
    this.dressLinh(out, st.chapter < 5 ? [] : look, !night && st.chapter !== 7 && st.chapter !== 8);
    if (this.area instanceof SonShop) {
      this.area.linh.shown = five && !night;
      this.dressLinh(this.area.linh, look, false);
    }
    this.dog.body.bow.visible = past("dogbow");
    this.town.fest(st.chapter >= 5, st.chapter > 5 || night);
    this.town.evening(night && this.area === this.town);
    this.town.glow(night && past("show"));
    this.town.crowd(false);
    this.town.letter(st.chapter === 5 && night && past("show"));
    this.mood();
  }
  /** Chương 6: đồ đã đặt trong phòng, đèn đã bật chưa, tủ và tấm ảnh. */
  private syncRoom() {
    if (!(this.area instanceof Bedroom)) return;
    const st = this.store.data.story, six = st.chapter === 6, steps = CHAPTERS.find((c) => c.chapter === 6)!.steps, r = this.area;
    const past = (test: (s: Step) => boolean) => st.chapter > 6 || (six && st.step > steps.findIndex(test));
    const seen = (name: string) => past((s) => s.type === "event" && s.event === name);
    // đang giữa chương mà bản lưu thiếu món đã đặt thì bày lại vào chỗ gợi ý
    if (six) for (const id of ITEMS) if (past((s) => s.type === "place" && s.item === id) && !this.store.data.room.some((x) => x.item === id)) this.store.data.room.push(r.hint(id));
    r.arrange(this.store.data.room, st.chapter > 6, this.stored().length);
    r.push(seen("stuck") ? 1 : 0);
    r.showPhoto(seen("photo") ? "wall" : seen("stuck") ? "floor" : "none");
    r.light(seen("light") ? 1 : 0);
    this.town.indoor(r.lit);
  }
  /** Chương 7: đêm mưa, đèn đã thắp tới đâu, ai đang đi cùng, cún đã chạy mất chưa. */
  private syncRain() {
    const st = this.store.data.story, seven = st.chapter === 7, steps = CHAPTERS.find((c) => c.chapter === 7)!.steps, town = this.town, R = map.rain;
    const past = (test: (s: Step) => boolean) => seven && st.step >= steps.length - [...steps].reverse().findIndex(test); // đã qua bước cuối cùng khớp
    const seen = (name: string) => past((s) => s.type === "event" && s.event === name);
    const last = this.lastPast("bloom"), search = st.chapter === 8 && !last; // chương 8: mọi người vẫn cầm đèn tới lúc trời sáng hẳn
    this.lost = seen("storm") || (st.chapter === 8 && !this.lastPast("call"));
    if (this.lost) this.dog.shown = false;
    const named = steps.findIndex((s) => s.type === "name"), lit = seven ? steps.slice(0, st.step).filter((s) => s.type === "lamp").length : 0;
    const k = !seven ? 1 : seen("dark") ? 0.3 + (0.7 * lit) / RAIN : 0.6;
    town.rain.show(seven, past((s) => s.type === "talk" && s.npc === "linh"), seen("chain"));
    town.rain.brolly.visible = seven && st.step <= named;
    town.thing("umbrella")!.locked = !(seven && st.step === named);
    town.rain.set(lit);
    town.dim(k);
    town.wet(seven);
    if (seven) {
      town.npcs.forEach((n) => { if (n.id.startsWith("seller_")) n.shown = false; }); // đêm mưa chợ nghỉ
      town.mood(k, k);
      if (this.area === town) town.storm(lit / RAIN);
    }
    this.floorBow(seven && st.step === 1 && this.area instanceof Bedroom);

    // cái ô trên tay
    const hold = seven && st.step > named && this.area === town; // vào phòng thì cụp ô
    if (hold !== !!this.brolly?.parent) {
      this.brolly?.removeFromParent();
      this.brolly = null;
      if (hold) {
        this.brolly = grp(this.me.body.b, 0.3, 0.92, 0.3);
        this.brolly.rotation.set(-0.16, 0, 0.1);
        umbrella(this.brolly, "#ffcf4a");
      }
    }
    this.me.hold = hold;

    // người đi cùng
    this.helpers = [];
    for (const id of ["hoa", "bo", "linh"] as const) {
      const n = town.npcs.find((x) => x.id === id)!, joined = past((s) => s.type === "talk" && s.npc === id), [x, z] = R[id];
      const lamp = this.handLamps.get(n);
      if ((joined || search) && lamp?.parent !== n.body.b) { lamp?.removeFromParent(); this.handLamps.set(n, handLamp(n.body.b)); }
      if (!joined && !search && lamp) { lamp.removeFromParent(); this.handLamps.delete(n); }
      n.follow = joined;
      if (joined) {
        const i = this.helpers.push(n) - 1;
        if (this.dist(n.x, n.z) > 7) n.place(this.me.pos.x + [-1.1, 1.1, 0][i], this.me.pos.z + [0.6, 0.6, 1.2][i], Math.PI);
      } else if (seven && (n.x !== x || n.z !== z)) n.place(x, z, id === "bo" ? -Math.PI / 2 : id === "linh" ? 1.2 : 0.4);
    }
  }
  /** cún đã chạy mất */
  private lost = false;
  private brolly: THREE.Group | null = null;
  private handLamps = new Map<Npc, THREE.Group>();
  private helpers: Npc[] = [];

  /** Chương 8 đã qua cảnh nào chưa; hết truyện thì coi như qua hết. */
  private lastPast(event: string) {
    const st = this.store.data.story;
    return st.chapter > 8 || (st.chapter === 8 && st.step > CHAPTERS.find((c) => c.chapter === 8)!.steps.findIndex((s) => s.type === "event" && s.event === event));
  }
  /** Chương 8: người gửi thư ở đâu, cún còn trong lòng chị hay đã có tên, trời sáng chưa. */
  private syncLast() {
    const st = this.store.data.story, eight = st.chapter === 8, past = (e: string) => this.lastPast(e), town = this.town, L = map.last, out = this.area === town, d = this.dog;
    const n = town.npcs.find((x) => x.id === "sender")!, home = map.npcs.find((x) => x.id === "sender")!;
    n.shown = st.chapter >= 8;
    town.npcs.forEach((p) => (p.plain = false));
    const called = past("call"), turned = past("turn"), bloom = past("bloom"), arrived = past("home");
    n.body.b.visible = true; // lead() có thể vừa ẩn đi vì sát ống kính
    n.low = eight && !turned;
    this.scarf(n, !eight || bloom ? "neck" : turned ? "arms" : "off");
    n.follow = eight && bloom && !arrived;
    if (n.follow) {
      this.helpers = [n];
      if (this.dist(n.x, n.z) > 7) n.place(this.me.pos.x - 1.1, this.me.pos.z + 0.4, Math.PI);
    } else if (eight) {
      const [x, z, ry] = arrived ? L.door.sender : [...L.seat, turned ? Math.PI / 2 : -Math.PI / 2];
      if (n.x !== x || n.z !== z) n.place(x, z, ry);
      if (!turned) n.face = null;
    } else if (n.x !== home.x || n.z !== home.z) n.place(home.x, home.z, home.ry);

    d.wrap(eight && !called);
    d.hold = eight && !called ? -Math.PI / 2 : null; // nằm quay lưng vào lòng chị; ngoảnh lại thì đầu chui vào mặt chị
    d.lit(eight && !past("christen") ? 0.86 : 1);
    if (st.chapter >= 8) {
      if (eight && !past("christen")) d.coat(5);
      else d.coat(8);
      d.body.bow.visible = past("christen");
    }
    d.label(past("christen") ? this.store.data.dogName : null);
    if (!eight) return;
    if (!called) {
      d.shown = out;
      if (out) { d.place(L.lap[0], L.lap[1]); d.heading = -Math.PI / 2; d.stay(L.lap[0], L.lap[1]); }
    }
    const at = bloom ? L.door : L.trail, search = !bloom;
    for (const id of ["hoa", "bo", "linh"] as const) {
      const p = town.npcs.find((x) => x.id === id)!, [x, z, ry] = at[id];
      if (p.x !== x || p.z !== z) p.place(x, z, ry);
      p.plain = search;
    }
    town.npcs.forEach((p) => { if (p.id.startsWith("seller_")) p.shown = past("finale"); }); // sáng sớm chợ chưa họp
    town.rain.show(true, false, !bloom);
    town.rain.morning(true, !called, bloom && !past("finale"));
    town.rain.set(bloom ? 0 : RAIN, true); // trời sáng thì đèn tắt
    if (!bloom) { town.mood(0.3, 0.3); town.dim(0.3); }
    if (out) town.dawn(bloom ? 1 : 0);
  }
  private scarfOn = "neck";
  private scarfMesh: THREE.Group | null = null;
  /** Chiếc khăn len: đang quấn cho cún, ôm trên tay, hay quàng ở cổ. */
  private scarf(n: Npc, where: "off" | "arms" | "neck") {
    n.hug = where === "arms";
    if (this.scarfOn === where) return;
    this.scarfOn = where;
    n.wear(where === "neck" ? LOOKS.sender : { ...LOOKS.sender, scarf: undefined });
    this.scarfMesh = null;
    if (where !== "arms") return;
    this.scarfMesh = grp(n.body.b, 0, 0.52, 0.34);
    put(this.scarfMesh, "", [
      [rbox(0.46, 0.13, 0.26, 0.06), "#d8343f", [0, 0, 0]], [rbox(0.42, 0.1, 0.24, 0.05), "#e4515a", [0.01, 0.1, 0]],
      [rbox(0.15, 0.4, 0.05, 0.03), "#d8343f", [-0.14, -0.2, 0.12], [-0.08, 0, 0.05]], [rbox(0.15, 0.05, 0.055, 0.02), "#f0a0a4", [-0.15, -0.36, 0.135], [-0.08, 0, 0.05]],
    ]);
  }

  private bowMesh: THREE.Mesh | null = null;
  /** Chiếc nơ cún làm rơi trên sàn phòng. */
  private floorBow(on: boolean) {
    this.bowMesh?.removeFromParent();
    this.bowMesh?.geometry.dispose();
    this.bowMesh = null;
    if (!on) return;
    this.bowMesh = put(this.scene, "bow", bowParts([0, 0, 0], 1.25), [-0.35, 0.16, 2.35], 3);
    this.bowMesh.rotation.set(-1.15, 0, 0.35);
  }

  /** Người đi cùng bước hai bên cô ấy, tính theo hướng camera để không bao giờ chắn ống kính. */
  private lead() {
    const eye = this.view.cam.position;
    this.helpers.forEach((n) => (n.body.b.visible = Math.hypot(eye.x - n.x, eye.z - n.z) > 2)); // sát ống kính thì tạm ẩn, kẻo che hết màn hình
    if (this.area !== this.town || !this.helpers.length || this.staged || this.view.locked) return;
    const p = this.me.pos, c = this.view.cam, a = Math.atan2(c.position.x - p.x, c.position.z - p.z), wide = c.aspect < 1 ? 1.15 : 1.6;
    this.helpers.forEach((n, i) => {
      const [side, ahead] = [[1, 0.2], [-1, 0.2], [1.5, 1.7]][i];
      const at = (k: number, f: number): [number, number] => [p.x + Math.cos(a) * side * wide * k - Math.sin(a) * f, p.z - Math.sin(a) * side * wide * k - Math.cos(a) * f];
      const to = [at(1, ahead), at(0.8, ahead + 1), at(1, -0.8), at(-1, 1.4)].find((q) => this.town.free(...q, 0.3)) ?? at(0.7, 0.4);
      if (Math.hypot(n.x - to[0], n.z - to[1]) > (n.goTo ? 0.12 : 0.9)) n.goTo = to;
    });
  }
  /** cảnh dựng sẵn đang tự đặt chỗ cho người đi cùng */
  private staged = false;

  /** Mười hai từ của đêm mưa, chọn một lần rồi giữ nguyên để tải lại không bị đổi. */
  private rainWords() {
    const d = this.store.data;
    if (d.rain.length < RAIN) {
      const met = d.story.colored.filter((x) => x !== "fountain").map((x) => (x === "shoe_left" ? "shoe" : x)).filter((x) => WORDS.has(x));
      const all = [...pickRain(this.store.now, met, EARLY, (id) => wordText(word(id), this.store.lang).length), ...WORDS.keys()].filter((x) => x !== "umbrella");
      d.rain = [...new Set(all)].slice(0, RAIN);
      this.store.save();
    }
    return d.rain;
  }

  /** Những món đã mua nhưng đang cất trong tủ đồ. */
  private stored(): Item[] { return ITEMS.filter((id) => !this.store.data.room.some((x) => x.item === id)); }

  private dressed = new WeakMap<Npc, string>();
  private dressLinh(n: Npc, outfit: string[], book: boolean, sing = false) {
    const key = `${outfit.filter((x) => /^(lip|ear)_/.test(x))}|${book}|${sing}`;
    if (this.dressed.get(n) === key) return;
    this.dressed.set(n, key);
    n.wear(linhLook(outfit, { book, sing }));
  }
  /** cún đang ngồi đợi ở cổng trường */
  private waiting = false;
  /** chưa tìm ra lớp thì chưa vào được cửa trường */
  private schoolShut = false;

  private holdBasket(items: Food[] | null) {
    this.basket?.removeFromParent();
    this.basket?.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
    this.basket = null;
    if (!items) return;
    this.basket = grp(this.me.body.a1, -0.12, -0.6, 0.06);
    basket(this.basket, items);
  }

  private branch(): [number, number, number] { return [map.catTree[0] + 1.6, 2.33, map.catTree[1] + 0.95]; }
  private byFish(): [number, number, number] { return [-5.1, 0.2, -18.2]; }

  private carry(on: boolean) {
    this.carried?.removeFromParent();
    this.carried = null;
    if (!on) return;
    this.carried = grp(this.me.body.a2, 0.1, -0.42, 0.06);
    oneShoe(this.carried, [0, 0, 0]);
  }

  private mood(instant = false) {
    const { colored, chapter, step } = this.store.data.story, lit = colored.includes("fountain");
    const sung = chapter > 5 || (chapter === 5 && CHAPTERS[4].steps.slice(0, step).some((s) => s.type === "event" && s.event === "show"));
    this.town.mood(lit ? 1 : 0, sung ? 1 : lit ? 0.75 : 0, instant); // hát xong đêm hội thì cả công viên lên màu
    this.town.sky(lit ? 1 : 0, lit ? 1 : 0, instant);
    this.town.spread(chapter < 7 ? colored : [], instant); // đêm mưa thì cả phố nhạt đi như nhau
  }
  /** Chưa qua lời thoại đầu tiên: còn phải xem cảnh mở màn. */
  private get fresh() { const s = this.store.data.story; return s.chapter === 1 && s.step === 0 && !s.colored.length; }

  private replay() {
    this.store.data.story = { chapter: 1, step: 0, colored: [] };
    this.store.data.room = [];
    this.store.data.rain = [];
    this.store.data.dogName = null;
    const p = this.store.data.player;
    p.outfit = p.outfit.filter((x) => !/^(lip|ear)_/.test(x));
    this.store.replace(this.store.data);
  }

  private addCoins(n: number) { this.store.data.player.coins += n; }

  /* ---------- nhiệm vụ ---------- */

  async play() {
    // tiếng đang học có thể vừa được chọn ở màn đầu
    this.town.dress(this.store.lang);
    this.drawLangs();
    this.hud();
    for (;;) {
      const c = this.chapter, st = this.store.data.story;
      if (!c) break;
      const step = c.steps[st.step];
      if (step) {
        await this.run(step, step.area ?? "town");
        st.step++;
        this.sync();
      } else {
        const done = st.chapter++;
        st.step = 0;
        this.addCoins(COINS.chapter);
        this.store.save();
        this.dog.coat(st.chapter);
        this.dog.jump();
        this.lock(true);
        this.sync();
        await chapterEnd(this.store, done);
      }
      this.store.save();
    }
    this.lock(false);
    this.setGoal("goalFree", null, () => this.store.data.dogName ?? t("dogPlain"));
  }

  private async run(s: Step, area: AreaId) {
    switch (s.type) {
      case "say":
        await this.reach(area, () => {}, () => true);
        this.setGoal("goalStory", null);
        if (s.lines[0] === "c1_01" && this.fresh) await this.openingScene();
        if (s.lines[0] === "c5_08") this.noteView(true);
        if (s.lines[0] === "c7_07") this.benchView(true);
        if (s.lines[0] === "c8_07") this.doorView(true);
        if (s.lines[0] === "c8_02") { this.meet(); this.dog.place(map.last.seat[0] + 1.5, map.last.seat[1] - 0.9); this.faceSender(false); }
        await this.talk(s.lines, false, s.lines[0] === "c8_02");
        this.view.focus = null;
        if (this.store.data.story.chapter === 1 && this.store.data.story.step === 0) await this.dogNote();
        return;
      case "name": {
        if (this.store.data.story.colored.includes(s.object)) return;
        return this.reach(area, () => {
          const th = this.area.things.find((x) => x.id === s.object)!;
          this.setGoal("goalName", () => ({ x: th.x, y: Math.min(th.h, 2.5), z: th.z }), () => wordText(word(th.word), meaningLang(this.store.lang)));
        }, () => this.store.data.story.colored.includes(s.object));
      }
      case "talk": {
        const npc = () => this.area.npcs.find((x) => x.id === s.npc)!;
        await this.reach(area, () => this.setGoal((s.goal ?? "goalTalk") as Key, () => ({ x: npc().x, y: npc().h + 0.35, z: npc().z }), () => t(s.npc as Key)),
          () => this.dist(npc().x, npc().z) < 2.1);
        return this.talk(s.lines);
      }
      case "event":
        if (s.event === "signs") {
          const d = this.town.doors.find((x) => x.to === "school")!;
          await this.reach(area, () => this.setGoal("goalSigns", () => ({ x: d.x, y: 1.6, z: d.z })), () => this.dist(d.x, d.z) < 2);
        } else if (s.event === "found" || s.event === "home") {
          const [x, z] = s.event === "found" ? map.last.seat : map.last.home;
          this.view.focus = null;
          await this.reach(area, () => this.setGoal(s.event === "found" ? "goalPrints" : "goalHome", () => ({ x, y: 1.7, z })), () => this.dist(x, z) < (s.event === "found" ? 4.4 : 2.2));
        } else await this.reach(area, () => {}, () => true);
        this.setGoal("goalStory", null);
        return { sender: () => this.senderScene(), chase: () => this.chaseScene(), cat_down: () => this.catDownScene(), try_big: () => this.bigShirtScene(), cook: () => this.cookScene(), corner: () => this.cornerScene(), clock: () => this.clockScene(), signs: () => this.signScene(), lesson: () => this.lessonScene(), window: () => this.windowScene(), reunite: () => this.reuniteScene(),
          ahead: () => this.aheadScene(), lips: () => this.lipScene(), ears: () => this.earScene(), dogbow: () => this.bowScene(), show: () => this.showScene(),
          light: () => this.lightScene(), stuck: () => this.stuckScene(), photo: () => this.photoScene(),
          storm: () => this.stormScene(), dark: () => this.darkScene(), chain: () => this.chainScene(),
          dawn: () => this.dawnScene(), found: () => this.foundScene(), call: () => this.callScene(), turn: () => this.turnScene(), christen: () => this.nameScene(), bloom: () => this.bloomScene(), home: () => this.homeScene(), finale: () => this.finaleScene() }[s.event]();
      case "speak": {
        const dog = s.dog, near = s.near;
        if (dog) {
          await this.reach(area, () => {
            this.dog.stay(...dog);
            this.setGoal(s.goal as Key, () => ({ x: this.dog.pos.x, y: 1.75, z: this.dog.pos.z }));
          }, () => this.dist(...dog) < 5 && Math.hypot(this.dog.pos.x - dog[0], this.dog.pos.z - dog[1]) < 0.5);
        } else if (near) {
          await this.reach(area, () => this.setGoal(s.goal as Key, () => ({ x: near[0], y: 1.6, z: near[1] })), () => this.dist(...near) < (s.face ? 1.6 : 2.6));
          const [fx, fz] = s.face ?? [this.cat.pos.x, this.cat.pos.z];
          this.me.heading = Math.atan2(fx - this.me.pos.x, fz - this.me.pos.z);
        } else await this.reach(area, () => {}, () => true);
        await this.talk([s.line], s.known, !!s.face);
        if (dog) {
          this.dog.come();
          this.lock(true);
          await this.until(() => this.dog.mode === "follow");
          await wait(700);
        }
        return;
      }
      case "buy": {
        const th = this.town.thing(s.stall) ?? { x: 0, z: 0, r: 0, h: 0 };
        await this.reach(area, () => { Object.assign(th, this.area.things.find((x) => x.id === s.stall)); this.setGoal(area === "town" ? "goalBuy" : "goalBuyHere", () => ({ x: th.x, y: th.h, z: th.z }), () => wordText(word(s.stall), meaningLang(this.store.lang))); },
          () => this.dist(th.x, th.z) < th.r + 1.5);
        return this.buyScene(s);
      }
      case "lamp": {
        const [x, z] = LAMPS[s.n];
        await this.reach(area, () => this.setGoal("goalLamp", () => ({ x, y: 2.05, z })), () => this.dist(x, z) < 1.7);
        return this.lampScene(s.n);
      }
      case "place":
        await this.reach(area, () => {}, () => true);
        return this.placeScene(s.item);
      case "follow": {
        const path = map.trails[s.trail as keyof typeof map.trails] as [number, number][];
        return this.reach(area, () => {
          this.dog.lead(path);
          this.setGoal("goalFollow", () => ({ x: this.dog.pos.x, y: 1.75, z: this.dog.pos.z }));
        }, () => this.dog.arrived && this.dist(this.dog.pos.x, this.dog.pos.z) < 4);
      }
      case "choose":
        await this.reach(area, () => {}, () => true);
        return this.shirtScene();
    }
  }

  /** Cho đi lại tới khi `done`. Rời khỏi nơi diễn ra bước này thì dẫn về cửa rồi bày lại từ đầu. */
  private async reach(area: AreaId, setup: () => void, done: () => boolean) {
    for (;;) {
      while (this.area.id !== area) {
        const from = this.area.id;
        this.lock(false);
        // từ một tiệm sang tiệm khác luôn phải qua phố
        const door = this.area.doors.find((d) => d.to === area) ?? this.area.doors[0];
        this.setGoal(door.to === "town" ? "goalLeave" : "goalEnter", () => ({ x: door.x, y: 1.6, z: door.z }), () => (door.to === "town" ? "" : t(door.to).replace(/^[TQP](?=iệm|uán|hòng)/, (c) => c.toLowerCase())));
        await this.until(() => this.area.id !== from && !this.busy);
      }
      setup();
      if (done()) return;
      this.lock(false);
      await this.until(() => !this.busy && (this.area.id !== area || done()));
      if (this.area.id === area) return;
    }
  }

  /** đã xem cảnh chào ở tiệm dì Hoa trong lần mở trang này */
  private greeted = false;
  /** Bước qua cửa: tối màn hình, đổi cảnh, giải phóng cảnh cũ. */
  private async enter(to: AreaId) {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    this.near = null;
    bell();
    $("fade").classList.add("on");
    await wait(280);
    const old = this.area;
    if (old === this.town) this.town.root.visible = false;
    else old.dispose();
    this.area = this.view.area = to === "town" ? this.town : new { shop_hoa: HoaShop, shop_son: SonShop, cafe_bo: CafeBo, school: Classroom, shop_home: HomeShop, room: Bedroom }[to](this.scene, this.still);
    this.area.root.visible = true;
    if (this.area instanceof Room) this.area.cabinet?.label(this.store.lang);
    this.store.data.story.colored.forEach((id) => this.area.color(id, true));
    // ra phố thì đứng trước đúng cửa vừa bước ra, quay lưng lại cửa
    const out = to === "town", door = out && this.town.doors.find((d) => d.to === old.id), east = door && door.x > 0 ? -1 : 1;
    const side = door && door.out; // cửa ở dãy nhà phía nam thì bước ra về hướng bắc
    const [x, z] = side ? [door.x + side[0], door.z + side[1]] : door ? [door.x + 1.4 * east, door.z] : this.area.entry;
    this.me.pos.set(x, 0, z);
    this.me.heading = out && !side ? (Math.PI / 2) * east : Math.PI;
    this.dog.place(x + (out ? 0.6 * east : 1), z + (out ? 1 : 0.5));
    this.view.cut((door && door.yaw) || 0);
    this.sync();
    this.hud();
    const st = this.store.data.story, first = to === "shop_hoa" && st.chapter === 2 && st.step === 0 && !this.greeted, tall = this.view.cam.aspect < 1;
    if (first && this.area instanceof HoaShop) {
      const c = this.area.cabinet!;
      this.view.focus = { x: c.x + 1.3, y: c.h / 2 + 0.1, z: c.z + 0.3, dist: tall ? 5.6 : 4.6, yaw: 0, pitch: 0.05 };
    }
    await wait(120);
    $("fade").classList.remove("on");
    if (first) { this.greeted = true; await this.shopIntro(); }
    this.busy = false;
    this.lock(false);
  }

  private until(test: () => boolean) { return new Promise<void>((done) => this.checks.push({ test, done })); }
  private dist(x: number, z: number) { return Math.hypot(this.me.pos.x - x, this.me.pos.z - z); }

  private setGoal(key: Key, target: (() => Anchor) | null, name?: () => string) {
    this.objective = { key, name };
    this.target = target;
    this.hud();
  }

  private lock(on: boolean) {
    this.view.locked = on;
    if (on) { this.view.stop(); this.panels.close(); }
    this.hud();
  }

  /* ---------- thoại ---------- */

  private async talk(ids: string[], known = false, keepFacing = false) {
    this.busy = true;
    this.hideBubble();
    this.lock(true);
    for (const id of ids) {
      const x = line(id);
      const n = this.npcFor(x.speaker) ?? this.nearest((k) => this.dist(k.x, k.z) < 3);
      if (n && !keepFacing) this.me.heading = Math.atan2(n.x - this.me.pos.x, n.z - this.me.pos.z);
      if (x.mode === "speak") await this.speakLine(x, known);
      await this.sayLine(x);
    }
    this.busy = false;
  }

  private nearest(ok: (n: Npc) => boolean): Npc | undefined {
    return this.area.npcs.filter((n) => n.shown && !n.follow && ok(n)).sort((a, b) => this.dist(a.x, a.z) - this.dist(b.x, b.z))[0];
  }
  /** Người đang nói. "seller" và "guest" có nhiều người, lấy người gần nhất. */
  private npcFor(speaker: string) { return this.area.npcs.find((n) => n.id === speaker) ?? this.nearest((n) => n.id.startsWith(`${speaker}_`)); }

  private async speakLine(x: Line, known: boolean) {
    const l = this.store.lang, m = meaningLang(l), name = this.store.data.player.name;
    const read = (y: Line) => (l === "zh" ? fillLine({ ...y, zh: y.py }, "zh", name) : undefined);
    const text = (y: Line) => fillLine(y, l, name);
    const meaning = fillLine(x, m, name);
    await ask({
      learn: l, meaning: { text: t("sayTo", { m: meaning }), lang: m }, model: { text: text(x), read: read(x) }, question: t(x.id === "c8_01" ? "callAlone" : "whatSay"),
      choices: [x, ...wrongLines(x.id, l)].map((y) => ({ text: text(y), read: read(y), meaning: fillLine(y, m, name), right: y === x })),
      wants: [text(x), ...(x[l].includes("{ten}") ? [x[l].replace("{ten}", "")] : []), ...(x.accept?.[l] ?? [])], // tên riêng máy hay nghe sai
      silly: (c) => t(this.lost ? "sillyRain" : "sillySay", { chosen: c.meaning }),
      known, store: this.store, canClose: false, bare: x.id === "c8_01", explain: this.explain(x)[0],
    });
  }

  private sayLine(x: Line) {
    return new Promise<void>((resolve) => {
      const letter = x.speaker === "letter", n = this.npcFor(x.speaker);
      this.bubble(x, () => (n ? { x: n.x, y: n.h, z: n.z } : { x: this.me.pos.x, y: 1.85, z: this.me.pos.z }), letter, () => {
        this.hideBubble();
        resolve();
      });
    });
  }

  /** Lần đầu gặp cún: nói trước vì sao lông nó phai, kẻo tưởng là lỗi. */
  private dogNote() {
    this.busy = true;
    this.lock(true);
    return new Promise<void>((resolve) => {
      const b = $("bubble"), row = el("div", "", "row");
      row.append(button(t("next"), () => {
        this.hideBubble();
        this.busy = false;
        resolve();
      }, "big"));
      b.replaceChildren(el("p", t("dogNote")), row);
      b.className = "card note";
      b.style.transform = "";
      b.hidden = false;
      this.bubbleAt = null; // nằm cố định phía dưới, không che cún
    });
  }

  private bubble(x: Line, at: () => Anchor, letter: boolean, next?: () => void) {
    const l = this.store.lang, m = meaningLang(l), name = this.store.data.player.name, b = $("bubble");
    const who = letter ? "letter" : x.speaker === "player" ? "me" : (x.speaker as Key), text = fillLine(x, l, name);
    const row = el("div", "", "row");
    row.append(soundButton(text, l), ...this.explain(x));
    if (next) row.append(button(t("next"), next, "big"));
    b.replaceChildren(el("b", t(who)), el("p", text, "", l), ...(l === "zh" ? [el("small", fillLine({ ...x, zh: x.py }, "zh", name))] : []),
      el("small", fillLine(x, m, name), "", m), row, Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
    b.className = letter ? "card letter" : "card";
    b.style.transform = "";
    b.hidden = false;
    this.bubbleAt = letter ? null : at;
    if (next) {
      void say(text, l);
      row.querySelector<HTMLElement>(".big")!.focus({ preventScroll: true });
    }
  }

  /** Nút giải thích ngữ pháp của một câu thoại; không có khi giao diện không phải tiếng Việt. */
  private explain(x: Line) {
    const b = grammarButton(x, this.store.lang, (s) => s.replace("{ten}", this.store.data.player.name).replace("{cun}", pet.name));
    return b ? [b] : [];
  }

  private hideBubble() { $("bubble").hidden = true; this.bubbleAt = null; }

  private async senderScene() {
    this.busy = true;
    this.lock(true);
    this.setGoal("goalStory", null);
    const [x, z] = map.sender.from, s = this.sender;
    s.pos.set(x, 0, z);
    s.heading = Math.PI / 2; // quay lưng về phía quảng trường
    s.body.g.visible = true;

    // cún nghe tiếng huýt sáo thì vểnh tai, quay đầu về phía góc phố
    const d = this.dog, q = d.pos, to = Math.atan2(x - q.x, z - q.z), me = Math.atan2(this.me.pos.x - q.x, this.me.pos.z - q.z);
    const yaw = Math.cos(to + 0.6 - me) < Math.cos(to - 0.6 - me) ? to + 0.6 : to - 0.6; // nhìn từ phía cô ấy không đứng chắn
    this.view.focus = { x: q.x, y: 0.75, z: q.z, dist: this.view.cam.aspect < 1 ? 3.8 : 3.4, yaw, pitch: 0.14 };
    await wait(1100);
    whistle();
    this.caption("perk");
    d.hear = [x, z];
    d.jump();
    await wait(2200);
    this.view.focus = { x: x + 0.5, y: 1.1, z, dist: 6, yaw: -1.35 };
    this.view.cut(this.view.yaw);
    this.caption("someone");
    await wait(1500);
    this.senderGo = true;
    await this.until(() => !this.senderGo);
    s.body.g.visible = false;
    d.hear = null;
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  private caption(k: Key | null, vars: Record<string, string | number> = {}) {
    $("caption").textContent = k ? t(k, vars) : "";
    $("caption").hidden = !k;
  }

  /** Chạy một cảnh dựng sẵn tới khi hàm trả về true. */
  private animate(f: (dt: number) => boolean) {
    this.script = f;
    return this.until(() => this.script === null);
  }

  private async fade(on: boolean) { $("fade").classList.toggle("on", on); await wait(280); }

  /** Mèo chạy một vòng rưỡi quanh đài phun nước, cô ấy đuổi theo, cún chạy sau cùng, rồi mèo phóng vào công viên. */
  private async chaseScene() {
    this.busy = true;
    this.lock(true);
    await this.fade(true);
    const c = this.cat, R = 4.3, v = 5 / R, end = Math.PI * 3.5;
    let a = Math.PI / 2;
    const at = (o: THREE.Vector3, k: number) => o.set(Math.cos(k) * R, 0, Math.sin(k) * R);
    const tangent = (k: number) => Math.atan2(-Math.sin(k), Math.cos(k));
    c.shown = c.shoe.visible = c.running = this.chasing = true;
    at(this.me.pos, a - 0.75);
    at(this.dog.pos, a - 1.45);
    this.dog.mode = "run";
    const tall = this.view.cam.aspect < 1;
    this.view.focus = { x: 0, y: 0.6, z: 0, dist: tall ? 14 : 11, yaw: tall ? 0 : 0.35 };
    this.view.cut(this.view.yaw);
    this.caption("capCat");
    const run = this.animate((dt) => {
      a = Math.min(end, a + dt * v);
      at(c.pos, a);
      c.body.g.rotation.y = tangent(a);
      at(this.me.pos, a - 0.75);
      this.me.heading = tangent(a - 0.75);
      const d = a - 1.35;
      this.dog.runTo = [Math.cos(d) * R, Math.sin(d) * R];
      return a >= end;
    });
    await this.fade(false);
    await run;
    this.dog.mode = "follow";
    this.chasing = false;
    this.town.openGate(true);
    this.town.shade(true);
    this.caption("capPark");
    const path: [number, number][] = [[0, -9], [0, -15.5], [map.catTree[0] + 1.6, map.catTree[1] + 1.8]];
    const f = (this.view.focus = { x: 0, y: 1.4, z: -9, dist: tall ? 9 : 8, yaw: 0.25 });
    await this.animate((dt) => {
      const [x, z] = path[0], dx = x - c.pos.x, dz = z - c.pos.z, d = Math.hypot(dx, dz), k = Math.min(1, (6.5 * dt) / (d || 1));
      c.pos.x += dx * k;
      c.pos.z += dz * k;
      c.body.g.rotation.y = Math.atan2(dx, dz);
      f.x = c.pos.x * 0.8;
      f.z = c.pos.z;
      if (d < 0.2) path.shift();
      return !path.length;
    });
    await this.hop(this.branch());
    c.running = false;
    await wait(1400);
    this.caption(null);
    this.view.focus = null;
    this.view.yaw = 0;
    this.town.shade(false);
    this.busy = false;
  }

  /** Mèo nhảy theo đường cong tới một điểm. */
  private hop(to: [number, number, number]) {
    const c = this.cat, from = c.pos.clone(), end = new THREE.Vector3(...to);
    let k = 0;
    return this.animate((dt) => {
      k = Math.min(1, k + dt * 1.6);
      c.pos.lerpVectors(from, end, k);
      c.pos.y += Math.sin(k * Math.PI) * 0.9;
      return k >= 1;
    });
  }

  private async catDownScene() {
    this.busy = true;
    this.lock(true);
    const c = this.cat;
    await this.fade(true);
    this.me.pos.set(-2.6, 0, -19.6); // nhường chỗ cho mèo nhảy xuống
    this.me.heading = -0.9;
    this.dog.place(-1.6, -18.9);
    this.view.focus = { x: -5.2, y: 1.3, z: -19.4, dist: this.view.cam.aspect < 1 ? 7.5 : 6, yaw: 0.3 };
    this.view.cut(this.view.yaw);
    await this.fade(false);
    await wait(500);
    await this.hop(this.byFish());
    c.body.g.rotation.y = 1.4;
    c.shoe.visible = false;
    this.carry(true);
    this.caption("capDown");
    await wait(2200);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Hỏi mua một món. Trả đủ hay xin bớt đều mua được; xin bớt thì còn xu mua bánh cho cún. */
  private async buyScene(s: Extract<Step, { type: "buy" }>) {
    let price = s.price;
    await this.talk([s.line, ...s.reply], s.known);
    const b = s.bargain;
    let bread = false;
    if (b) {
      bread = (await pickOne({ title: t("bargainTitle"), items: [{ text: t("bargainAsk") }, { text: t("bargainPay", { n: s.price }) }] })) === 0;
      if (bread) { await this.talk([b.line, ...b.reply]); price = b.price; }
    }
    this.pay(price);
    await this.talk(["c3_09"]);
    this.busy = true;
    if (s.area === "shop_home") {
      this.caption("capStored", { n: price, m: wordText(word(s.stall), meaningLang(this.store.lang)).replace(/^./, (c) => c.toUpperCase()) });
      await wait(2600);
      if (s.stall === "dog_bed") { this.caption("capAllBought"); await wait(1800); }
      this.caption(null);
      this.busy = false;
      return;
    }
    const steps = this.chapter!.steps.slice(0, this.store.data.story.step + 1);
    this.holdBasket(steps.flatMap((x) => (x.type === "buy" ? [x.stall as Food] : [])));
    this.caption("capPaid", { n: price });
    await wait(1300);
    if (b) {
      const d = this.dog.pos;
      this.view.focus = { x: d.x, y: 0.7, z: d.z, dist: 4.2, yaw: Math.atan2(this.view.cam.position.x - d.x, this.view.cam.position.z - d.z) };
      const loaf = bread ? food(this.scene, "bread", [d.x + Math.sin(this.dog.heading) * 0.75, 0, d.z + Math.cos(this.dog.heading) * 0.75]) : null;
      if (bread) { this.pay(b.price); this.dog.jump(); }
      this.caption(bread ? "capBread" : "capNoBread");
      await wait(2600);
      loaf?.removeFromParent();
      loaf?.geometry.dispose();
      this.view.focus = null;
    }
    this.caption(null);
    this.busy = false;
  }

  private pay(n: number) {
    const p = this.store.data.player;
    p.coins = Math.max(0, p.coins - n);
    this.hud();
  }

  /** Thả từng món vào nồi theo lời chú Bo, rồi cún nếm thử. */
  private async cookScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const cafe = this.area as CafeBo, l = this.store.lang, m = meaningLang(l), tall = this.view.cam.aspect < 1;
    const all: Food[] = ["onion", "carrot", "salt"];
    await this.fade(true);
    this.me.pos.set(-0.15, 0, -1.05);
    this.me.heading = Math.atan2(POT[0] + 0.15, POT[2] + 1.05);
    this.dog.place(2.1, -0.7);
    this.view.focus = { x: 0.7, y: 1.15, z: -1.9, dist: tall ? 5.2 : 4.6, yaw: 0.3 };
    this.view.cut(0);
    this.holdBasket(all);
    await this.fade(false);
    const order = shuffle(all);
    for (const [i, id] of (["c3_12", "c3_13", "c3_14"] as const).entries()) {
      const x = line(id), right = all[i];
      const left = order.filter((f) => all.indexOf(f) >= i || i === 2); // món cuối vẫn để đủ ba lựa chọn
      await pickOne({
        title: t("cookTitle"), heard: { text: fillLine(x, l, ""), read: l === "zh" ? x.py : undefined, learn: l },
        items: left.map((f) => ({ text: wordText(word(f), m) })),
        wrong: (k) => (left[k] === right ? null : t("cookWrong", { m: wordText(word(left[k]), m) })),
      });
      this.holdBasket(all.slice(i + 1));
      await this.toss(right);
    }
    cafe.cooked(true);
    chime();
    await wait(700);
    // cún nếm thử một tô đặt dưới sàn
    const d = this.dog.pos, b = food(this.scene, "bowl", [d.x - 0.1, 0, d.z + 0.8]);
    this.view.focus = { x: d.x, y: 0.7, z: d.z + 0.2, dist: tall ? 4.6 : 3.8, yaw: 0.35 };
    this.dog.heading = 0;
    this.caption("capTaste");
    await wait(1900);
    this.dog.jump();
    this.caption("capWag");
    await wait(2300);
    b.removeFromParent();
    b.geometry.dispose();
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Một món bay từ giỏ vào nồi. */
  private async toss(id: Food) {
    const from = new THREE.Vector3(this.me.pos.x - 0.15, 0.9, this.me.pos.z), to = new THREE.Vector3(POT[0], POT[1] + 0.4, POT[2]);
    const o = food(this.scene, id, [from.x, from.y, from.z], 1.1);
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt * 1.5);
      o.position.lerpVectors(from, to, k);
      o.position.y += Math.sin(k * Math.PI) * 0.9;
      o.rotation.x = k * 5;
      return k >= 1;
    });
    o.removeFromParent();
    o.geometry.dispose();
    plop();
  }

  /** Chiếc bàn trong góc: tô súp đã ăn hết và một lá thư. */
  private cornerView() {
    this.view.focus = { x: CORNER[0] + 0.05, y: 0.9, z: CORNER[1] + 0.1, dist: this.view.cam.aspect < 1 ? 2.3 : 1.9, yaw: 0.3, pitch: 0.62 };
  }
  private async cornerScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    this.cornerView();
    this.dog.place(-0.6, 1.6); // đừng che mất chiếc bàn
    this.caption("capCorner");
    await wait(3000);
    this.caption(null); // giữ nguyên khung hình cho tới khi đọc xong lá thư
    this.busy = false;
  }

  /** Mở màn chương 4: chuông đồng hồ báo sắp tám giờ. */
  private async clockScene() {
    this.busy = true;
    this.lock(true);
    const c = this.town.thing("clock")!, tall = this.view.cam.aspect < 1;
    this.view.focus = { x: c.x, y: 2.1, z: c.z, dist: tall ? 6 : 5, yaw: -0.2 };
    bell();
    this.caption("capClock");
    await wait(1200);
    bell();
    await wait(1900);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Đọc biển tên phòng bằng tiếng đang học để tìm đúng lớp. */
  private async signScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const l = this.store.lang;
    const rooms = shuffle([
      { pt: "Sala de aula", zh: "教室", py: "jiàoshì", right: true },
      { pt: "Biblioteca", zh: "图书馆", py: "túshūguǎn", name: "libraryVi" as Key },
      { pt: "Cantina", zh: "食堂", py: "shítáng", name: "canteenVi" as Key },
    ] as { pt: string; zh: string; py: string; right?: boolean; name?: Key }[]);
    await pickOne({
      title: t("signsTitle"), items: rooms.map((r) => ({ text: r[l], read: l === "zh" ? r.py : undefined, learn: l })),
      wrong: (i) => { void say(rooms[i][l], l); return rooms[i].right ? null : t("signWrong", { m: t(rooms[i].name!) }); },
    });
    await this.enter("school");
  }

  /** Ngồi vào chỗ cạnh Linh, quên bút chì nên phải hỏi mượn. */
  private async lessonScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const tall = this.view.cam.aspect < 1, room = this.area as Classroom;
    await this.fade(true);
    this.me.pos.set(SEAT[0], 0, SEAT[1]);
    this.me.heading = Math.PI;
    this.me.seated = true;
    this.view.focus = { x: 3.7, y: 1.05, z: 0.2, dist: tall ? 4.6 : 3.8, yaw: 2.75, pitch: 0.22 };
    this.view.cut(0);
    await this.fade(false);
    this.caption("capForgot");
    await wait(2800);
    this.caption(null);
    await this.talk(["c4_06"], false, true);
    this.busy = true;
    room.lend(true);
    chime();
    this.view.focus = { x: SEAT[0] - 0.1, y: 0.8, z: SEAT[1] - 0.8, dist: tall ? 3 : 2.5, yaw: 2.9, pitch: 0.6 };
    this.caption("capBox");
    await wait(3000);
    this.caption(null);
    await this.fade(true);
    this.me.seated = false;
    this.me.pos.set(3.65, 0, 1.75);
    this.me.heading = Math.PI;
    this.view.focus = null;
    this.view.cut(0);
    await this.fade(false);
    this.busy = false;
  }

  /** Nhìn qua cửa sổ xuống sân: người gửi thư, chỉ thấy lưng, đang cho cún uống nước. */
  private async windowScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const [x, z] = map.school.dog, s = this.sender, room = this.area;
    await this.fade(true);
    room.root.visible = this.me.body.g.visible = false;
    this.town.root.visible = this.dog.shown = s.body.g.visible = true;
    this.town.schoolGate.visible = false;
    this.town.shade(true);
    this.dog.pos.set(x, 0, z);
    this.dog.heading = -Math.PI / 2;
    const seat = this.me.pos.clone();
    this.me.pos.set(x + 0.1, 0, z + 1.15); // cún luôn nhìn về phía cô ấy, nên tạm đứng vào chỗ người gửi thư
    s.pos.set(x + 0.1, 0, z + 1.15);
    s.heading = 2.3; // quay lưng về phía trường
    const water = food(this.scene, "water", [x - 0.25, this.town.floor(x, z), z + 0.62]);
    this.view.focus = { x: x + 0.3, y: 0.7, z: z + 0.6, dist: 5.4, yaw: -Math.PI / 2, pitch: 0.66 };
    this.view.cut(0);
    $("pane").hidden = false;
    await this.fade(false);
    this.caption("capYard");
    await wait(2600);
    this.dog.jump();
    await wait(900);
    // đi tiếp về phía công viên, giơ tay vẫy mà không ngoảnh lại
    this.caption("capWave");
    s.body.a2.rotation.z = 2.5;
    let k = 0;
    await this.animate((dt) => {
      k += dt;
      s.heading += (Math.PI / 2 - s.heading) * Math.min(1, dt * 6);
      s.pos.x += dt * 1.1;
      s.body.a2.rotation.z = 2.5 + Math.sin(k * 9) * 0.35;
      s.animate(dt, k, true);
      return k > 3;
    });
    await this.fade(true);
    s.body.a2.rotation.z = 0;
    s.body.g.visible = this.town.root.visible = this.dog.shown = false;
    this.town.schoolGate.visible = true;
    water.removeFromParent();
    water.geometry.dispose();
    $("pane").hidden = true;
    this.me.pos.copy(seat);
    room.root.visible = this.me.body.g.visible = true;
    this.town.shade(false);
    this.view.focus = null;
    this.view.cut(0);
    this.caption(null);
    await this.fade(false);
    this.busy = false;
  }

  /** Tan học: cún vẫn ngồi chỗ cũ, thấy cô ấy thì chạy tới, trượt chân lăn một vòng. */
  private async reuniteScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const d = this.dog, [x, z] = map.school.dog, tall = this.view.cam.aspect < 1;
    await this.fade(true);
    this.me.pos.set(-16.5, 0, -25);
    this.me.heading = Math.PI / 2;
    d.pos.set(x, 0, z);
    this.view.focus = { x, y: 0.75, z, dist: tall ? 4 : 3.4, yaw: -0.75, pitch: 0.2 };
    this.view.cut(0);
    await this.fade(false);
    this.caption("capStill");
    await wait(2800);
    whistle();
    this.view.focus = { x: -14.2, y: 0.8, z: -24.8, dist: tall ? 6.2 : 5.8, yaw: 1.4, pitch: 0.24 };
    await wait(900);
    this.caption("capRoll");
    d.leaf.visible = false;
    d.mode = "run";
    d.runTo = [-15.6, -24.9];
    let k = 0;
    await this.animate((dt) => {
      k += dt;
      d.tumble = Math.max(0, Math.min(1, (k - 0.2) / 0.85));
      return k > 1.1;
    });
    d.tumble = 0;
    d.mode = "follow";
    d.jump();
    await wait(1700);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /* ---------- chương 5 ---------- */

  /** Linh hết trốn, chạy trước tới tiệm son. */
  private async aheadScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const n = this.town.npcs.find((x) => x.id === "linh")!, tall = this.view.cam.aspect < 1;
    const f = (this.view.focus = { x: n.x, y: 1.2, z: n.z, dist: tall ? 7 : 6, yaw: 0.5 });
    await wait(500);
    n.goTo = [map.fest.ahead[0], map.fest.ahead[1]];
    this.caption("capAhead");
    await this.animate(() => {
      f.x = n.x;
      f.z = n.z;
      return !n.goTo;
    });
    n.shown = false;
    await wait(900);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Camera ngắm cận mặt Linh trong tiệm son. */
  private faceLinh() {
    const n = (this.area as SonShop).linh, tall = this.view.cam.aspect < 1;
    this.me.pos.set(LINH[0] + 1.15, 0, LINH[1] - 0.15);
    this.me.heading = -Math.PI / 2 + 0.35;
    this.dog.place(LINH[0] - 1.2, LINH[1] + 0.2);
    n.face = 0.2;
    this.view.focus = { x: LINH[0], y: 1.08, z: LINH[1], dist: tall ? 2.6 : 2.3, yaw: 0.2, pitch: 0.06 };
    return n;
  }
  /** Ghi lại son hay bông tai Linh đã chọn. */
  private keep(kind: "lip_" | "ear_", id: string) {
    const p = this.store.data.player;
    p.outfit = [...p.outfit.filter((x) => !x.startsWith(kind)), kind + id];
  }

  private async lipScene() {
    this.busy = true;
    this.lock(true);
    const n = this.faceLinh(), rest = this.store.data.player.outfit.filter((x) => !x.startsWith("lip_"));
    const id = await chooseOne(this.store.lang, t("pickLip"), t("tryOn"), LIPS, (x) => this.dressLinh(n, [...rest, `lip_${x}`], false));
    this.keep("lip_", id);
    chime();
    await this.talk(["c5_05"], false, true);
    n.face = null;
    this.view.focus = null;
  }

  private async earScene() {
    this.busy = true;
    this.lock(true);
    const n = this.faceLinh(), rest = this.store.data.player.outfit.filter((x) => !x.startsWith("ear_"));
    const id = await chooseOne(this.store.lang, t("pickEar"), t("tryEar"), EARS, (x) => this.dressLinh(n, [...rest, `ear_${x}`], false));
    this.keep("ear_", id);
    chime();
    await this.talk([id === "small" ? "c5_03" : "c5_10"], false, true);
    n.face = null;
    this.view.focus = null;
  }

  /** Hỏi giá, trả tiền, rồi thắt chiếc nơ cho cún. */
  private async bowScene() {
    await this.talk(["c3_04", "c3_05"], true);
    this.pay(10);
    await this.talk(["c3_09"]);
    this.busy = true;
    const d = this.dog, p = this.me.pos, tall = this.view.cam.aspect < 1;
    await this.fade(true);
    p.set(1.2, 0, 1.4);
    this.me.heading = -Math.PI / 2;
    d.place(0, 1.3);
    d.heading = 0;
    d.body.bow.visible = true;
    this.view.focus = { x: 0, y: 0.65, z: 1.3, dist: tall ? 3.6 : 3, yaw: 0.35, pitch: 0.14 };
    this.view.cut(0.35);
    await this.fade(false);
    this.dog.jump();
    this.caption("capBow", { n: 10 });
    await wait(2600);
    this.caption("capDusk");
    await wait(2000);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Đêm hội: Linh cứng người, cún chạy lên sân khấu ngồi ngáp, Linh bật cười rồi hát. */
  private async showScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const F = map.fest, [x, z] = F.stage, top = F.deck, town = this.town, d = this.dog, tall = this.view.cam.aspect < 1;
    const linh = town.npcs.find((n) => n.id === "linh")!, look = this.store.data.player.outfit;
    const wide = { x, y: 2, z: z + 0.9, dist: tall ? 8.6 : 7.4, yaw: 0, pitch: 0.13 };
    await this.fade(true);
    town.crowd(true);
    this.me.pos.set(x - 1, 0, z + 4.7);
    this.me.heading = Math.PI;
    d.place(x + 0.6, z + 4.6);
    d.heading = Math.PI;
    linh.shown = true;
    linh.place(x, z + 0.3, 0, top);
    linh.h = 1.95 + top;
    linh.act = "shy";
    this.dressLinh(linh, look, false);
    this.view.focus = wide;
    this.view.cut(0);
    await this.fade(false);
    this.caption("capStage");
    await wait(2800);
    this.view.focus = { ...wide, y: top + 0.95, z: z + 0.3, dist: tall ? 3.6 : 3.2, pitch: 0.05 };
    this.caption("capFreeze");
    await wait(2800);

    // cún chạy lên sân khấu
    this.view.focus = { ...wide, y: 1.6, dist: tall ? 7 : 6.2 };
    this.caption("capDash");
    await wait(500);
    const spot: [number, number] = [x + 1.05, z + 1];
    d.mode = "run";
    d.runTo = spot;
    await this.animate(() => {
      d.pos.y = top * Math.max(0, Math.min(1, (z + 3.4 - d.pos.z) / 1.1));
      return Math.hypot(d.pos.x - spot[0], d.pos.z - spot[1]) < 0.12;
    });
    d.pos.y = top;
    d.stay(...spot);
    await wait(500);
    this.caption(null);
    await this.talk(["c5_06"], false, true);
    this.busy = true;

    // ngồi phịch xuống rồi ngáp
    this.view.focus = { x: spot[0] - 0.2, y: top + 0.75, z: spot[1], dist: tall ? 4 : 3.4, yaw: -0.1, pitch: 0.08 };
    this.caption("capYawn");
    await wait(1300);
    let k = 0;
    await this.animate((dt) => {
      k += dt / 2.2;
      d.yawn = Math.max(0, Math.sin(Math.min(1, k) * Math.PI)) ** 0.6;
      return k >= 1;
    });
    d.yawn = 0;
    this.view.focus = { x: x + 0.35, y: top + 0.9, z: z + 0.5, dist: tall ? 4.4 : 3.8, yaw: -0.05, pitch: 0.06 };
    linh.act = "laugh";
    this.caption("capLaugh");
    await wait(2200);
    this.caption(null);
    await this.talk(["c5_07"], false, true);
    this.busy = true;

    // đèn bật sáng, cả công viên lên màu
    this.dressLinh(linh, look, false, true);
    linh.act = "sing";
    chime();
    town.glow(true);
    town.mood(1, 1);
    this.view.focus = { ...wide, y: 2.3, dist: tall ? 10 : 8.6 };
    this.caption("capLights");
    song();
    const stop = this.notes(linh);
    await wait(4200);

    // khán đài tối đi, chỉ còn quầng sáng dưới chân người gửi thư đang lắc lư theo nhạc, chỉ thấy lưng
    const s = this.sender, to: [number, number] = [x + 1.45, z + 6];
    s.pos.set(to[0], 0.2, to[1]);
    s.heading = Math.PI;
    s.body.g.visible = true;
    // vật liệu riêng cho người được chiếu sáng: bù lại phần ánh sáng chung đã giảm
    const lamp = fadeMat(1), stage = fadeMat(1);
    const lit = (g: THREE.Object3D, m: typeof lamp) => g.traverse((o) => { if (o instanceof THREE.Mesh && o.material === MAT) o.material = m; });
    lit(s.body.g, lamp);
    lit(linh.body.g, stage);
    this.view.focus = { x: x + 1.1, y: 1.2, z: z + 5, dist: tall ? 6 : 6.2, yaw: 0.06, pitch: 0.24 };
    this.caption("capScarf");
    k = 0;
    await this.animate((dt) => {
      k += dt;
      const go = this.still ? 1 : Math.min(1, k / 1.6), e = go * go * (3 - 2 * go), beat = this.still ? 0 : Math.sin(k * 2.6);
      town.spot(to[0], to[1], e);
      const up = 1 / (1 - DARK * e);
      lamp.color.setRGB(up * (1 + 0.95 * e), up * (1 + 0.65 * e), up * (1 + 0.2 * e));
      stage.color.setScalar(up);
      d.lit(up);
      s.animate(dt, k, false);
      s.body.b.rotation.z = beat * 0.17;
      s.body.b.position.x = beat * 0.08;
      s.body.hd.rotation.z = beat * 0.12;
      s.body.a1.rotation.z = -0.12 + beat * 0.12;
      s.body.a2.rotation.z = 0.12 + beat * 0.12;
      return k > 6;
    });
    await this.fade(true);
    stop();
    town.spotOff();
    s.wear(LOOKS.sender);
    lamp.dispose();
    stage.dispose();
    d.lit(1);
    s.body.g.visible = false;
    town.crowd(false);
    linh.act = "";
    linh.place(F.foot[0], F.foot[1], 0.9);
    linh.h = 1.95;
    this.dressLinh(linh, look, false);
    this.me.pos.set(x - 2.4, 0.2, z + 4.4); // đứng né khỏi khung hình lá thư
    this.me.heading = 2.6;
    d.place(x - 3.3, z + 4.9);
    town.letter(true);
    this.noteView(false);
    this.view.cut(0);
    await this.fade(false);
    this.caption("capGone");
    await wait(3200);
    this.caption(null); // giữ khung hình ở lá thư cho tới khi đọc xong
    this.busy = false;
  }

  /** Nhìn gần lá thư ở mép sân khấu; lúc đọc thì đẩy nó lên trên khung thư. */
  private noteView(reading: boolean) {
    const [x, z] = map.fest.stage;
    this.view.focus = { x: x + 0.1, y: reading ? 0.68 : 1.3, z: z + 1.85, dist: 2.7, yaw: 0.1, pitch: 0.12 };
  }

  /** Nốt nhạc bay lên quanh người hát. Trả về hàm dọn dẹp. */
  private notes(n: Npc) {
    const root = grp(this.scene), all = [...Array(7).keys()].map((i) => put(root, "", [
      [ball(0.075, 12, 10), ["#ffd257", "#f2607d", "#8fdcec"][i % 3], [0, 0, 0], [0, 0, 0.4], [1.2, 0.85, 0.7]],
      [box(0.022, 0.3, 0.022), "#fff6e8", [0.08, 0.15, 0]], [box(0.12, 0.05, 0.022), "#fff6e8", [0.13, 0.28, 0], [0, 0, -0.4]],
    ], [0, 0, 0], 0, fadeMat(1, { emissive: "#554433" })));
    const t0 = performance.now();
    let on = true;
    const tick = () => {
      if (!on) return;
      const t = (performance.now() - t0) / 1000;
      all.forEach((m, i) => {
        const k = (t * 0.32 + i / all.length) % 1, a = i * 2.4 + t * 0.4;
        m.position.set(n.x + Math.cos(a) * (0.6 + k), n.body.g.position.y + 1 + k * 1.9, n.z + 0.3 + Math.sin(a) * 0.4);
        m.rotation.z = Math.sin(t * 2 + i) * 0.3;
        m.scale.setScalar(Math.sin(k * Math.PI));
      });
      requestAnimationFrame(tick);
    };
    tick();
    return () => {
      on = false;
      root.removeFromParent();
      all.forEach((m) => { m.geometry.dispose(); (m.material as THREE.Material).dispose(); });
    };
  }

  /** Camera quay ra trước mặt cô ấy để ngắm áo. */
  private faceCamera() {
    const p = this.me.pos.set(0, 0, 0.6); // giữa tấm thảm, không bị quầy che
    this.dog.place(1.05, 0.5);
    this.me.heading = 0;
    this.view.focus = { x: p.x, y: 0.85, z: p.z, dist: 3.4, yaw: 0.15 };
  }

  private async bigShirtScene() {
    this.busy = true;
    this.lock(true);
    this.carry(false);
    this.me.wear({ ...girlLook(shirtOnly(this.store.data.player.outfit)), fit: BIG });
    this.faceCamera();
    this.caption("capBig");
    await wait(2200);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  private async shirtScene() {
    this.busy = true;
    this.lock(true);
    this.faceCamera();
    const s = this.store.data.player, others = noDress(s.outfit).filter((x) => !x.startsWith("shirt_") && x !== `wear_${worn(s.outfit, "bottom")}`); // lá thư khen chân váy nên không mặc quần
    const pick = await chooseShirt(this.store.lang, (color, size) => this.me.wear(girlLook([`shirt_${color}_${size}`, ...others])));
    s.outfit = [`shirt_${pick.color}_${pick.size}`, ...others];
    this.me.wear(girlLook(s.outfit));
    this.dog.jump();
    await wait(700);
    await this.pocketScene();
    this.busy = false;
  }

  /** Phong thư thò ra khỏi túi áo và sáng nhẹ, rồi bay lên trước mặt và mở ra. */
  private async pocketScene() {
    const look = girlLook(this.store.data.player.outfit), p = pocketLetter(this.me.body.b, look.top, look.fit ?? 1), f = this.view.focus!;
    const ease = (k: number) => { const x = Math.max(0, Math.min(1, k)); return x * x * (3 - 2 * x); }, from = p.note.position.clone();
    this.view.focus = { ...f, y: 0.74, dist: 1.6 };
    this.caption("capLetter");
    chime();
    let at = 0;
    await this.animate((dt) => {
      at += dt;
      const up = ease((at - 2.6) / 0.9), open = ease((at - 3.4) / 0.5), out = ease((at - 3.8) / 0.6), move = this.still ? 0 : 1;
      const peek = ease(at / 0.6) * 0.022; // lúc đầu nhô dần lên khỏi miệng túi
      p.note.position.set(from.x - 0.07 * up, from.y + peek + 0.07 * up, from.z + 0.3 * up);
      p.note.rotation.set(0.2 * up, -0.3 * up, Math.sin(at * 5) * 0.05 * (1 - up) * move);
      p.note.scale.setScalar(1 + up * 0.9);
      p.flap.rotation.x = -Math.PI * 0.95 * open;
      p.paper.position.y = 0.055 * out;
      p.halo.opacity = 0.62 + Math.sin(at * 3.6) * 0.22 * move;
      return at > 5;
    });
    p.g.removeFromParent();
    p.g.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
    p.halo.map?.dispose();
    p.halo.dispose();
    this.caption(null);
    this.view.focus = null;
  }

  /* ---------- chương 6 ---------- */

  /** Nhìn phòng từ trên cao để kéo một món tới chỗ mới. Trả về false nếu người chơi cất nó vào tủ đồ. */
  private async drag(id: Item, canStore: boolean) {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const r = this.area as Bedroom, tall = this.view.cam.aspect < 1, name = wordText(word(id), meaningLang(this.store.lang)), data = this.store.data;
    await this.fade(true);
    this.me.pos.set(0, 0, 2.3); // đứng ở lối ra cửa, chỗ không đặt đồ được
    this.me.heading = Math.PI;
    this.dog.place(-0.2, 3.1);
    // màn dọc thì lùi xa cho thấy đủ bề ngang căn phòng
    this.view.focus = { x: 0, y: 0, z: tall ? -1.4 : 1, dist: tall ? 14.8 : 10.6, yaw: 0, pitch: tall ? 1.2 : 1.05 };
    this.view.cut(0);
    let p: Placed = r.at(id) ?? r.hint(id);
    if (!r.fits(p)) p = this.freeSpot(r, p);
    const card = placeCard({
      title: t("placeTitle", { m: name }), how: t("placeHow") + (matchMedia("(hover: hover)").matches ? ` ${t("placeKeys")}` : ""), canTurn: id !== "blanket", canStore,
      move: (dx, dz) => show({ ...p, x: p.x + dx * 0.5, z: p.z + dz * 0.5 }),
      turn: () => show({ ...p, ry: (p.ry + Math.PI / 2) % (Math.PI * 2) }),
    });
    const show = (to: Placed) => {
      p = r.snap(to);
      card.state(r.preview(p), t(id === "blanket" ? "placeBed" : "placeNo"));
    };
    show(p);
    this.view.aim = (x, z) => show({ ...p, x, z });
    await this.fade(false);
    const end = await card.done;
    this.view.aim = null;
    r.dropped();
    data.room = data.room.filter((x) => x.item !== id);
    if (end === "ok") data.room.push(p);
    this.store.save();
    this.syncRoom();
    plop();
    this.view.focus = null;
    return end === "ok";
  }
  /** Chỗ gợi ý đang vướng món khác thì tìm ô trống gần đó. */
  private freeSpot(r: Bedroom, p: Placed) {
    for (let d = 0.5; d < 8; d += 0.5) for (let a = 0; a < 16; a++) {
      const q = r.snap({ ...p, x: p.x + Math.cos((a * Math.PI) / 8) * d, z: p.z + Math.sin((a * Math.PI) / 8) * d });
      if (r.fits(q)) return q;
    }
    return p;
  }

  /** Đặt một món theo truyện, rồi nói nó đang nằm ở đâu. */
  private async placeScene(id: Item) {
    this.setGoal("goalStory", null);
    await this.drag(id, false);
    const r = this.area as Bedroom, p = r.at(id)!, tall = this.view.cam.aspect < 1;
    const say = id === "lamp" ? { bed: "c6_02", desk: "c6_12", closet: "c6_13", middle: "c6_14" }[r.where(id)]
      : id === "rug" ? { desk: "c6_03", bed: "c6_15", closet: "c6_16", middle: "c6_16" }[r.where(id)] : id === "blanket" ? "c6_17" : "c6_18";
    this.view.focus = { x: p.x * 0.85, y: 0.8, z: p.z * 0.85, dist: tall ? 6.4 : 5.6, yaw: p.x > 0 ? -0.75 : 0.75, pitch: 0.42 };
    this.me.heading = Math.atan2(p.x - this.me.pos.x, p.z - this.me.pos.z);
    await this.talk([say], false, true);
    this.busy = true;
    if (id === "dog_bed") {
      const d = this.dog;
      this.caption("capNest");
      d.mode = "run";
      d.runTo = [p.x, p.z];
      await this.animate(() => Math.hypot(d.pos.x - p.x, d.pos.z - p.z) < 0.1);
      d.pos.y = 0.12;
      d.stay(p.x, p.z);
      d.jump();
      await wait(2800);
      this.caption(null);
      d.pos.y = 0;
      d.mode = "follow";
    }
    this.view.focus = null;
    this.busy = false;
  }

  /** Bật đèn: căn phòng lên màu lần đầu. */
  private async lightScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const r = this.area as Bedroom, p = r.at("lamp")!, tall = this.view.cam.aspect < 1;
    this.view.focus = { x: p.x * 0.8, y: 1, z: p.z * 0.8, dist: tall ? 6.4 : 5.4, yaw: p.x > 0 ? 0.3 : -0.3, pitch: 0.26 };
    await press(t("lightTitle"), t("lightYes"));
    plop();
    await wait(250);
    chime();
    this.view.focus = { x: 0, y: 0.7, z: -0.2, dist: tall ? 11 : 8.4, yaw: 0.12, pitch: 0.42 };
    this.caption("capLit");
    this.dog.jump();
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt / 1.6);
      const e = k * k * (3 - 2 * k);
      r.light(e);
      this.town.indoor(e);
      return k >= 1;
    });
    await wait(2200);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Cún chui sau tủ lấy bánh rồi kẹt mông; đẩy tủ ba lần thì nó thoát và tấm ảnh rơi ra. */
  private async stuckScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const r = this.area as Bedroom, d = this.dog, tall = this.view.cam.aspect < 1, left = CLOSET.x - CLOSET.w, hole: [number, number] = [left - 0.1, -3.35];
    await this.fade(true);
    this.me.pos.set(left - 0.42, 0, CLOSET.z + 0.72);
    this.me.heading = Math.PI / 2 + 0.5;
    d.place(hole[0] - 1.6, hole[1] + 0.35);
    d.heading = Math.PI / 2;
    this.view.focus = { x: hole[0] - 0.1, y: 0.75, z: hole[1] + 0.4, dist: tall ? 4.8 : 4.2, yaw: -1.05, pitch: 0.34 };
    this.view.cut(0);
    d.mode = "run";
    d.runTo = [d.pos.x, d.pos.z];
    await this.fade(false);
    this.caption("capBite");
    d.runTo = hole;
    await this.animate(() => Math.hypot(d.pos.x - hole[0], d.pos.z - hole[1]) < 0.08);
    d.stuck = true;
    await wait(2600);
    this.caption(null);
    await this.talk(["c6_04"], false, true);
    this.busy = true;
    for (let n = 1; n <= 3; n++) {
      await press(t("pushTitle"), t("pushYes", { n }));
      plop();
      let k = 0;
      const x0 = this.me.pos.x;
      await this.animate((dt) => {
        k = Math.min(1, k + dt / 0.45);
        r.push((n - 1 + k) / 3);
        this.me.pos.x = x0 + 0.3 * k;
        return k >= 1;
      });
    }
    // cún lùi ra, miệng vẫn ngậm bánh
    d.stuck = false;
    d.mode = "follow";
    const bite = put(d.body.hd, "", [[ball(0.1, 16, 10), "#e0a860", [0, 0, 0], [Math.PI / 2, 0, 0], [1, 0.35, 1]], ...[0, 1, 2].map((i): Part => [ball(0.018, 8, 6), "#7a4a3a", [Math.cos(i * 2.1) * 0.05, Math.sin(i * 2.1) * 0.05, 0.035]])], [0, -0.14, 0.42]);
    d.place(hole[0] - 1.35, hole[1] + 0.8);
    d.heading = 0.3;
    d.jump();
    r.showPhoto("floor");
    chime();
    this.caption("capFree");
    this.view.focus = { x: PHOTO[0] - 0.2, y: 0.4, z: PHOTO[1], dist: tall ? 4.6 : 3.8, yaw: -0.1, pitch: 0.6 };
    await wait(2800);
    this.caption(null);
    await this.talk(["c6_05"], false, true);
    bite.removeFromParent();
    bite.geometry.dispose();
    this.view.focus = null;
    this.busy = false;
  }

  /** Mặt trước tấm ảnh, rồi mặt sau có nét chữ của người gửi thư. */
  private async photoScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const l = this.store.lang, m = meaningLang(l), name = this.store.data.player.name, b = $("bubble");
    const side = (title: string, id: string, next: string, cls: string, before: HTMLElement[], after: HTMLElement[]) => new Promise<void>((resolve) => {
      const x = line(id), text = fillLine(x, l, name), row = el("div", "", "row");
      row.append(soundButton(text, l), ...this.explain(x), button(next, resolve, "big"));
      b.replaceChildren(el("b", title), ...before, el("p", text, "", l), ...(l === "zh" ? [el("small", fillLine({ ...x, zh: x.py }, "zh", name))] : []), el("small", fillLine(x, m, name), "", m), ...after, row,
        Object.assign(el("p", "", "vmsg"), { ariaLive: "polite" }));
      b.className = `card letter ${cls}`;
      b.style.transform = "";
      b.hidden = false;
      this.bubbleAt = null;
      void say(text, l);
      row.querySelector<HTMLElement>(".big")!.focus({ preventScroll: true });
    });
    await side(t("photoFront"), "c6_06", t("photoFlip"), "front", [photoPicture(t("photoFade")), el("small", t("photoFade"))], []);
    await side(t("photoBack"), "c6_07", t("next"), "back", [], [el("p", t("photoHand"), "same")]);
    this.hideBubble();
    this.busy = false;
  }

  /** Sau chương 6: dời một món trong phòng, hoặc lấy món đang cất trong tủ đồ ra. */
  private async redecorate(n: Spot) {
    this.busy = true;
    this.lock(true);
    let id = n.item as Item;
    if (n.item === "closet") {
      const all = this.stored(), m = meaningLang(this.store.lang), i = await pickOne({ title: t("closetPick"), items: [...all.map((x) => ({ text: wordText(word(x), m) })), { text: t("cancel") }] });
      id = all[i];
    }
    if (id) await this.drag(id, true);
    this.near = null;
    this.busy = false;
    this.lock(false);
  }

  /* ---------- chương 7 ---------- */

  /** Sấm nổ, cún hoảng sợ chạy vụt ra cửa, trên sàn chỉ còn chiếc nơ. */
  private async stormScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const d = this.dog, tall = this.view.cam.aspect < 1;
    await this.fade(true);
    this.me.pos.set(0.75, 0, 2.1);
    this.me.heading = -0.5;
    d.place(-0.5, 2.3);
    d.heading = 0.35;
    d.mode = "run";
    d.runTo = [-0.5, 2.3];
    this.view.focus = { x: 0, y: 0.8, z: 2.1, dist: tall ? 5.4 : 4.6, yaw: 0.1, pitch: 0.2 };
    this.view.cut(0);
    d.stay(-0.5, 2.3);
    await this.fade(false);
    this.caption("capCalm");
    await wait(2800);
    thunder();
    this.caption("capThunder");
    d.hear = [-0.35, -3.8]; // giật mình ngoái lại phía cửa sổ
    d.jump();
    let k = 0;
    await this.animate((dt) => {
      k += dt;
      // một chớp dịu rồi tắt dần, không nháy liên tục
      if (!this.still) this.town.flash(Math.max(0, 1 - Math.abs(k - 0.25) / (k < 0.25 ? 0.25 : 1.1)));
      return k > 1.7;
    });
    this.town.indoor(1);
    d.hear = null;
    d.mode = "run";
    d.runTo = [0.1, 6.4];
    await this.animate(() => d.pos.z > 5.6);
    this.lost = true;
    d.shown = false;
    d.mode = "follow";
    this.floorBow(true);
    this.caption("capRunaway");
    this.view.focus = { x: -0.2, y: 0.35, z: 2.3, dist: tall ? 3.4 : 2.9, yaw: 0.05, pitch: 0.4 };
    this.me.heading = -Math.PI / 2;
    await wait(3000);
    this.caption(null);
    this.busy = false;
  }

  /** Gió thổi tắt hết đèn; game nói luôn phải làm gì. */
  private async darkScene() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    this.rainWords();
    const tall = this.view.cam.aspect < 1;
    this.caption("capJoin", { m: t("hoa") });
    this.lampFor("hoa");
    await wait(1900);
    this.view.focus = { x: 0, y: 0.6, z: -2.5, dist: tall ? 17 : 14, yaw: -0.06, pitch: 0.5 };
    this.town.mood(0.3, 0.3);
    this.town.dim(0.3);
    this.caption("capDark");
    await wait(3200);
    const [x, z] = LAMPS[0];
    this.view.focus = { x, y: 1.3, z, dist: tall ? 6 : 5.4, yaw: Math.PI - 0.35, pitch: 0.2 };
    this.view.cut(this.view.yaw); // cắt cảnh, không lướt xuyên qua nhà
    this.caption("capDark2");
    await wait(3400);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }
  /** Đưa đèn cho một người ngay trong cảnh, trước khi bước này kịp lưu. */
  private lampFor(id: "hoa" | "bo" | "linh") {
    const n = this.town.npcs.find((x) => x.id === id)!;
    if (this.handLamps.get(n)?.parent !== n.body.b) this.handLamps.set(n, handLamp(n.body.b));
  }

  /** Nhớ lại một từ đã học thì thắp được một ngọn đèn. Khó dần: 3 đáp án, 4 đáp án, rồi chỉ nghe tiếng và chọn nghĩa. */
  private async lampScene(n: number) {
    this.busy = true;
    this.hideBubble();
    this.lock(true);
    const [x, z] = LAMPS[n], l = this.store.lang, m = meaningLang(l), w = word(this.rainWords()[n]), L = this.store.now;
    this.me.heading = Math.atan2(x - this.me.pos.x, z - this.me.pos.z);
    const read = (id: string) => (l === "zh" ? wordRead(word(id), l) : undefined);
    const hear = n >= 8;
    const wrong = await ask({
      learn: l, meaning: { text: wordText(w, m), lang: m }, model: { text: wordText(w, l), read: wordRead(w, l) }, question: t(hear ? "hearLamp" : "whatLamp"), bare: true, help: 2, hear,
      choices: [w, ...nearWords(w.id, l, n < 4 ? 2 : 3)].map((y) => ({ text: wordText(y, l), read: read(y.id), meaning: wordText(y, m), right: y === w })),
      wants: [wordText(w, l)], silly: (c) => t(hear ? "sillyHear" : "sillyLamp", { right: wordText(w, m), chosen: c.meaning }),
      known: w.id in L.words, store: this.store, canClose: false,
      onRight: () => this.town.rain.set(n + 1),
    });
    review(L, w.id, true, new Date(), wrong ?? 0);
    this.addCoins(COINS.name);
    this.busy = false;
  }

  /** Nhìn từ trên cao thấy cả phố nối nhau bằng đèn, rồi tới chiếc ô đỏ ở ghế đá. */
  private async chainScene() {
    this.busy = this.staged = true;
    this.lock(true);
    this.hideBubble();
    const [bx, bz, ry] = map.rain.bench, town = this.town, tall = this.view.cam.aspect < 1;
    await this.fade(true);
    town.aerial(true);
    town.rain.set(RAIN);
    town.rain.rerun();
    this.view.focus = { x: 0, y: 0, z: tall ? -8 : -7.6, dist: tall ? 55 : 38, yaw: tall ? 0 : Math.PI / 2, pitch: 1.12 };
    this.view.cut(0);
    await this.fade(false);
    this.caption("capChain");
    await wait(5600);
    await this.fade(true);
    town.aerial(false);
    town.rain.show(true, true, true);
    // đứng thành vòng quanh ghế, chừa khoảng giữa cho chiếc ô
    const front = (side: number, away: number): [number, number] => [bx + Math.cos(ry) * side + Math.sin(ry) * away, bz - Math.sin(ry) * side + Math.cos(ry) * away];
    const [mx, mz] = front(-1.7, 1.5);
    this.me.pos.set(mx, 0.2, mz);
    this.me.heading = Math.atan2(bx - mx, bz - mz);
    ([[2.1, 0.9], [2.7, -0.1], [-2.4, 0.4]] as const).forEach(([s, a], i) => this.helpers[i]?.place(...front(s, a), Math.atan2(bx - front(s, a)[0], bz - front(s, a)[1]) + 0.6));
    this.benchView(false);
    this.view.cut(ry);
    this.caption("capBrolly");
    await this.fade(false);
    await wait(4200);
    this.caption(null);
    this.staged = false;
    this.busy = false;
  }
  /** Nhìn gần ghế đá; lúc đọc thì đẩy nó lên trên khung thư. */
  private benchView(reading: boolean) {
    const [x, z, yaw] = map.rain.bench, tall = this.view.cam.aspect < 1;
    this.view.focus = { x, y: reading ? 0.45 : 1.05, z, dist: tall ? 5.4 : 4.4, yaw: yaw + 0.1, pitch: 0.14 };
  }

  /* ---------- chương 8 ---------- */

  /** Bắt đầu một cảnh: khóa đi lại, cất bong bóng thoại. */
  private begin() {
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    return this.view.cam.aspect < 1;
  }
  private get writer() { return this.town.npcs.find((n) => n.id === "sender")!; }

  /** Mưa tạnh, trời hửng sáng, vết chân còn in trên cỏ ướt. */
  private async dawnScene() {
    this.begin();
    const [x, z] = map.last.start;
    await this.fade(true);
    this.me.pos.set(x, 0.2, z);
    this.me.heading = -Math.PI / 2;
    this.town.shade(true);
    this.view.focus = { x: 1.5, y: 1.2, z: -20.4, dist: 7.2, yaw: 1.6, pitch: 0.28 };
    this.view.cut(1.6);
    await this.fade(false);
    this.caption("capDawn");
    await wait(3600);
    this.view.focus = { x: 1.6, y: 0.4, z: -20.4, dist: 4.6, yaw: 1.4, pitch: 0.55 };
    this.caption("capPrints");
    await wait(3600);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Cô ấy đứng sau lưng người gửi thư. */
  private meet() {
    const [x, z] = map.last.seat;
    this.me.pos.set(x + 2.7, 0.2, z);
    this.me.heading = -Math.PI / 2;
  }

  private async foundScene() {
    const tall = this.begin(), [x, z] = map.last.seat;
    await this.fade(true);
    this.meet();
    this.view.focus = { x: x - 0.3, y: 0.7, z, dist: 4.2, yaw: Math.PI / 2 - 0.5, pitch: 0.2 };
    this.view.cut(Math.PI / 2);
    await this.fade(false);
    this.caption("capFound");
    await wait(4000);
    this.view.focus = { x: x - 0.5, y: 0.72, z, dist: tall ? 4.2 : 3.4, yaw: 2.75, pitch: 0.3 }; // chếch sau lưng: thấy cún quấn khăn, chưa lộ mặt chị
    this.caption("capWrap");
    await wait(3600);
    this.caption(null);
    this.view.focus = null;
    this.busy = false;
  }

  /** Gọi "Lại đây!" không có gợi ý; cún chạy ùa tới và lăn một vòng. */
  private async callScene() {
    const tall = this.begin(), [x, z] = map.last.seat, d = this.dog;
    this.meet();
    this.view.focus = { x: x + 1.2, y: 0.8, z, dist: tall ? 6.4 : 5, yaw: Math.PI / 2 - 0.65, pitch: 0.24 };
    await this.talk(["c8_01"], true, true);
    this.busy = true;
    d.wrap(false);
    d.hold = null;
    this.lost = false;
    d.hear = [this.me.pos.x, this.me.pos.z];
    d.jump();
    await wait(700);
    d.hear = null;
    this.caption("capRunBack");
    d.mode = "run";
    d.runTo = [x - 0.2, z + 1.1]; // vòng qua người đang ngồi
    await this.animate(() => Math.hypot(d.pos.x - d.runTo[0], d.pos.z - d.runTo[1]) < 0.15);
    d.runTo = [x + 1.35, z + 0.35];
    let k = 0;
    await this.animate((dt) => {
      k += dt;
      d.tumble = Math.max(0, Math.min(1, (k - 0.25) / 0.85));
      return k > 1.2;
    });
    d.tumble = 0;
    d.mode = "follow";
    d.jump();
    chime();
    await wait(1900);
    this.caption(null);
    this.busy = false;
  }

  /** Nhìn thẳng mặt người gửi thư; lúc nói chuyện thì lùi ra cho thấy cả hai. */
  private faceSender(close: boolean) {
    const [x, z] = map.last.seat, tall = this.view.cam.aspect < 1;
    this.writer.face = Math.PI / 2;
    this.view.focus = close ? { x: x + 0.1, y: 1.05, z, dist: tall ? 3.3 : 2.8, yaw: Math.PI / 2 - 0.42, pitch: 0.06 }
      : { x: x + 1.2, y: tall ? 1.9 : 1.3, z, dist: tall ? 6.4 : 5, yaw: Math.PI / 2 - 0.62, pitch: 0.2 };
  }

  /** Lần đầu thấy mặt người gửi thư: đứng dậy, ôm chiếc khăn, từ từ quay lại. */
  private async turnScene() {
    const tall = this.begin(), [x, z] = map.last.seat, n = this.writer, d = this.dog;
    this.meet();
    this.me.pos.z = z - 1.1;
    d.place(x + 2, z - 1.5);
    this.view.focus = { x, y: 0.95, z, dist: tall ? 4 : 3.4, yaw: Math.PI / 2 - 0.42, pitch: 0.12 };
    this.caption("capStand");
    await wait(900);
    n.low = false;
    this.scarf(n, "arms");
    n.face = -Math.PI / 2;
    await wait(1700);
    // quay chậm hơn bình thường
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt / 1.8);
      n.face = -Math.PI / 2 + Math.PI * k * k * (3 - 2 * k);
      return k >= 1;
    });
    this.faceSender(true);
    chime();
    this.caption("capFace");
    await wait(3200);
    this.caption(null);
    this.busy = false;
  }

  /** Cô ấy gõ tên cún: tên hiện lên thẻ, lông vàng óng. */
  private async nameScene() {
    const tall = this.begin(), [x, z] = map.last.seat, d = this.dog, data = this.store.data, at: [number, number] = [x + 1.4, z + 0.2];
    await this.fade(true);
    this.meet();
    this.me.pos.x += 0.1;
    d.place(...at);
    d.heading = Math.PI - 0.6;
    d.mode = "stay";
    d.hear = [at[0] + 2, at[1] - 3]; // quay mặt về ống kính cho thấy tấm thẻ
    d.body.bow.visible = true;
    this.view.focus = { x: at[0], y: 0.62, z: at[1], dist: 3, yaw: Math.PI - 0.5, pitch: 0.12 };
    this.view.cut(0);
    await this.fade(false);
    const name = (await nameCard(data.dogName ?? "", false, (n) => d.label(n || null)))!;
    data.dogName = pet.name = name;
    this.store.save();
    d.label(name);
    chime();
    this.caption("capGold", { cun: name });
    d.jump();
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt / 1.6);
      d.coat(5 + 3 * k);
      d.lit(0.86 + 0.14 * k + Math.sin(k * Math.PI) * 0.35);
      return k >= 1;
    });
    await wait(2200);
    this.caption(null);
    if (tall) Object.assign(this.view.focus, { y: 2.1, dist: 4.6 }); // chừa chỗ trên đầu cho bong bóng
    await this.talk(["c8_05"], false, true);
    d.hear = null;
  }

  /** Màu lan từ cún ra khắp phố, camera bay lên theo. */
  private async bloomScene() {
    const tall = this.begin(), d = this.dog, town = this.town, ease = (x: number) => x * x * (3 - 2 * x);
    if (Math.abs(d.pos.x - map.last.seat[0]) > 4 || Math.abs(d.pos.z - map.last.seat[1]) > 4) { // vừa tải lại trang: bày lại chỗ đứng dưới gốc cây
      this.meet();
      d.place(map.last.seat[0] + 1.4, map.last.seat[1] + 0.2);
      this.view.cut(Math.PI);
    }
    const from = { x: d.pos.x, y: 0.7, z: d.pos.z, dist: tall ? 4.4 : 3.8, yaw: Math.PI - 0.5, pitch: 0.14 };
    const to = { x: 0, y: 0, z: tall ? -8 : -7.6, dist: tall ? 55 : 38, yaw: tall ? 0 : Math.PI / 2, pitch: 1.12 };
    const f = (this.view.focus = { ...from });
    WAVE.value.set(from.x, from.z, 0);
    town.aerial(true);
    d.jump();
    chime();
    song();
    this.caption("capBloom", { cun: pet.name });
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt / (this.still ? 3 : 7));
      const e = ease(Math.min(1, k * 1.15));
      for (const key of ["x", "y", "z", "dist", "yaw"] as const) f[key] = from[key] + (to[key] - from[key]) * e;
      f.pitch = from.pitch + (to.pitch - from.pitch) * ease(Math.min(1, k * 2.4)); // ngẩng lên trước rồi mới lùi, khỏi chui vào mái nhà
      WAVE.value.z = 5 + 58 * k ** 1.6;
      town.dawn(ease(k));
      return k >= 1;
    });
    town.mood(1, 1, true);
    town.dim(1);
    await wait(1700);
    await this.fade(true);
    WAVE.value.z = -10;
    this.caption(null);
    town.aerial(false);
    town.rain.set(0, true);
    const [x, z] = map.last.seat, n = this.writer;
    this.scarf(n, "neck");
    n.face = null;
    n.place(x + 1.5, z - 0.1, 2.2);
    this.me.pos.set(x + 1.6, 0.2, z - 1.3);
    this.me.heading = 0.9;
    d.place(x + 1.7, z + 1);
    d.heading = Math.PI / 2;
    this.view.focus = { x: x + 1.6, y: tall ? 2.5 : 1.1, z: z - 0.15, dist: tall ? 7 : 4.6, yaw: Math.PI / 2 - 0.1, pitch: 0.14 };
    this.view.cut(Math.PI);
    await this.fade(false);
    this.busy = false;
  }

  /** Nhìn lá thư dựng trước cửa phòng. */
  private doorView(reading: boolean) {
    const [x, z] = map.last.letter;
    this.view.focus = { x, y: reading ? 0.1 : 0.55, z, dist: this.view.cam.aspect < 1 ? 1.75 : 1.7, yaw: Math.PI - 0.12, pitch: 0.24 };
  }

  /** Về tới nhà: cả phố đợi sẵn, lá thư cuối nằm trước cửa. */
  private async homeScene() {
    this.begin();
    await this.fade(true);
    this.group();
    this.doorView(false);
    this.view.cut(Math.PI);
    await this.fade(false);
    this.caption("capLast");
    await wait(3000);
    this.caption(null);
    this.busy = false;
  }
  /** Mọi người đứng quây trước cửa, quay mặt ra quảng trường. */
  private group() {
    const n = this.writer, [x, z, ry] = map.last.door.sender;
    this.staged = true;
    n.place(x, z, ry);
    for (const k of this.town.npcs) if (k === n || k.id in map.last.door) k.face = ry;
    this.me.pos.set(0.95, 0, 15.1);
    this.me.heading = Math.PI;
    this.dog.place(0, 14.8);
    this.dog.heading = Math.PI;
    this.dog.mode = "stay";
    this.dog.hear = [0, 5];
  }

  /** Cảnh cuối: từ khung hình chung, camera lùi lên cao cho tới khi cả phố nhỏ dần. */
  private async finaleScene() {
    const tall = this.begin(), town = this.town, ease = (x: number) => x * x * (3 - 2 * x);
    await this.fade(true);
    this.group();
    town.rain.morning(true, false, false);
    const from = { x: -0.4, y: 1, z: 15, dist: tall ? 11.2 : 6.2, yaw: Math.PI, pitch: 0.14 };
    const to = { x: 0, y: 0, z: tall ? -6 : -7, dist: tall ? 72 : 52, yaw: tall ? Math.PI : Math.PI / 2, pitch: 1.05 };
    const f = (this.view.focus = { ...from });
    this.view.cut(Math.PI);
    await this.fade(false);
    song();
    await wait(2600);
    town.aerial(true);
    this.caption("capFinale");
    let k = 0;
    await this.animate((dt) => {
      k = Math.min(1, k + dt / (this.still ? 3 : 8));
      const e = ease(k);
      for (const key of ["x", "y", "z", "dist", "yaw", "pitch"] as const) f[key] = from[key] + (to[key] - from[key]) * e;
      return k >= 1;
    });
    await wait(1600);
    await this.fade(true);
    town.aerial(false);
    this.caption(null);
    this.staged = false;
    town.npcs.forEach((n) => { if (n.id in map.last.door) n.face = null; });
    this.dog.hear = null;
    this.me.pos.set(0, 0, 12);
    this.dog.place(1, 12.4);
    this.view.focus = null;
    this.view.cut(0.12);
    await this.fade(false);
    this.busy = false;
  }

  /** Đổi tên cún trong Cài đặt. */
  private async rename() {
    if (this.busy || this.view.locked || !this.store.data.dogName) return;
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    const old = this.store.data.dogName, now = await nameCard(old, true, (n) => this.dog.label(n || old));
    this.store.data.dogName = pet.name = now ?? old;
    this.dog.label(pet.name);
    this.store.save();
    this.busy = false;
    this.lock(false);
  }

  /* ---------- gọi tên ---------- */

  private act() {
    const n = this.near;
    if (this.busy || this.view.locked || !n) return;
    if (isDoor(n)) void this.enter(n.to);
    else if (isSpot(n)) void (n.item === "cabinet" ? this.browse() : n.item === "letter" ? this.readLetter() : this.redecorate(n));
    else if (isThing(n) && !n.on && !n.locked) void this.name(n);
  }

  private async name(th: Thing) {
    this.busy = true;
    this.hideBubble();
    this.lock(true);
    this.me.heading = Math.atan2(th.x - this.me.pos.x, th.z - this.me.pos.z);
    const right = await this.quiz(th.word, () => { this.area.color(th.id); this.dog.jump(); }); // lên màu ngay khi nói đúng
    if (right) {
      this.paint(th.id);
      this.addCoins(COINS.name);
      const st = this.store.data.story, extra = this.chapter?.onColored;
      if (st.chapter === 1 && this.area === this.town) await this.spreadScene(th);
      if (extra && !st.colored.includes(extra.color) && st.colored.length >= extra.count) await this.fountainScene(extra.color);
      this.store.save();
    }
    this.busy = false;
    this.lock(false);
  }

  /** Hỏi tên một từ rồi ghi vào lịch ôn. Trả về false nếu người chơi đóng khung hỏi. */
  private async quiz(id: string, onRight: () => void, how?: string) {
    const l = this.store.lang, m = meaningLang(l), w = word(id), L = this.store.now;
    const read = (id: string) => (l === "zh" ? wordRead(word(id), l) : undefined);
    const wrong = await ask({
      learn: l, meaning: { text: wordText(w, m), lang: m }, model: { text: wordText(w, l), read: wordRead(w, l) }, question: t("whatName"),
      choices: [w, ...wrongWords(w.id, l)].map((x) => ({ text: wordText(x, l), read: read(x.id), meaning: wordText(x, m), right: x === w })),
      wants: [wordText(w, l)], silly: (c) => t(this.lost ? "sillyLost" : "sillyName", { right: wordText(w, m), chosen: c.meaning }),
      known: w.id in L.words, store: this.store, canClose: true,
      onRight, how,
    });
    if (wrong === null) return false;
    review(L, w.id, true, new Date(), wrong);
    return true;
  }

  private paint(id: string) {
    const st = this.store.data.story;
    if (!st.colored.includes(id)) st.colored.push(id);
    this.area.color(id);
    this.hud();
  }

  /** Ngày trước món nào cũng có tên. Gió thổi bay hết tên, rồi màu rút khỏi phố. */
  private async openingScene() {
    const tall = this.begin(), town = this.town, l = this.store.lang, ease = (x: number) => x * x * (3 - 2 * x);
    const clamp = (x: number) => Math.max(0, Math.min(1, x));
    this.me.body.g.visible = this.dog.body.b.visible = false; // hôm sau cô ấy mới dọn đến
    const from = { x: -5, y: 2, z: 4.5, dist: tall ? 18 : 19, yaw: 2.08, pitch: 0.3 }; // nhìn về dãy tiệm phía tây: thấy cả bảng hiệu lẫn món có tên
    const f = (this.view.focus = { ...from });
    this.view.cut(0.12);
    const tags = ["tree", "bench", "flower", "fountain"].map((id, i) => {
      const th = town.thing(id)!, text = wordText(word(id), l);
      const tex = canvasTex(512, 128, (g) => {
        g.font = '700 62px "Be Vietnam Pro","PingFang SC","Noto Sans SC","Noto Sans CJK SC",sans-serif';
        const w = Math.min(500, g.measureText(text).width + 64);
        g.fillStyle = "#fffaf2";
        g.beginPath();
        g.roundRect(256 - w / 2, 12, w, 104, 52);
        g.fill();
        g.fillStyle = "#4a2f3c";
        g.textAlign = "center";
        g.textBaseline = "middle";
        g.fillText(text, 256, 67, 440);
      });
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false, fog: false }));
      const size = tall ? 4.4 : 3.6;
      s.scale.set(size, size / 4, 1);
      s.position.set(th.x, th.h + 0.7, th.z);
      s.renderOrder = 9;
      this.scene.add(s);
      return { s, x: th.x, y: th.h + 0.7, late: i * 0.22 };
    });
    this.caption("capNamed");
    let at = 0, said = 0;
    await this.animate((dt) => {
      at += dt;
      if (!said && at > 2.4) { said = 1; this.caption("capWind"); wind(); town.sky(1, 0); }
      if (said === 1 && at > 5) { said = 2; this.caption("capGrey"); town.sky(0, 0); }
      for (const q of tags) {
        const k = clamp((at - 2.7 - q.late) / 1.3);
        if (!this.still) {
          q.s.position.set(q.x + k * k * 9, q.y + Math.sin(at * 2 + q.late * 9) * 0.06 + k * 2.6, q.s.position.z);
          q.s.material.rotation = -k * 0.9;
        }
        q.s.material.opacity = 1 - k * k;
      }
      WAVE.value.z = at < 5 ? 95 : 48 * (1 - ease(clamp((at - 5) / 2.2))) - 1;
      if (!this.still) f.dist = from.dist + Math.min(at, 8) * 0.22;
      return at > 8.6;
    });
    await this.fade(true);
    tags.forEach(({ s }) => { s.removeFromParent(); s.material.map?.dispose(); s.material.dispose(); });
    WAVE.value.z = -10;
    this.mood(true);
    this.caption(null);
    this.me.body.g.visible = this.dog.body.b.visible = true;
    this.view.focus = null;
    this.view.cut(0.12);
    await this.fade(false);
    this.busy = false;
  }

  /** Chương 1: lùi camera ra xem màu loang từ món vừa gọi tên. */
  private async spreadScene(th: Thing) {
    const tall = this.view.cam.aspect < 1;
    this.view.focus = { x: th.x, y: 1.4, z: th.z, dist: tall ? 13 : 11, yaw: Math.atan2(-th.x, -th.z), pitch: 0.42 }; // đứng từ phía đài phun nước nhìn ra, khỏi bị cây che
    this.caption("capSpread", { m: wordText(word(th.word), meaningLang(this.store.lang)) });
    await wait(this.still ? 300 : 500);
    this.mood();
    chime();
    await wait(1900);
    this.caption(null);
    this.view.focus = null;
  }

  /** Món thứ ba có tên: đài phun nước tự lên màu, kéo theo cả quảng trường. */
  private async fountainScene(id: string) {
    const f = this.town.thing(id)!, p = this.me.pos;
    await wait(700);
    this.view.focus = { x: f.x, y: 1.8, z: f.z, dist: 12, pitch: 0.32, yaw: Math.atan2(p.x - f.x, p.z - f.z) };
    this.setGoal("goalStory", null);
    await wait(900);
    this.paint(id);
    this.mood();
    await wait(2600);
    this.view.focus = null;
  }

  /** đang xem kệ hàng */
  private browsing = false;
  /** Camera nhìn vào kệ hàng: cả kệ, hoặc lại gần món `id`. */
  private browse(id?: string) {
    const c = this.area instanceof Room && this.area.cabinet;
    if (!c || this.busy || this.view.locked) return;
    if (id && WEAR[id] && this.area instanceof HoaShop) return this.tryOn(id);
    this.dressBack();
    const tall = innerWidth <= 700, s = id ? c.slots.get(id) : undefined, ids = c.order;
    this.view.stop();
    this.hideBubble();
    // máy tính: bảng nằm bên phải nên kệ dịch sang trái; điện thoại: bảng nằm dưới
    this.view.focus = s ? { x: s.x + (tall ? 0 : 0.42), y: s.y, z: s.z, dist: (tall ? 1.75 : 1.65) + s.h * 0.5, yaw: 0.12, pitch: 0.1 }
      : { x: c.x + (tall ? 0 : c.w * 0.25), y: c.h / 2 + 0.05, z: c.z + 0.3, dist: tall ? c.w * 1.95 : c.w * 1.16, yaw: 0, pitch: 0.04 };
    if (!id) this.panels.shelf(t("shelf"), ids, (k) => this.browse(k), this.area instanceof HoaShop ? t("shelfTry") : undefined);
    else this.panels.word(id, { label: t("nextItem"), run: () => this.browse(ids[(ids.indexOf(id) + 1) % ids.length]), back: [{ label: t("allItems"), run: () => this.browse() }] });
    this.browsing = true;
    document.body.classList.add("browsing");
    this.me.body.g.visible = this.dog.body.b.visible = false; // khỏi đứng chắn trước kệ
    this.hud();
  }

  /* ---------- thử đồ ở tiệm dì Hoa ---------- */

  /** món đang mặc thử, chưa mua hoặc chưa chọn mặc */
  private trying: string | null = null;
  /** còn bao nhiêu vòng xoay để khoe đồ mới */
  private twirl = 0;
  /** hướng đứng sau khi xoay: balo thì quay lưng lại cho thấy */
  private showing = 0;

  /** Thay đồ rồi gắn lại những thứ cầm trên tay (giỏ, cặp, ô). */
  private dress(outfit: string[]) {
    this.me.wear(girlLook(outfit));
    this.sync();
  }
  private dressBack() {
    if (!this.trying) return;
    this.trying = null;
    this.twirl = 0;
    this.dress(this.store.data.player.outfit);
  }

  /** Cô ấy đứng trước kệ, mặc món vừa bấm, quay mặt ra ngoài. */
  private pose(id: string) {
    const c = (this.area as HoaShop).cabinet!, tall = innerWidth <= 700, low = WEAR[id].kind === "feet", z = c.z + 1.9;
    this.me.body.g.visible = this.dog.body.b.visible = true;
    this.me.pos.set(c.x, 0, z);
    this.me.heading = this.showing = WEAR[id].kind === "back" ? 2.35 : 0;
    this.dog.place(c.x - (tall ? 0.95 : 1.15), z + 0.1);
    this.view.trail.length = 0;
    this.view.focus = low ? { x: c.x + (tall ? 0 : 0.5), y: tall ? 0.02 : 0.34, z, dist: tall ? 2.7 : 2, yaw: 0.3, pitch: 0.3 } : { x: c.x + (tall ? 0 : 0.8), y: tall ? 0.45 : 0.8, z, dist: tall ? 5 : 3.4, yaw: 0.12, pitch: 0.12 };
  }

  private tryOn(id: string) {
    const p = this.store.data.player, ids = (this.area as HoaShop).cabinet!.order, { price } = WEAR[id];
    const own = p.closet.includes(id), on = wearing(p.outfit, id), rich = p.coins >= price;
    this.view.stop();
    this.hideBubble();
    this.trying = id;
    this.dress(putOn(p.outfit, id));
    this.pose(id);
    this.twirl = this.still ? 0 : 1;
    this.dog.jump();
    const next = { label: t("nextItem"), run: () => this.browse(ids[(ids.indexOf(id) + 1) % ids.length]) }, all = { label: t("allItems"), run: () => this.browse() };
    const wear = (outfit: string[]) => { p.outfit = outfit; this.store.save(); chime(); this.browse(id); };
    this.panels.word(id, on ? { ...next, note: t("wearingNow"), back: [{ label: t("takeOff"), run: () => { p.outfit = takeOff(p.outfit, id); this.store.save(); this.browse(); } }, all] }
      : own ? { label: t("wearIt"), note: t("owned"), run: () => wear(putOn(p.outfit, id)), back: [next, all] }
      : rich ? { label: t("buyIt", { n: price }), note: t("buyHint", { n: p.coins }), run: () => void this.buyWear(id), back: [next, all] }
      : { ...next, note: t("tooPoor", { n: price, c: p.coins }), back: [all] });
    this.browsing = true;
    document.body.classList.add("browsing");
    this.hud();
  }

  /** Gọi đúng tên món đang thử thì trả xu và mặc luôn. */
  private async buyWear(id: string) {
    const p = this.store.data.player;
    if (this.busy || this.view.locked || p.coins < WEAR[id].price || p.closet.includes(id)) return;
    this.busy = true;
    this.lock(true); // đóng bảng từ, nên phải mặc lại món đang thử
    this.trying = id;
    this.dress(putOn(p.outfit, id));
    this.pose(id);
    const right = await this.quiz(id, () => { this.twirl = this.still ? 0 : 1; this.dog.jump(); }, t("speakHowBuy"));
    if (right) {
      p.closet.push(id);
      p.outfit = putOn(p.outfit, id);
      this.pay(WEAR[id].price);
      this.store.save();
      chime();
      this.caption("capBought", { n: WEAR[id].price });
      await wait(1700);
      this.caption(null);
    }
    this.busy = false;
    this.lock(false);
    this.browse(id);
  }

  /** Lần đầu bước vào tiệm: lướt qua kệ đồ, rồi tới dì Hoa đang vẫy tay và một cái đầu mèo sau quầy. */
  private async shopIntro() {
    const hoa = this.area.npcs[0], c = (this.area as HoaShop).cabinet!, f = this.view.focus!, cat = this.cat, tall = this.view.cam.aspect < 1;
    const x = f.x;
    let k = 0;
    this.setGoal("goalStory", null);
    await wait(500);
    await this.animate((dt) => {
      k = Math.min(1, k + dt / 2);
      f.x = this.still ? c.x : x - (x - (c.x - 1.3)) * k * k * (3 - 2 * k);
      return k >= 1;
    });
    hoa.place(0.1, hoa.z, 0, hoa.body.g.position.y);
    hoa.act = "wave";
    this.view.focus = { x: -0.35, y: 1.35, z: -2.5, dist: tall ? 4.2 : 3.7, yaw: 0.12, pitch: 0.2 };
    await wait(900);
    const y = 0.5;
    cat.shoe.visible = false;
    cat.body.g.rotation.y = 0.15;
    cat.pos.set(-1.05, 0, -2.75);
    cat.shown = true;
    k = 0;
    this.caption("capPeek");
    await this.animate((dt) => {
      k += dt;
      const up = Math.min(1, k / 0.35) * Math.min(1, Math.max(0, (2.3 - k) / 0.2)); // ló lên, nhìn, rồi thụp xuống
      cat.pos.y = y * up;
      cat.update(k);
      return k > 2.5;
    });
    cat.shown = false;
    this.caption(null);
    hoa.act = "";
    hoa.body.a1.rotation.set(0, 0, 0);
    hoa.body.hd.rotation.set(0, 0, 0);
    this.view.focus = null;
    this.sync();
  }

  /** Đọc lại lá thư còn để trên bàn. */
  private async readLetter() {
    if (this.busy || this.view.locked || !(this.area instanceof CafeBo)) return;
    this.busy = true;
    this.lock(true);
    this.hideBubble();
    this.cornerView();
    await this.sayLine(line("c3_08"));
    this.view.focus = null;
    this.busy = false;
    this.lock(false);
  }

  private openWord(id: string, thing?: string) {
    if (thing === "cabinet") return this.browse(id);
    if (id === "letter") return void this.readLetter();
    const th = thing ? this.area.things.find((x) => x.id === thing) : undefined;
    if (!th || th.on || th.locked) return this.panels.word(id);
    if (th.id !== "fountain") return this.panels.word(id, { label: t("goName"), run: () => this.goName(th) });
    // đài phun nước tự lên màu khi đủ món, nên chỉ sang món cần gọi tên
    const step = this.chapter?.steps[this.store.data.story.step], d = (x: Thing) => this.dist(x.x, x.z);
    const left = this.area.things.filter((x) => x.zone === th.zone && !x.on && x !== th).sort((a, b) => d(a) - d(b));
    const to = left.find((x) => step?.type === "name" && x.id === step.object) ?? left[0];
    if (!to) return this.panels.word(id);
    const m = wordText(word(to.word), meaningLang(this.store.lang));
    this.panels.word(id, { label: t("goNameOf", { m }), hint: t("fountainHint", { n: this.chapter?.onColored?.count ?? 3 }), run: () => this.goName(to) });
  }

  /** Đi tới một món rồi mở khung gọi tên. Kẹt đường thì đưa thẳng tới nơi, để nút này luôn có tác dụng. */
  private async goName(th: Thing) {
    this.panels.close();
    if (this.near === th) return this.act();
    const p = this.me.pos, a = Math.atan2(p.x - th.x, p.z - th.z);
    for (let i = 0; i < 12; i++) {
      const q = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.5, x = th.x + Math.sin(q) * (th.r + 0.8), z = th.z + Math.cos(q) * (th.r + 0.8);
      if (!this.area.free(x, z)) continue;
      const goal = (this.view.goal = { x, z, stuck: 0 }), t0 = performance.now();
      const lost = () => goal.stuck > 25 || performance.now() - t0 > 12000;
      await this.until(() => this.near === th || this.view.goal !== goal || lost());
      if (this.busy) return;
      if (this.near !== th) {
        if (lost()) {
          this.busy = true;
          this.view.stop();
          await this.fade(true);
          p.set(x, 0, z);
          this.view.trail.length = 0;
          await this.fade(false);
          this.busy = false;
        } else if (this.dist(x, z) > 0.3) return; // người chơi tự rẽ hướng khác
        this.near = th;
      }
      this.view.stop();
      return this.act();
    }
  }

  /* ---------- thanh trên ---------- */

  private setUi(l: Lang) {
    this.store.data.ui = l;
    this.store.save();
    setUiLang(l);
    this.panels.refresh();
    this.near = null;
    this.hideBubble();
    this.drawLangs();
    this.hud();
  }

  /** Chữ tiếng Bồ vừa đổi (Brazil hay Bồ Đào Nha): vẽ lại nhãn, đóng bảng và lời chào đang mở. */
  private relabel() {
    this.panels.refresh();
    this.near = null;
    this.hideBubble();
    this.town.dress(this.store.lang);
    if (this.area instanceof Room) this.area.cabinet?.label(this.store.lang);
    this.hud();
  }

  private setLearning(l: Learn) {
    if (this.busy || this.store.lang === l) return;
    this.store.data.learning = l;
    this.store.save();
    this.relabel();
    this.drawLangs();
  }

  private drawLangs() {
    $("langs").setAttribute("aria-label", t("learning"));
    $("langs").replaceChildren(...(["pt", "zh"] as const).map((l) => {
      const b = button(l === "pt" ? "Português" : "中文", () => this.setLearning(l));
      b.lang = l;
      b.setAttribute("aria-pressed", String(l === this.store.lang));
      return b;
    }));
    document.title = t("title");
    $("stage").setAttribute("aria-label", t("stage"));
    $("gear").setAttribute("aria-label", t("settings"));
    $("point").setAttribute("aria-label", t("lookGoal"));
  }

  private hud() {
    if (!this.marker) return;
    if (this.browsing && !this.panels.open) { // đóng bảng thì trả camera về sau lưng cô ấy
      this.browsing = false;
      document.body.classList.remove("browsing");
      this.view.focus = null;
      this.me.body.g.visible = this.dog.body.b.visible = true;
      this.dressBack();
    }
    const cab = this.area instanceof Room ? this.area.cabinet : undefined;
    $("shelf").hidden = !cab || this.view.locked;
    if (cab) $("shelf").textContent = t("shelfN", { n: cab.slots.size });
    const s = this.store.data, n = this.near, locked = this.view.locked;
    const zone = this.area.zone(this.me.pos.z, this.me.pos.x), here = this.area.things.filter((x) => x.zone === zone && (x.on || !x.locked));
    $("place").textContent = t(zone);
    $("goal").hidden = this.objective.key === "goalStory";
    const goal = t(this.objective.key, { m: this.objective.name?.() ?? "" });
    if ($("goal").textContent !== goal) {
      $("goal").textContent = goal;
      $("goal").classList.remove("new");
      void $("goal").offsetWidth; // chạy lại hiệu ứng khi có việc mới
      $("goal").classList.add("new");
    }
    $("count").textContent = `${here.length ? `${t("colored", { n: here.filter((x) => x.on).length, all: here.length })} · ` : ""}${t("coins", { n: s.player.coins })}`;
    const k = this.store.now.kho.items.length;
    $("bag").innerHTML = ICON.marked;
    $("bag").append(el("span", t("khoN", { n: k })));
    const act = $("act");
    act.textContent = t(isSpot(n) ? (n.item === "closet" ? "openCloset" : n.item === "cabinet" ? "viewShelf" : n.item === "letter" ? "readLetter" : "moveIt") : !isDoor(n) ? "name" : n.to === "town" ? "leaveShop" : n.to === "cafe_bo" ? "enterCafe" : n.to === "school" ? "enterSchool" : n.to === "room" ? "enterRoom" : "enterShop");
    act.hidden = locked || !!this.panels?.open || !(isDoor(n) || isSpot(n) || (isThing(n) && !n.on));
    document.body.classList.toggle("locked", locked);
    $("langs").querySelectorAll("button").forEach((b) => (b.disabled = locked));
    ($("bag") as HTMLButtonElement).disabled = ($("gear") as HTMLButtonElement).disabled = locked;
  }

  /* ---------- vòng lặp ---------- */

  private findNear() {
    const p = this.me.pos;
    let best: Near | null = null, d = 1.5;
    const doors = this.area.doors.filter((d) => this.store.data.story.chapter >= (d.from ?? 1) && !(d.to === "school" && this.schoolShut) && !(this.store.data.story.chapter > 6 && this.store.data.story.chapter < 9 && this.area === this.town && d.to !== "room")); // đêm mưa các tiệm đóng cửa; cửa mở dần theo chương
    for (const o of [...this.area.npcs.filter((n) => n.shown && !n.follow), ...this.area.things, ...doors, ...(this.area.spots ?? [])]) {
      if (isThing(o) && (o.id === "fountain" || o.locked)) continue; // đài phun nước tự lên màu, không gọi tên
      const e = Math.hypot(p.x - o.x, p.z - o.z) - o.r;
      if (e >= 1.5) continue;
      // món cần gọi tên được ưu tiên hơn người đứng cạnh nó; món đã có màu thì nhường chỗ (cái tủ còn là tủ đồ)
      const rank = isThing(o) ? (o.on ? e + 1 : e - 1.5) : e;
      if (rank < d) { d = rank; best = o; }
    }
    if (best === this.near) return;
    this.near = best;
    if (best instanceof Npc && this.store.data.story.chapter !== 8) { // chương cuối: ai cũng im lặng soi đèn, không chào hỏi chuyện thường ngày
      const n = best;
      this.bubble(line(n.idle), () => ({ x: n.x, y: n.h, z: n.z }), false);
    } else this.hideBubble();
    this.hud();
  }

  /** đang trong cảnh rượt mèo, chân cô ấy chạy dù cảnh dựng sẵn điều khiển */
  private chasing = false;
  private lastZone = "square";
  private slow = { time: 0, frames: 0 };
  private step(dt: number, t: number) {
    const p = this.me.pos;
    const script = this.script;
    if (script?.(dt)) this.script = null;
    if (this.twirl > 0) {
      this.twirl = Math.max(0, this.twirl - dt / 0.9);
      const e = 1 - this.twirl;
      this.me.heading = this.showing + e * e * (3 - 2 * e) * Math.PI * 2;
      if (!this.twirl) this.me.heading = this.showing;
    }
    const { hand, back } = this.me.body; // truyện cần tay hay lưng thì tạm cất đồ của cô ấy
    const kind = this.trying ? WEAR[this.trying].kind : null, tools = [this.basket, this.carried, this.brolly]; // đang thử thì ngược lại, cất đồ của truyện
    for (const o of tools) if (o) o.visible = kind !== "hand";
    if (this.pack) this.pack.visible = kind !== "back";
    if (hand) hand.visible = kind === "hand" || tools.every((o) => !o);
    if (back) back.visible = kind === "back" || !this.pack;
    this.me.animate(dt, t, this.view.walk(this.me, dt) || (!!script && this.chasing));
    this.dog.update(dt, t, p, this.view.trail, this.view.cam.position);
    this.area.npcs.forEach((n) => n.update(dt, t, p));
    if (this.area === this.town) this.cat.update(t);
    const zone = this.area.zone(p.z, p.x);
    if (zone !== this.lastZone) { this.lastZone = zone; this.town.shade(zone === "park"); this.hud(); }
    if (this.senderGo) {
      const s = this.sender;
      // đi qua hết góc nhà (tường sau ở x = 22) rồi mới rẽ vòng ra sau nhà, hơi xoay lưng để không lộ mặt trước chương 8
      const turned = s.pos.x >= map.sender.to[0];
      s.heading = turn(s.heading, turned ? 2.6 : Math.PI / 2, Math.min(1, dt * 4));
      s.pos.x += Math.sin(s.heading) * dt * 2.4;
      s.pos.z += Math.cos(s.heading) * dt * 2.4;
      s.animate(dt, t, true);
      if (s.pos.z < map.sender.to[1] - 3.4) this.senderGo = false;
    } else if (this.sender.body.g.visible && !script) this.sender.animate(dt, t, false);
    this.lead();
    this.area.update(dt, t);
    this.town.rain.update(dt, p);
    // cảnh nhìn ra sân từ trong lớp cũng phải đứng trên mặt cỏ
    if (this.town.root.visible) for (const o of [this.me.pos, this.dog.pos, this.cat.pos, this.sender.pos, ...this.town.npcs.map((n) => n.body.g.position)])
      if (o.y < 0.21) o.y = this.town.floor(o.x, o.z); // cao hơn là đang ở trên sân khấu hay trên cây
    if (!this.busy && !this.view.locked) this.findNear();
    for (const c of [...this.checks]) if (c.test()) { this.checks.splice(this.checks.indexOf(c), 1); c.done(); }

    const goal = !this.view.locked && !this.browsing && this.target?.();
    this.marker.visible = !!goal;
    const side = goal ? this.view.hiddenSide(goal.x, goal.y, goal.z) : null;
    $("point").hidden = !side;
    $("point").classList.toggle("left", side === "left");
    if (goal) this.marker.position.set(goal.x, goal.y + 0.5 + (this.still ? 0 : Math.sin(t * 4) * 0.12), goal.z);

    if (this.bubbleAt) {
      const a = this.bubbleAt(), s = this.view.project(a.x, a.y, a.z), b = $("bubble"), w = b.offsetWidth / 2;
      if (s) {
        const top = $("hud").getBoundingClientRect().bottom + 8, x = Math.max(w + 8, Math.min(innerWidth - w - 8, s.x));
        const y = Math.max(top + b.offsetHeight, Math.min(innerHeight - 24, s.y));
        b.style.transform = `translate(${x - w}px,${y - b.offsetHeight}px)`;
      }
    }
    this.view.render(p, dt);
  }

  private loop() {
    let last = 0;
    const tick = (ms: number) => {
      requestAnimationFrame(tick); // trình duyệt tự dừng khi tab bị ẩn
      const real = (ms - last) / 1000 || 0;
      last = ms;
      this.step(Math.min(0.05, real), ms / 1000);
      // máy yếu: dưới 30 khung hình/giây suốt 3 giây thì giảm độ nét
      const s = this.slow;
      if (real < 0.5) { s.time += real; s.frames++; }
      if (s.time > 3) {
        if (s.frames / s.time < 30 && this.view.renderer.getPixelRatio() > 1) this.view.renderer.setPixelRatio(1);
        this.slow = { time: 0, frames: 0 };
      }
    };
    requestAnimationFrame(tick);
  }
}

