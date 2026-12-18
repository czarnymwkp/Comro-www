'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

// „Mapa cen”: pole słupków (oferty na rynku), jeden pomarańczowy to Twoja oferta
export default function PriceField() {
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
    const camera = new THREE.PerspectiveCamera(26, w / h, 0.1, 100);
    camera.position.set(0, 10, 24);
    camera.lookAt(0, 3.4, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.7));
    const dir = new THREE.DirectionalLight(0xffffff, 1.8);
    dir.position.set(6, 10, 4);
    scene.add(dir);

    const COLS = 36, ROWS = 14, N = COLS * ROWS;
    const geo = new THREE.BoxGeometry(0.74, 1, 0.74);
    geo.translate(0, 0.5, 0);
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.15 }), N);
    const me = (ROWS - 6) * COLS + Math.floor(COLS * 0.6);
    const base = new THREE.Color(0x263545), alt = new THREE.Color(0x31445a), mine = new THREE.Color(0xf47521);
    for (let i = 0; i < N; i++) mesh.setColorAt(i, i === me ? mine : (i * 7) % 5 === 0 ? alt : base);
    scene.add(mesh);
    const glow = new THREE.PointLight(0xf47521, 14, 7);
    scene.add(glow);

    const d = new THREE.Object3D();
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
      const t = reduce ? 2 : clock.getElapsedTime();
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const x = c - COLS / 2 + 0.5, z = r - ROWS / 2 + 0.5;
          let hgt = 0.5 + (Math.sin(c * 0.55 + t * 0.7) + Math.cos(r * 0.8 - t * 0.5) + Math.sin((c + r) * 0.3 + t * 0.35) + 3) * 0.34;
          if (i === me) { hgt = hgt * 0.7 + 1.1; glow.position.set(x, hgt + 0.8, z + 0.6); }
          d.position.set(x, 0, z);
          d.scale.set(1, hgt, 1);
          d.updateMatrix();
          mesh.setMatrixAt(i, d.matrix);
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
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
  return <div ref={mount} className="absolute inset-0" aria-hidden="true" />;
}
