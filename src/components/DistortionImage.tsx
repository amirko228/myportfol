'use client';

import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import Image from 'next/image';
import { useCursor } from '@/context/CursorContext';
import { imageDistortionVertex, imageDistortionFragment } from '@/shaders/imageDistortion';
import { lerp, cn } from '@/lib/utils';

interface Props {
  src: string;
  alt: string;
  className?: string;
  /** label для курсора при ховере */
  cursorLabel?: string;
  /** на сколько сильно искажать (0..1) */
  intensity?: number;
  priority?: boolean;
}

/**
 * Изображение с GLSL hover-distortion поверх. Реализовано как пара слоёв:
 * 1) <Image> в обычном next/image (для SSR, SEO, lazy)
 * 2) <canvas> с three.js, который рисует тот же src через шейдер.
 *
 * Канвас включается только когда ховерим, иначе чистый <Image> — никаких
 * пустых GPU-затрат, и SSR работает.
 */
export function DistortionImage({
  src, alt, className, cursorLabel = 'view', intensity = 1, priority,
}: Props) {
  const wrapRef   = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { setCursor, resetCursor } = useCursor();

  // Внутренние таргеты. Хранятся в ref, чтобы не триггерить ререндер.
  const state = useRef({
    mouse:    new THREE.Vector2(0.5, 0.5),
    mouseT:   new THREE.Vector2(0.5, 0.5),
    hover:    0,
    hoverT:   0,
  });

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return; // оставляем чистую картинку

    // Three.js setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      premultipliedAlpha: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene  = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-0.5, 0.5, 0.5, -0.5, 0, 1);

    const tex = new THREE.TextureLoader().load(src);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;

    const uniforms = {
      uTexture:    { value: tex },
      uMouse:      { value: new THREE.Vector2(0.5, 0.5) },
      uHover:      { value: 0 },
      uTime:       { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: imageDistortionVertex,
      fragmentShader: imageDistortionFragment,
      uniforms,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
    scene.add(mesh);

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      renderer.setSize(r.width, r.height, false);
      uniforms.uResolution.value.set(r.width, r.height);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    // Pointer
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      state.current.mouseT.set(
        (e.clientX - r.left) / r.width,
        1 - (e.clientY - r.top) / r.height, // V инвертируем под uv
      );
    };
    const onEnter = () => {
      state.current.hoverT = intensity;
      setCursor('hover-image', cursorLabel);
    };
    const onLeave = () => {
      state.current.hoverT = 0;
      resetCursor();
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      const k = Math.min(1, dt * 6);
      state.current.mouse.x = lerp(state.current.mouse.x, state.current.mouseT.x, k);
      state.current.mouse.y = lerp(state.current.mouse.y, state.current.mouseT.y, k);
      state.current.hover   = lerp(state.current.hover,   state.current.hoverT,   k);

      uniforms.uMouse.value.copy(state.current.mouse);
      uniforms.uHover.value = state.current.hover;
      uniforms.uTime.value += dt;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
      tex.dispose();
      mat.dispose();
      mesh.geometry.dispose();
      renderer.dispose();
    };
  }, [src, intensity, cursorLabel, setCursor, resetCursor]);

  return (
    <div
      ref={wrapRef}
      className={cn('relative overflow-hidden', className)}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 60vw"
        className="object-cover"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full pointer-events-none"
        aria-hidden
      />
    </div>
  );
}
