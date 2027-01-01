import * as THREE from "three";

/* Bộ dựng hình: mỗi món là danh sách khối nhỏ, gộp thành một mesh có màu theo đỉnh. */

export type V3 = [number, number, number];
/** [hình, màu, vị trí, góc xoay, tỉ lệ] */
export type Part = [THREE.BufferGeometry, string, V3?, V3?, (V3 | number)?];

export const ball = (r: number, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
export const cyl = (t: number, b: number, h: number, n = 20) => new THREE.CylinderGeometry(t, b, h, n);
export const ring = (r: number, t: number, n = 28, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, 8, n, arc);
export const box = (x: number, y: number, z: number) => new THREE.BoxGeometry(x, y, z);

export function rbox(w: number, h: number, d: number, r = 0.05) {
  const s = new THREE.Shape();
  const x = w / 2 - r, y = h / 2 - r, q = Math.PI / 2;
  s.absarc(x, y, r * 0.5, 0, q);
  s.absarc(-x, y, r * 0.5, q, q * 2);
  s.absarc(-x, -y, r * 0.5, q * 2, q * 3);
  s.absarc(x, -y, r * 0.5, q * 3, q * 4);
  const g = new THREE.ExtrudeGeometry(s, {
    depth: Math.max(0.001, d - r), bevelThickness: r * 0.5, bevelSize: r * 0.5, bevelSegments: 2, curveSegments: 3,
  });
  g.translate(0, 0, -(d - r) / 2);
  return g;
}

export function caps(r: number, h: number) {
  const p: THREE.Vector2[] = [];
  for (const side of [-1, 1]) {
    for (let i = 0; i <= 7; i++) {
      const a = ((side < 0 ? i - 7 : i) / 7) * (Math.PI / 2);
      p.push(new THREE.Vector2(Math.cos(a) * r + 1e-4, Math.sin(a) * r + (side * h) / 2));
    }
  }
  return new THREE.LatheGeometry(p, 14);
}

export const lathe = (pts: number[][], n = 24) =>
  new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), n);

export const mix = (a: string, b: string, t: number) =>
  "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

let seed = 7;
/** Ngẫu nhiên cố định: phố lần nào mở cũng giống nhau. */
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export interface FadeMaterial extends THREE.MeshStandardMaterial {
  userData: { sat: { value: number }; pool: { value: number } };
}

/** Sóng màu lan ra ở cuối truyện: tâm x, z và bán kính. Trong vòng thì mọi thứ đủ màu. */
export const WAVE = { value: new THREE.Vector3(0, 0, -10) };

/** Những vùng đã có màu ở chương 1, mỗi vùng một tâm x, z và bán kính. Chỉ vật liệu của phố (`townMat`) chịu ảnh hưởng. */
export const POOLS = { value: [0, 1, 2, 3].map(() => new THREE.Vector3(0, 0, -10)) };

