'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense, useEffect, useState } from 'react';
import { DistortedSphere } from './DistortedSphere';
import { useTheme } from '@/context/ThemeContext';

/**
 * Hero Three.js сцена. Лежит за всем UI, pointer-events:none —
 * для интеракций используются глобальные слушатели окна внутри сферы.
 *
 * На мобилках сцена упрощается: меньше DPR, меньше displacement.
 */
export function HeroScene() {
  const { theme } = useTheme();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Three.js сцена монтируется только на устройствах с курсором (desktop/laptop).
    // На touch-устройствах: экономия батареи + устранение любого риска перехвата
    // touch-событий канвасом, ломающего вертикальный скролл страницы.
    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setEnabled(!isTouch);
  }, []);

  if (!enabled) return null;

  const colorA = theme === 'dark' ? '#0A0A0A' : '#F2F0EB';
  const colorB = '#E63A1F';

  return (
    <div className="absolute inset-0 -z-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        camera={{ position: [0, 0, 3.4], fov: 38 }}
        // events={null} отключает R3F event-handlers — никакого риска
        // перехвата pointer/touch-событий со страницы.
        events={undefined}
      >
        <Suspense fallback={null}>
          <DistortedSphere displace={0.55} colorA={colorA} colorB={colorB} />
        </Suspense>
      </Canvas>
    </div>
  );
}
