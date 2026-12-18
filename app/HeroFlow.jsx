'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// Tło hero: kanały sprzedaży (strumienie) zbiegające się w jeden punkt po prawej
export default function HeroFlow() {
  const mount = useRef(null);
  useEffect(() => {
    const el = mount.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = el.clientWidth, h = el.clientHeight;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
    camera.position.set(0, 0, 10);

    const LINES = 7, PER = 160;
    const target = new THREE.Vector3(5.5, -0.2, 0);
    const curves = [];
    for (let i = 0; i < LINES; i++) {
      const y = -3.6 + (i / (LINES - 1)) * 7.2;
      curves.push(new THREE.CubicBezierCurve3(
        new THREE.Vector3(-11, y * 1.2, -2 + Math.random() * 2),
        new THREE.Vector3(-3, y, 0),
        new THREE.Vector3(2, y * 0.25, 0),
        target,
      ));
    }
    // cienkie linie kanałów
    const lineMat = new THREE.LineBasicMaterial({ color: 0xf47521, transparent: true, opacity: 0.12 });
    curves.forEach((c) => scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(c.getPoints(80)), lineMat)));

    // pakiety danych płynące po liniach
    const N = LINES * PER;
    const pos = new Float32Array(N * 3);
    const off = new Float32Array(N);
    for (let i = 0; i < N; i++) off[i] = Math.random();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const dot = document.createElement('canvas'); dot.width = dot.height = 32;
    const cx = dot.getContext('2d'); const gr = cx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); cx.fillStyle = gr; cx.fillRect(0, 0, 32, 32);
    const pts = new THREE.Points(g, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(dot), color: 0xf8a26b, size: 0.09, transparent: true, opacity: 0.8, depthWrite: false }));
    scene.add(pts);

    // pulsujący punkt zbiegu
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.12, 24, 24), new THREE.MeshBasicMaterial({ color: 0xf47521 }));
    core.position.copy(target);
    scene.add(core);

    const v = new THREE.Vector3();
    const onResize = () => {
      w = el.clientWidth; h = el.clientHeight;
      renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);
    const clock = new THREE.Clock();
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = clock.getElapsedTime() * (reduce ? 0 : 1);
      for (let i = 0; i < N; i++) {
        const c = curves[i % LINES];
        c.getPoint((off[i] + t * 0.06) % 1, v);
        pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
      }
      g.attributes.position.needsUpdate = true;
      core.scale.setScalar(1 + Math.sin(t * 3) * 0.25);
      scene.rotation.y = Math.sin(t * 0.15) * 0.08;
      renderer.render(scene, camera);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);
  return <div ref={mount} className="pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />;
}
