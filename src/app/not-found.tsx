'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { simplexNoise3D } from '@/shaders/noise.glsl';
import { useCursor } from '@/context/CursorContext';

/**
 * 404 — собственная мини-арт-страница: глитчующий шейдер на фоне
 * + гигантская "404" с RGB shift в шейдере. Никакого "Страница не найдена,
 * вернитесь на главную".
 */
export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { setCursor, resetCursor } = useCursor();

  useEffect(() => {
    const canvas = canvasRef.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1);

    const uniforms = {
      uTime:       { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec2 uResolution;
        varying vec2 vUv;
        ${simplexNoise3D}

        void main() {
          vec2 uv = vUv;
          uv.x *= uResolution.x / uResolution.y;

          // Полосы глитча
          float band = step(0.97, fract(uv.y * 30.0 + uTime * 1.5));

          float n = snoise(vec3(uv * 2.5, uTime * 0.3));
          float v = smoothstep(-0.4, 0.6, n);

          vec3 col = mix(vec3(0.04), vec3(0.95, 0.94, 0.92), v * 0.4);
          col = mix(col, vec3(0.9, 0.23, 0.12), band * v);

          gl_FragColor = vec4(col, 1.0);
        }
      `,
      uniforms,
    });

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    scene.add(mesh);

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      uniforms.uResolution.value.set(r.width, r.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let raf = 0; let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      uniforms.uTime.value += dt;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mat.dispose(); mesh.geometry.dispose(); renderer.dispose();
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 -z-10 h-full w-full" />

      <div className="relative z-10 grid min-h-screen place-items-center px-6">
        <div className="text-center">
          <div className="font-mono text-xs uppercase tracking-[0.22em] text-bone/70 mb-6">
            [ ошибка · 404 ]
          </div>
          <h1 className="font-display text-mega leading-none tracking-tightest text-bone">
            <span className="italic text-acid">Не</span><br/>
            нашли.
          </h1>
          <p className="mt-8 max-w-[40ch] mx-auto text-bone/80 leading-relaxed">
            Эта страница либо не родилась, либо ушла в портфолио соседа. Бывает.
          </p>
          <Link
            href="/"
            onMouseEnter={() => setCursor('hover-link')}
            onMouseLeave={resetCursor}
            className="link-underline mt-10 inline-block font-mono text-xs uppercase tracking-[0.22em] text-bone"
          >
            ← на главную
          </Link>
        </div>
      </div>
    </main>
  );
}
