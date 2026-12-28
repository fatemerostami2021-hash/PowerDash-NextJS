"use client";
import { useEffect, useRef } from "react";

export default function Orb() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    let dead = false, stop = () => {};
    (async () => {
      const [T, { gsap }, { RoomEnvironment }] = await Promise.all([import("three"), import("gsap"), import("three/examples/jsm/environments/RoomEnvironment.js")]);
      if (dead) return;
      let gl: InstanceType<typeof T.WebGLRenderer>;
      try { gl = new T.WebGLRenderer({ antialias: true, alpha: true }); } catch { return; }
      gl.setPixelRatio(Math.min(devicePixelRatio, 2));
      gl.toneMapping = T.ACESFilmicToneMapping;
      el.appendChild(gl.domElement);
      const scene = new T.Scene(), cam = new T.PerspectiveCamera(35, 1, 0.1, 50), orb = new T.Group();
      cam.position.z = 8;
      const pm = new T.PMREMGenerator(gl);
      scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      const gold = new T.MeshStandardMaterial({ color: 0xd9a441, metalness: 1, roughness: 0.18 });
      const glass = new T.MeshPhysicalMaterial({ color: 0x7fa8d8, metalness: 0.2, roughness: 0, transparent: true, opacity: 0.12, clearcoat: 1, depthWrite: false });
      orb.add(new T.Mesh(new T.SphereGeometry(1.25, 48, 48), glass));
      const core = new T.Mesh(new T.SphereGeometry(0.16, 24, 24), gold); core.position.y = 2.2; orb.add(core);
      orb.add(new T.LineSegments(new T.WireframeGeometry(new T.IcosahedronGeometry(1.1, 2)), new T.LineBasicMaterial({ color: 0xd9a441, transparent: true, opacity: 0.9 })));
      const bead = new T.SphereGeometry(0.09, 16, 16);
      const rings = [1.45, 1.6, 1.75, 1.9, 2.05, 2.15].map((r, i) => {
        const ring = new T.Group();
        ring.add(new T.Mesh(new T.TorusGeometry(r, 0.035, 12, 128), gold), new T.Mesh(new T.TorusGeometry(r - 0.09, 0.012, 8, 128), gold));
        for (let k = 0; k < 3; k++) { const b = new T.Mesh(bead, gold), a = (k * Math.PI * 2) / 3 + i; b.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); ring.add(b); }
        ring.rotation.set(i * 0.8 + 0.4, i * 0.6, 0); orb.add(ring); return ring;
      });
      const pts = new Float32Array(600).map(() => (Math.random() - 0.5) * 5.5);
      const dust = new T.Points(new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(pts, 3)), new T.PointsMaterial({ color: 0xffc95c, size: 0.025 }));
      scene.add(orb, dust);
      const size = () => { const w = el.clientWidth || 300; gl.setSize(w, w); };
      size(); addEventListener("resize", size);
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const intro = gsap.from(orb.scale, { x: 0, y: 0, z: 0, duration: still ? 0 : 1.6, ease: "elastic.out(1, 0.7)" });
      gl.setAnimationLoop((ms) => {
        const t = still ? 0 : ms / 1000;
        orb.rotation.y = t * 0.25; orb.position.y = Math.sin(t) * 0.08; dust.rotation.y = -t * 0.05;
        rings.forEach((r, i) => { r.rotation.x = i * 0.8 + 0.4 + t * (0.15 + i * 0.05); r.rotation.z = t * (i % 2 ? -0.2 : 0.2); });
        gl.render(scene, cam);
      });
      stop = () => { intro.kill(); removeEventListener("resize", size); gl.setAnimationLoop(null); pm.dispose(); gl.dispose(); gl.domElement.remove(); };
    })();
    return () => { dead = true; stop(); };
  }, []);
  return <div ref={box} className="orb" aria-hidden="true" />;
}
