import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { between, clamp, cn, lerp } from "@/lib/utils";

/** One unit is 100 mm, so every pack is drawn in its true proportions. */
const HIGH = 2.55;
const DEEP = 4.35;
const LID = 0.26;
const TAPER = 0.07; // the case is a little narrower at the foot

function roundedRect(w, d, r) {
  const s = new THREE.Shape();
  const x = w / 2;
  const y = d / 2;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r);
  s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y);
  s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r);
  s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
}
/** A slab lying flat, from y = 0 up to `h`. */
const slab = (shape, h, bevel = 0) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth: h - bevel * 2, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 8 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  return g;
};
const taper = (g, h) => {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const k = 1 - TAPER * (1 - p.getY(i) / h);
    p.setX(i, p.getX(i) * (1 - (1 - k) * 0.55));
    p.setZ(i, p.getZ(i) * k);
  }
  g.computeVertexNormals();
  return g;
};

function softShadow() {
  const c = Object.assign(document.createElement("canvas"), { width: 256, height: 256 });
  const x = c.getContext("2d");
  const g = x.createRadialGradient(128, 128, 10, 128, 128, 128);
  g.addColorStop(0, "rgba(0,0,0,.75)");
  g.addColorStop(0.5, "rgba(0,0,0,.35)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}
/** The name strip on the lid. */
function nameStrip() {
  const c = Object.assign(document.createElement("canvas"), { width: 1024, height: 256 });
  const x = c.getContext("2d");
  x.fillStyle = "#0b1622";
  x.fillRect(0, 0, 1024, 256);
  x.strokeStyle = "#1c8ea0";
  x.lineWidth = 6;
  x.strokeRect(14, 14, 996, 228);
  x.font = "600 132px 'Montserrat Variable', Arial";
  x.textBaseline = "middle";
  const w = x.measureText("My").width;
  const all = x.measureText("MyPower").width;
  x.fillStyle = "#fff";
  x.fillText("My", 512 - all / 2, 132);
  x.fillStyle = "#23b6c8";
  x.fillText("Power", 512 - all / 2 + w, 132);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function build(pack, label) {
  const L = pack.len / 100;
  const std = (color, roughness, metalness = 0, more) => new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  const m = {
    black: std("#15181b", 0.55, 0.15),
    inside: std("#0c0e10", 0.9, 0, { side: THREE.DoubleSide }),
    blue: new THREE.MeshPhysicalMaterial({ color: "#0a8fe6", roughness: 0.46, metalness: 0, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
    steel: std("#aab4bb", 0.3, 1),
    rubber: std("#17191b", 0.75),
    red: std("#c8202b", 0.4),
    white: std("#e9ecee", 0.45),
    copper: std("#d38a52", 0.3, 0.95),
    board: std("#0e4a3c", 0.55, 0.1),
    chip: std("#0b0d0f", 0.4),
  };
  const add = (parent, geometry, material, x = 0, y = 0, z = 0) => {
    const o = new THREE.Mesh(geometry, material);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  };
  const root = new THREE.Group();

  // The case: four walls and a floor, so it is really hollow.
  const h = HIGH - LID;
  const outer = roundedRect(L - 0.12, DEEP - 0.12, 0.16);
  outer.holes.push(new THREE.Path(roundedRect(L - 0.34, DEEP - 0.34, 0.1).getPoints(8)));
  const body = new THREE.Group();
  add(body, taper(slab(outer, h), h), m.black);
  const floor = slab(roundedRect(L - 0.14, DEEP - 0.14, 0.16), 0.08);
  floor.scale(1 - TAPER * 0.55, 1, 1 - TAPER);
  add(body, floor, m.inside, 0, 0.005);
  const texture = new THREE.TextureLoader().load(label);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  const lw = Math.min(L * 0.62, 5.6);
  const mid = (DEEP - 0.12) / 2;
  for (const side of [1, -1]) {
    const face = add(body, new THREE.PlaneGeometry(lw, lw * 0.3125), std("#ffffff", 0.42, 0, { map: texture }), 0, h * 0.5, side * (mid * (1 - TAPER / 2) + 0.012));
    face.rotation.set(Math.atan((mid * TAPER) / h) * side, side > 0 ? 0 : Math.PI, 0);
  }
  root.add(body);

  // The lid with its handles, terminals and screws.
  const lid = new THREE.Group();
  add(lid, slab(roundedRect(L - 0.08, DEEP - 0.08, 0.16), LID, 0.04), m.blue);
  const top = LID;
  for (const side of [-1, 1]) {
    const x = side * L * 0.29;
    add(lid, new RoundedBoxGeometry(0.95, 0.06, 2, 2, 0.03), m.steel, x, top + 0.03);
    for (const z of [-0.72, 0.72]) add(lid, new RoundedBoxGeometry(0.34, 0.34, 0.12, 2, 0.04), m.steel, x, top + 0.2, z);
    const grip = add(lid, new THREE.CapsuleGeometry(0.15, 1.26, 6, 16), m.rubber, x, top + 0.4);
    grip.rotation.x = Math.PI / 2;
    for (const dx of [-0.36, 0.36]) for (const z of [-0.85, 0.85]) add(lid, new THREE.CylinderGeometry(0.045, 0.045, 0.05, 12), m.rubber, x + dx, top + 0.07, z);
  }
  const strip = add(lid, new THREE.PlaneGeometry(DEEP * 0.82, 0.86), std("#ffffff", 0.4, 0, { map: nameStrip() }), -L / 2 + 0.62, top + 0.004);
  strip.rotation.set(-Math.PI / 2, 0, Math.PI / 2);
  const end = L / 2 - 0.42;
  for (const [material, z, r, tall] of [[m.red, -1.55, 0.19, 0.3], [m.white, -0.98, 0.2, 0.32], [m.white, -0.42, 0.2, 0.32]]) {
    add(lid, new THREE.CylinderGeometry(r + 0.05, r + 0.07, 0.08, 28), m.white, end, top + 0.04, z);
    add(lid, new THREE.CylinderGeometry(r * 0.86, r, tall, 28), material, end, top + tall / 2 + 0.06, z);
  }
  for (const [z, r] of [[0.35, 0.2], [1.2, 0.3]]) {
    add(lid, new THREE.CylinderGeometry(r, r + 0.03, 0.16, 28), m.rubber, end, top + 0.08, z);
    add(lid, new THREE.CylinderGeometry(r * 0.5, r * 0.5, 0.2, 20), m.steel, end, top + 0.1, z);
  }
  for (let i = 0; i < 7; i++) {
    for (const side of [1, -1]) {
      const s = add(lid, new THREE.CylinderGeometry(0.055, 0.055, 0.05, 14), m.steel, lerp(-L / 2 + 0.4, L / 2 - 0.4, i / 6), LID / 2, side * (DEEP / 2 - 0.02));
      s.rotation.x = Math.PI / 2;
    }
  }
  lid.position.y = h;
  root.add(lid);

  // Two rows of cells, joined by copper bars. 16 or 20 of them, as in the real pack.
  const cells = new THREE.Group();
  const row = pack.cells / 2;
  const step = (L - 1.75) / row;
  const thick = Math.min(step - 0.035, 0.74);
  const caseShape = new RoundedBoxGeometry(thick, 1.86, 1.74, 3, 0.05);
  const capShape = new RoundedBoxGeometry(thick * 0.96, 0.05, 1.7, 2, 0.02);
  const poleShape = new THREE.CylinderGeometry(0.1, 0.1, 0.1, 16);
  const each = [];
  for (let i = 0; i < pack.cells; i++) {
    const r = i % 2;
    const k = Math.floor(i / 2);
    const g = new THREE.Group();
    const skin = new THREE.MeshStandardMaterial({ color: "#1d5f8c", roughness: 0.38, metalness: 0.45, emissive: "#0fb4c9", emissiveIntensity: 0 });
    add(g, caseShape, skin, 0, 0.93);
    add(g, capShape, m.steel, 0, 1.87);
    for (const z of [-0.52, 0.52]) add(g, poleShape, m.steel, 0, 1.93, z);
    g.position.set(-L / 2 + 0.42 + step * (k + 0.5), 0.1, r ? 0.93 : -0.93);
    g.userData = { skin, order: r ? pack.cells - 1 - k : k };
    if (k < row - 1) add(g, new RoundedBoxGeometry(step + 0.2, 0.05, 0.26, 2, 0.02), m.copper, step / 2, 1.99, k % 2 ? 0.52 : -0.52);
    each.push(g);
    cells.add(g);
  }
  root.add(cells);

  // The management board stands in the space at the end, wired to the cells.
  const bms = new THREE.Group();
  add(bms, new RoundedBoxGeometry(0.1, 1.7, 3, 2, 0.02), m.board, 0, 0.95);
  for (let i = 0; i < 9; i++) add(bms, new THREE.BoxGeometry(0.24, 1.05, 0.05), m.steel, 0.2, 1.1, -1.25 + i * 0.16);
  for (const [y, z, a, c] of [[1.35, 0.55, 0.5, 0.5], [0.6, 0.6, 0.3, 0.42], [1.3, 1.15, 0.28, 0.28], [0.7, 1.15, 0.4, 0.24]]) add(bms, new THREE.BoxGeometry(0.1, a, c), m.chip, 0.09, y, z);
  for (let i = 0; i < 10; i++) add(bms, new THREE.BoxGeometry(0.09, 0.08, 0.1), i % 3 ? m.white : m.red, 0.08, 0.24, -1.2 + i * 0.2);
  bms.position.set(L / 2 - 0.86, 0.1, 0);
  root.add(bms);

  return { root, body, lid, cells, each, bms, L, h };
}

/**
 * A MyPower pack in 3D. `state()` is read on every frame and returns { open, lift, charge, yaw }, each from 0 to 1 except yaw.
 * With `drag` the visitor can turn it. When 3D is not available the photo is shown.
 */
export default function Battery3D({ pack, state, drag = false, className, label }) {
  const box = useRef(null);
  const read = useRef(state);
  read.current = state;
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      setFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.className = "absolute inset-0 size-full";
    el.append(renderer.domElement);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = pmrem.fromScene(new RoomEnvironment(), 0.03);
    scene.environment = room.texture;
    scene.environmentIntensity = 0.42;
    const key = new THREE.DirectionalLight("#ffffff", 1.7);
    key.position.set(-5, 9, 8);
    const rim = new THREE.DirectionalLight("#5fd4e4", 1.8);
    rim.position.set(7, 4, -8);
    scene.add(key, rim);
    const model = build(pack, pack.photo.label);
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(model.L * 1.5, DEEP * 2), new THREE.MeshBasicMaterial({ map: softShadow(), transparent: true, depthWrite: false }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.02;
    model.root.add(shadow);
    scene.add(model.root);
    const camera = new THREE.PerspectiveCamera(26, 1, 0.5, 120);

    let turn = 0; // what the visitor added by dragging
    let speed = 0;
    let held = null;
    let seen = true;
    let frame;
    const now = { open: 0, lift: 0, charge: 0, yaw: null };
    const size = () => {
      const { clientWidth: w, clientHeight: hh } = el;
      if (!w || !hh) return;
      renderer.setSize(w, hh, false);
      camera.aspect = w / hh;
      camera.updateProjectionMatrix();
    };
    const draw = () => {
      frame = requestAnimationFrame(draw);
      if (!seen) return;
      const want = { open: 0, lift: 0, charge: 0, yaw: -0.5, ...read.current?.() };
      now.yaw ??= want.yaw;
      for (const k of Object.keys(now)) now[k] += (want[k] - now[k]) * 0.11;
      if (!held) {
        turn += speed;
        speed *= 0.93;
      }
      const { open, lift, charge } = now;
      model.root.rotation.y = now.yaw + turn;
      model.lid.position.y = model.h + open * 3.1 + lift * 1.5;
      model.bms.rotation.y = -1.15 * open * (1 - lift); // its face turns to the reader, then it makes room for the cells
      model.bms.position.y = 0.1 + open * 2.35 + lift * 0.05;
      for (const g of model.each) {
        const k = between(lift, (g.userData.order / pack.cells) * 0.45, (g.userData.order / pack.cells) * 0.45 + 0.55);
        g.position.y = 0.1 + k * 2.4;
        g.userData.skin.emissiveIntensity = clamp(charge * pack.cells - g.userData.order) * 0.5;
      }
      // Step back as the pack opens, so all of it stays in view.
      const tall = 3.2 + open * 3.3 + lift * 1.5;
      const broad = Math.hypot(model.L * Math.cos(model.root.rotation.y), DEEP * Math.sin(model.root.rotation.y)) + 1.5;
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const away = Math.max((tall * 1.22) / 2 / half, broad / 2 / (half * camera.aspect)) + DEEP / 2;
      const middle = tall * 0.44;
      camera.position.set(0, middle + away * 0.36, away * 0.94);
      camera.lookAt(0, middle, 0);
      renderer.render(scene, camera);
    };
    const down = (e) => {
      held = e.clientX;
      speed = 0;
      el.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (held == null) return;
      speed = (e.clientX - held) * 0.0065;
      turn += speed;
      held = e.clientX;
    };
    const up = () => (held = null);
    const keys = (e) => {
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        speed = e.key === "ArrowLeft" ? -0.05 : 0.05;
      }
    };
    if (drag) {
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("keydown", keys);
    }
    const watchSize = new ResizeObserver(size);
    watchSize.observe(el);
    const watchView = new IntersectionObserver(([x]) => (seen = x.isIntersecting), { rootMargin: "120px" });
    watchView.observe(el);
    size();
    draw();
    return () => {
      cancelAnimationFrame(frame);
      watchSize.disconnect();
      watchView.disconnect();
      for (const [n, f] of [["pointerdown", down], ["pointermove", move], ["pointerup", up], ["pointercancel", up], ["keydown", keys]]) el.removeEventListener(n, f);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose();
      });
      room.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [pack, drag]);

  return (
    <div
      ref={box}
      role="img"
      aria-label={label}
      tabIndex={drag ? 0 : undefined}
      className={cn("relative select-none", drag && "cursor-grab touch-pan-y active:cursor-grabbing", className)}
    >
      {failed && <img src={pack.photo.src} alt="" className="absolute inset-0 size-full object-contain p-[8%]" />}
    </div>
  );
}