/** Vật liệu có thể phai màu: sat = 0 là xám ấm, 1 là đủ màu. */
export function fadeMat(sat = 1, params: THREE.MeshStandardMaterialParameters = {}): FadeMaterial {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide, ...params });
  m.userData = { sat: { value: sat }, pool: { value: 0 } };
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSat = m.userData.sat;
    sh.uniforms.uWave = WAVE;
    sh.uniforms.uPools = POOLS;
    sh.uniforms.uPool = m.userData.pool;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vFlat;")
      .replace("#include <project_vertex>", `#include <project_vertex>
        vec4 flatPos = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
        flatPos = instanceMatrix * flatPos;
        #endif
        vFlat = (modelMatrix * flatPos).xz;`);
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uSat;\nuniform vec3 uWave;\nuniform vec3 uPools[4];\nuniform float uPool;\nvarying vec2 vFlat;\nfloat inside(vec3 c) { return 1. - smoothstep(c.z - 5., c.z, distance(vFlat, c.xy)); }")
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float grey = dot(diffuseColor.rgb, vec3(.3, .59, .11)) * .6 + .16;
        float pool = uPool * max(max(inside(uPools[0]), inside(uPools[1])), max(inside(uPools[2]), inside(uPools[3])));
        diffuseColor.rgb = mix(grey * vec3(1.03, 1., .95), diffuseColor.rgb, max(max(uSat, pool), inside(uWave)));`,
      );
  };
  m.customProgramCacheKey = () => "fade";
  return m as unknown as FadeMaterial;
}

/** Vật liệu của phố: ngoài độ đậm riêng còn lên màu khi nằm trong một vùng đã gọi tên. */
export function townMat(params: THREE.MeshStandardMaterialParameters = {}) {
  const m = fadeMat(1, params);
  m.userData.pool.value = 1;
  return m;
}

export const MAT = fadeMat(1);

export function bake(parts: Part[]) {
  const m4 = new THREE.Matrix4(), n3 = new THREE.Matrix3(), qu = new THREE.Quaternion(), v = new THREE.Vector3();
  const gs = parts.map((p) => (p[0].index ? p[0].toNonIndexed() : p[0]));
  const n = gs.reduce((a, g) => a + g.attributes.position.count, 0);
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), K = new Float32Array(n * 3);
  let o = 0;
  gs.forEach((g, i) => {
    const [, c, t = [0, 0, 0], r = [0, 0, 0], s = 1] = parts[i];
    const k = new THREE.Color(c);
    const scale = typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s);
    m4.compose(new THREE.Vector3(...t), qu.setFromEuler(new THREE.Euler(...r)), scale);
    n3.getNormalMatrix(m4);
    const a = g.attributes.position, b = g.attributes.normal;
    for (let j = 0; j < a.count; j++, o += 3) {
      v.fromBufferAttribute(a, j).applyMatrix4(m4).toArray(P, o);
      v.fromBufferAttribute(b, j).applyMatrix3(n3).normalize().toArray(N, o);
      k.toArray(K, o);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(P, 3));
  g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  g.setAttribute("color", new THREE.BufferAttribute(K, 3));
  return g;
}

/** sh: 1 = đổ bóng, 2 = nhận bóng, 3 = cả hai. w = mã từ, rỗng nếu không học được. */
export function put(parent: THREE.Object3D, w: string, parts: Part[], pos: V3 = [0, 0, 0], sh = 3, mat: THREE.Material = MAT) {
  const m = new THREE.Mesh(bake(parts), mat);
  m.position.set(...pos);
  m.castShadow = !!(sh & 1);
  m.receiveShadow = !!(sh & 2);
  if (w) m.userData.w = w;
  parent.add(m);
  return m;
}

export function grp(parent: THREE.Object3D, x = 0, y = 0, z = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  return g;
}

/** Gộp mọi mesh tĩnh dưới root theo mã từ và kiểu bóng, để giảm số lần vẽ. */
export function merge(root: THREE.Group, mat: THREE.Material) {
  root.updateMatrixWorld(true);
  const inv = root.matrixWorld.clone().invert();
  const sets = new Map<string, THREE.Mesh[]>();
  const old: THREE.Mesh[] = [];
  root.traverse((o) => {
    if (!(o instanceof THREE.Mesh) || o.userData.keep) return;
    const key = `${o.userData.w ?? ""}|${o.castShadow}|${o.receiveShadow}`;
    sets.set(key, [...(sets.get(key) ?? []), o]);
    old.push(o);
  });
  for (const ms of sets.values()) {
    const n = ms.reduce((a, m) => a + m.geometry.attributes.position.count, 0);
    const out = new THREE.BufferGeometry();
    for (const name of ["position", "normal", "color"]) {
      const arr = new Float32Array(n * 3);
      let o = 0;
      for (const m of ms) {
        const a = m.geometry.attributes[name].clone() as THREE.BufferAttribute;
        const mx = inv.clone().multiply(m.matrixWorld);
        if (name === "position") a.applyMatrix4(mx);
        if (name === "normal") a.applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(mx));
        arr.set(a.array as Float32Array, o);
        o += a.array.length;
      }
      out.setAttribute(name, new THREE.BufferAttribute(arr, 3));
    }
    const m = new THREE.Mesh(out, mat);
    m.castShadow = ms[0].castShadow;
    m.receiveShadow = ms[0].receiveShadow;
    m.userData = { ...ms[0].userData };
    root.add(m);
  }
  old.forEach((m) => { m.removeFromParent(); m.geometry.dispose(); });
}

/** Vẽ một tấm ảnh nhỏ bằng canvas để dán lên mặt phẳng. */
export function canvasTex(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
