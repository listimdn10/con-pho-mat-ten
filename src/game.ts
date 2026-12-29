import * as THREE from "three";
import { Dog, LOOKS, Npc, Walker } from "./actors/cast";
import map from "./data/map.json";
import { CHAPTERS, line, word, wordRead, wordText, wrongLines, wrongWords } from "./systems/content";
import { review, type Store } from "./systems/store";
import type { Chapter, Lang, Learn, Line, Step } from "./systems/types";
import { whistle } from "./systems/voice";
import { ask, escapeAsk } from "./ui/ask";
import { chapterEnd, settings } from "./ui/dialogs";
import { $, ICON, button, el, say, setUiLang, soundButton, t, type Key } from "./ui/dom";
import { Panels, fillLine, meaningLang } from "./ui/panels";
import { fadeMat, put, type Part } from "./world/kit";
import { Town, type Thing } from "./world/town";
import { View } from "./world/view";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const COINS = { name: 5, chapter: 30 };
interface Anchor { x: number; y: number; z: number }

export class Game {
  scene = new THREE.Scene();
  town: Town;
  view: View;
  me: Walker;
  dog: Dog;
  npcs: Npc[];
  private sender: Walker;
  private senderGo = false;
  private panels: Panels;
  private marker: THREE.Mesh;
  private target: (() => Anchor) | null = null;
  private near: Npc | Thing | null = null;
  private bubbleAt: (() => Anchor) | null = null;
  private busy = false;
  private objective: { key: Key; name?: () => string } = { key: "goalStory" };
  private checks: { test: () => boolean; done: () => void }[] = [];
  private still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  constructor(private store: Store) {
    this.town = new Town(this.scene, this.still);
    this.view = new View($("stage"), $("stick"), this.scene, this.town, {
      walk: () => this.panels.close(),
      word: (id, thing) => this.openWord(id, thing),
      action: () => this.act(),
      escape: () => { escapeAsk(); this.panels.close(); },
    });
    this.me = new Walker(this.scene, LOOKS.girl, this.still);
    this.me.pos.set(map.start[0], 0, map.start[1]);
    this.me.heading = Math.PI;
    this.dog = new Dog(this.scene, this.still);
    this.dog.pos.set(map.dogStart[0], 0, map.dogStart[1]);
    this.npcs = map.npcs.map((n) => new Npc(this.scene, LOOKS[n.id as "hoa" | "bo"], n.id, n.x, n.z, n.ry, n.h, n.idle, this.still));
    for (const n of this.npcs) this.town.solids.push([n.x, n.z, n.r]);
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
    $("gear").onclick = () => { this.panels.close(); this.view.stop(); settings(store, (l) => this.setUi(l), () => this.replay()); };
    $("gear").innerHTML = ICON.gear;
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
    st.colored.forEach((id) => this.town.color(id, true));
    this.dog.coat(st.chapter);
    this.mood(true);
  }

  private mood(instant = false) {
    const lit = this.store.data.story.colored.includes("fountain");
    this.town.mood(lit ? 1 : 0.4, lit ? 0.75 : 0.45, instant);
  }

