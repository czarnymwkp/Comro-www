'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="#F47521">
<path d="M5 10H31Q44 10 54 18L94 50 54 82Q44 90 31 90H5V73H30Q37 73 43 68L66 50 43 32Q37 27 30 27H5Z"/>
<path d="M5 42H34L45 50 34 58H5Z"/></g></svg>`;

export default function LogoScene({ fixed = false }) {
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
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 100);
    const fitZ = () => (fixed ? 8.5 : 9 * Math.max(1, Math.min(1.7, 640 / w)));
    camera.position.set(0, 0, fitZ());

    scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(3, 4, 6);
    scene.add(key);
    const rim = new THREE.PointLight(0xf47521, 30, 20);
    rim.position.set(-4, -2, 3);
    scene.add(rim);

    // Znak Comro wyciągnięty w 3D
    const data = new SVGLoader().parse(MARK);
    const material = new THREE.MeshStandardMaterial({ color: 0xf47521, metalness: 0.35, roughness: 0.28 });
    const logo = new THREE.Group();
    data.paths.forEach((p) => {
      SVGLoader.createShapes(p).forEach((shape) => {
        const geo = new THREE.ExtrudeGeometry(shape, { depth: 14, bevelEnabled: true, bevelThickness: 2, bevelSize: 1.2, bevelSegments: 4 });
        logo.add(new THREE.Mesh(geo, material));
      });
    });
    const box = new THREE.Box3().setFromObject(logo);
    const c = box.getCenter(new THREE.Vector3());
    logo.children.forEach((m) => m.geometry.translate(-c.x, -c.y, -c.z));
    logo.scale.set(0.034, -0.034, 0.034); // SVG ma oś Y w dół
    const pivot = new THREE.Group();
    pivot.add(logo);
    scene.add(pivot);

    // Strumienie danych wpadające w znak: wiele kanałów, jeden kierunek
    const N = 900;
    const pos = new Float32Array(N * 3);
    const seed = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      seed[i * 3] = Math.random();
      seed[i * 3 + 1] = (Math.random() - 0.5) * 2;
      seed[i * 3 + 2] = (Math.random() - 0.5) * 2;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xf8a26b, size: 0.045, transparent: true, opacity: 0.85, depthWrite: false }));
    scene.add(pts);

    let mx = 0, my = 0;
    const onMove = (e) => {
      const t = e.touches ? e.touches[0] : e;
      mx = (t.clientX / window.innerWidth - 0.5) * 2;
      my = (t.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });

    const onResize = () => {
      w = el.clientWidth; h = el.clientHeight;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.position.z = fitZ();
      camera.updateProjectionMatrix();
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
      const t = clock.getElapsedTime();
      const speed = reduce ? 0 : 1;
      // wejście: znak wlatuje i obraca się do pozycji
      const intro = Math.min(t / 1.8, 1);
      const ease = 1 - Math.pow(1 - intro, 3);
      pivot.position.z = -6 * (1 - ease);
      pivot.rotation.y = (1 - ease) * Math.PI * 1.5 + Math.sin(t * 0.6 * speed) * 0.35 + mx * 0.3;
      pivot.rotation.x = Math.sin(t * 0.4 * speed) * 0.12 + my * 0.2;
      pivot.position.y = Math.sin(t * 1.1 * speed) * 0.08;

      for (let i = 0; i < N; i++) {
        const s = seed[i * 3];
        const p = (s + t * 0.12 * speed) % 1; // postęp 0..1 z lewej do znaku
        const spread = Math.pow(1 - p, 1.6);
        pos[i * 3] = -7 + p * 7.2;
        pos[i * 3 + 1] = seed[i * 3 + 1] * 3.2 * spread;
        pos[i * 3 + 2] = seed[i * 3 + 2] * 2 * spread - 0.5;
      }
      pg.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mount} className="absolute inset-0" aria-hidden="true" />;
}
