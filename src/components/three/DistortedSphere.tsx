'use client';

import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { distortedSphereVertex, distortedSphereFragment } from '@/shaders/distortedSphere';
import { lerp } from '@/lib/utils';

interface Props {
  /** Сила displacement (0..1) */
  displace?: number;
  /** Цвет фона (берётся из темы) */
  colorA?: string;
  /** Акцентный цвет */
  colorB?: string;
}

export function DistortedSphere({
  displace = 0.55,
  colorA = '#0A0A0A',
  colorB = '#E63A1F',
}: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef  = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  // Внутренние "цели" мыши и скролла, к которым лерпим — чтобы не было дёргано
  const target = useRef({ mouse: new THREE.Vector2(0, 0), scroll: 0 });
  const current = useRef({ mouse: new THREE.Vector2(0, 0), scroll: 0 });

  const uniforms = useMemo(
    () => ({
      uTime:     { value: 0 },
      uScroll:   { value: 0 },
      uMouse:    { value: new THREE.Vector2(0, 0) },
      uDisplace: { value: displace },
      uColorA:   { value: new THREE.Color(colorA) },
      uColorB:   { value: new THREE.Color(colorB) },
    }),
    [], // создаём один раз, потом мутируем .value
  );

  // Обновляем цвета при смене темы извне
  if (matRef.current) {
    matRef.current.uniforms.uColorA.value.set(colorA);
    matRef.current.uniforms.uColorB.value.set(colorB);
    matRef.current.uniforms.uDisplace.value = displace;
  }

  // Глобальный pointermove + scroll слушатели — чтобы реагировать даже за пределами canvas
  useMemo(() => {
    if (typeof window === 'undefined') return;
    const onMove = (e: PointerEvent) => {
      target.current.mouse.set(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1),
      );
    };
    const onScroll = () => {
      target.current.scroll = window.scrollY / Math.max(window.innerHeight, 1);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useFrame((_, dt) => {
    if (!matRef.current || !meshRef.current) return;
    const u = matRef.current.uniforms;

    // Лерпим текущие значения к таргетам — мягкое преследование
    const k = Math.min(1, dt * 6);
    current.current.mouse.x  = lerp(current.current.mouse.x,  target.current.mouse.x,  k);
    current.current.mouse.y  = lerp(current.current.mouse.y,  target.current.mouse.y,  k);
    current.current.scroll   = lerp(current.current.scroll,   target.current.scroll,   k);

    u.uTime.value   += dt;
    u.uMouse.value.copy(current.current.mouse);
    u.uScroll.value = current.current.scroll;

    // Лёгкое автовращение — сцена не "мертвеет" даже без курсора
    meshRef.current.rotation.y += dt * 0.08;
    meshRef.current.rotation.x  = current.current.mouse.y * 0.2;
  });

  // Подбираем число сегментов под размер экрана: на больших — детальнее
  const segments = useMemo(() => {
    const px = Math.max(size.width, size.height);
    if (px > 1800) return 192;
    if (px > 1200) return 144;
    return 96;
  }, [size.width, size.height]);

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.4, segments / 16]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={distortedSphereVertex}
        fragmentShader={distortedSphereFragment}
        uniforms={uniforms}
      />
    </mesh>
  );
}