  private replay() {
    this.store.data.story = { chapter: 1, step: 0, colored: [] };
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
        await this.run(step);
        st.step++;
      } else {
        st.chapter++;
        st.step = 0;
        this.addCoins(COINS.chapter);
        this.store.save();
        this.dog.coat(st.chapter);
        this.dog.jump();
        this.lock(true);
        await chapterEnd(this.store);
      }
      this.store.save();
    }
    this.lock(false);
    this.setGoal("goalFree", null);
  }

  private async run(s: Step) {
    switch (s.type) {
      case "say":
        this.setGoal("goalStory", null);
        return this.talk(s.lines);
      case "name": {
        const th = this.town.thing(s.object)!;
        if (th.on) return;
        this.lock(false);
        this.setGoal("goalName", () => ({ x: th.x, y: Math.min(th.h, 2.5), z: th.z }), () => wordText(word(s.object), meaningLang(this.store.lang)));
        return this.until(() => th.on && !this.busy);
      }
      case "talk": {
        const n = this.npcs.find((x) => x.id === s.npc)!;
        this.lock(false);
        this.setGoal("goalTalk", () => ({ x: n.x, y: n.h + 0.35, z: n.z }), () => t(n.id as Key));
        await this.until(() => !this.busy && this.dist(n.x, n.z) < 2.1);
        return this.talk(s.lines);
      }
      case "event":
        return this.senderScene();
      case "speak": {
        if (s.dog === "stay") {
          this.dog.stay(map.dogSit[0], map.dogSit[1]);
          this.lock(false);
          this.setGoal("goalDog", () => ({ x: this.dog.pos.x, y: 1.75, z: this.dog.pos.z }));
          await this.until(() => !this.busy && this.dist(...(map.dogSit as [number, number])) < 5 && Math.hypot(this.dog.pos.x - map.dogSit[0], this.dog.pos.z - map.dogSit[1]) < 0.5);
        }
        await this.talk([s.line]);
        if (s.dog === "stay") {
          this.dog.come();
          this.lock(true);
          await this.until(() => this.dog.mode === "follow");
          await wait(700);
        }
      }
    }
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

  private async talk(ids: string[]) {
    this.busy = true;
    this.hideBubble();
    this.lock(true);
    for (const id of ids) {
      const x = line(id);
      const n = this.npcs.find((k) => k.id === x.speaker) ?? this.npcs.find((k) => this.dist(k.x, k.z) < 3);
      if (n) this.me.heading = Math.atan2(n.x - this.me.pos.x, n.z - this.me.pos.z);
      if (x.mode === "speak") await this.speakLine(x);
      await this.sayLine(x);
    }
    this.busy = false;
  }

  private async speakLine(x: Line) {
    const l = this.store.lang, m = meaningLang(l), name = this.store.data.player.name;
    const read = (y: Line) => (l === "zh" ? fillLine({ ...y, zh: y.py }, "zh", name) : undefined);
    const text = (y: Line) => fillLine(y, l, name);
    const meaning = fillLine(x, m, name);
    await ask({
      learn: l, meaning: { text: t("sayTo", { m: meaning }), lang: m }, model: { text: text(x), read: read(x) }, question: t("whatSay"),
      choices: [x, ...wrongLines(x.id, l)].map((y) => ({ text: text(y), read: read(y), meaning: fillLine(y, m, name), right: y === x })),
      wants: [text(x), ...(x.accept?.[l] ?? [])], silly: (c) => t("sillySay", { chosen: c.meaning }),
      known: false, mic: this.store.data.mic, canClose: false,
    });
  }

  private sayLine(x: Line) {
    return new Promise<void>((resolve) => {
      const letter = x.speaker === "letter", n = this.npcs.find((k) => k.id === x.speaker);
      this.bubble(x, () => (n ? { x: n.x, y: n.h, z: n.z } : { x: this.me.pos.x, y: 1.85, z: this.me.pos.z }), letter, () => {
        this.hideBubble();
        resolve();
      });
    });
  }

  private bubble(x: Line, at: () => Anchor, letter: boolean, next?: () => void) {
    const l = this.store.lang, m = meaningLang(l), name = this.store.data.player.name, b = $("bubble");
    const who = letter ? "letter" : x.speaker === "player" ? "me" : (x.speaker as Key), text = fillLine(x, l, name);
    const row = el("div", "", "row");
    row.append(soundButton(text, l));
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

  private hideBubble() { $("bubble").hidden = true; this.bubbleAt = null; }

  private async senderScene() {
    this.busy = true;
    this.lock(true);
    this.setGoal("goalStory", null);
    const [x, z] = map.sender.from, s = this.sender;
    s.pos.set(x, 0, z);
    s.heading = Math.PI / 2; // quay lưng về phía quảng trường
    s.body.g.visible = true;
    this.view.focus = { x: x + 0.5, y: 1.1, z, dist: 6, yaw: -1.35 };
    $("caption").textContent = t("someone");
    $("caption").hidden = false;
    await wait(900);
    whistle();
    this.dog.jump();
    await wait(1300);
    this.senderGo = true;
    await this.until(() => !this.senderGo);
    s.body.g.visible = false;
    $("caption").hidden = true;
    this.view.focus = null;
    this.busy = false;
  }

  /* ---------- gọi tên ---------- */

  private act() {
    const n = this.near;
    if (this.busy || this.view.locked || !n || n instanceof Npc || n.on) return;
    void this.name(n);
  }

  private async name(th: Thing) {
    this.busy = true;
    this.hideBubble();
    this.lock(true);
    this.me.heading = Math.atan2(th.x - this.me.pos.x, th.z - this.me.pos.z);
    const l = this.store.lang, m = meaningLang(l), w = word(th.id), L = this.store.now;
    const read = (id: string) => (l === "zh" ? wordRead(word(id), l) : undefined);
    const wrong = await ask({
      learn: l, meaning: { text: wordText(w, m), lang: m }, model: { text: wordText(w, l), read: wordRead(w, l) }, question: t("whatName"),
      choices: [w, ...wrongWords(w.id, l)].map((x) => ({ text: wordText(x, l), read: read(x.id), meaning: wordText(x, m), right: x === w })),
      wants: [wordText(w, l)], silly: (c) => t("sillyName", { right: wordText(w, m), chosen: c.meaning }),
      known: w.id in L.words, mic: this.store.data.mic, canClose: true,
    });
    if (wrong !== null) {
      review(L, w.id, true, new Date(), wrong);
      this.paint(th.id);
      this.addCoins(COINS.name);
      this.dog.jump();
      const c = CHAPTERS[0], st = this.store.data.story, extra = c.onColored;
      if (extra && !st.colored.includes(extra.color) && st.colored.length >= extra.count) await this.fountainScene(extra.color);
      this.store.save();
    }
    this.busy = false;
    this.lock(false);
  }

  private paint(id: string) {
    const st = this.store.data.story;
    if (!st.colored.includes(id)) st.colored.push(id);
    this.town.color(id);
    this.hud();
  }

  /** Món thứ ba có tên: đài phun nước tự lên màu, kéo theo cả quảng trường. */
  private async fountainScene(id: string) {
    const f = this.town.thing(id)!, p = this.me.pos;
    await wait(700);
    this.view.focus = { x: f.x, y: 1.3, z: f.z, dist: 8.5, yaw: Math.atan2(p.x - f.x, p.z - f.z) };
    this.setGoal("goalStory", null);
    await wait(900);
    this.paint(id);
    this.mood();
    await wait(2300);
    this.view.focus = null;
  }

  private openWord(id: string, thing?: string) {
    const th = thing ? this.town.thing(thing) : undefined;
    // các phần nhỏ của món còn xám (quả táo, chậu hoa) vẫn có bảng từ riêng
    this.panels.word(id, th && !th.on ? () => this.goName(th) : undefined);
  }

  private goName(th: Thing) {
    this.panels.close();
    if (this.near === th) return this.act();
    const p = this.me.pos, a = Math.atan2(p.x - th.x, p.z - th.z);
    for (let i = 0; i < 12; i++) {
      const q = a + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.5, x = th.x + Math.sin(q) * (th.r + 0.8), z = th.z + Math.cos(q) * (th.r + 0.8);
      if (!this.town.free(x, z)) continue;
      this.view.goal = { x, z, stuck: 0 };
      return void this.until(() => this.near === th || !this.view.goal).then(() => this.near === th && (this.view.stop(), this.act()));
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

  private setLearning(l: Learn) {
    if (this.busy || this.store.lang === l) return;
    this.store.data.learning = l;
    this.store.save();
    this.panels.refresh();
    this.near = null;
    this.hideBubble();
    this.town.dress(l);
    this.drawLangs();
    this.hud();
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
    const s = this.store.data, n = this.near, locked = this.view.locked;
    $("place").textContent = t("square");
    $("goal").hidden = this.objective.key === "goalStory";
    $("goal").textContent = t(this.objective.key, { m: this.objective.name?.() ?? "" });
    $("count").textContent = `${t("colored", { n: this.town.things.filter((x) => x.on).length, all: this.town.things.length })} · ${t("coins", { n: s.player.coins })}`;
    const k = this.store.now.kho.items.length;
    $("bag").innerHTML = ICON.marked;
    $("bag").append(el("span", t("khoN", { n: k })));
    const act = $("act");
    act.textContent = t("name");
    act.hidden = locked || !!this.panels?.open || !n || n instanceof Npc || n.on;
    document.body.classList.toggle("locked", locked);
    $("langs").querySelectorAll("button").forEach((b) => (b.disabled = locked));
    ($("bag") as HTMLButtonElement).disabled = ($("gear") as HTMLButtonElement).disabled = locked;
  }

  /* ---------- vòng lặp ---------- */

  private findNear() {
    const p = this.me.pos;
    let best: Npc | Thing | null = null, d = 1.5;
    for (const o of [...this.npcs, ...this.town.things]) {
      if (!(o instanceof Npc) && o.id === "fountain") continue; // đài phun nước tự lên màu, không gọi tên
      const e = Math.hypot(p.x - o.x, p.z - o.z) - o.r;
      if (e < d) { d = e; best = o; }
    }
    if (best === this.near) return;
    this.near = best;
    if (best instanceof Npc) {
      const n = best;
      this.bubble(line(n.idle), () => ({ x: n.x, y: n.h, z: n.z }), false);
    } else this.hideBubble();
    this.hud();
  }

  private slow = { time: 0, frames: 0 };
  private step(dt: number, t: number) {
    const p = this.me.pos;
    this.me.animate(dt, t, this.view.walk(this.me, dt));
    this.dog.update(dt, t, p, this.view.trail, this.view.cam.position);
    this.npcs.forEach((n) => n.update(dt, t, p));
    if (this.senderGo) {
      const s = this.sender;
      s.pos.x += dt * 2;
      s.animate(dt, t, true);
      if (s.pos.x > map.sender.to[0]) this.senderGo = false;
    } else if (this.sender.body.g.visible) this.sender.animate(dt, t, false);
    this.town.update(dt, t);
    if (!this.busy && !this.view.locked) this.findNear();
    for (const c of [...this.checks]) if (c.test()) { this.checks.splice(this.checks.indexOf(c), 1); c.done(); }

    const goal = !this.view.locked && this.target?.();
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

