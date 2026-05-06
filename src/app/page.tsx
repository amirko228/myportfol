'use client';

import { useState } from 'react';
import { Preloader } from '@/components/Preloader';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Works } from '@/components/sections/Works';
import { Skills } from '@/components/sections/Skills';
import { Playground } from '@/components/sections/Playground';
import { Contact } from '@/components/sections/Contact';

export default function HomePage() {
  // Hero-сцена тяжёлая (Three.js + шейдер). Монтируем её только после прелоадера —
  // иначе прелоадер лагает из-за параллельной инициализации WebGL.
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <Hero ready={loaded} />
      <About />
      <Works />
      <Skills />
      <Playground />
      <Contact />
    </>
  );
}
