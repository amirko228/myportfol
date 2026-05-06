'use client';

import { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { CursorProvider } from '@/context/CursorContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { LenisRunner } from './LenisRunner';

/**
 * Safety cleanup: при каждом изменении маршрута снимаем случайные локи
 * на body. Если какая-то модалка / мобильное меню не успели аккуратно
 * закрыться — body не должен остаться "замороженным".
 */
function ScrollLockGuard() {
  const pathname = usePathname();
  useEffect(() => {
    const body = document.body;
    body.style.overflow = '';
    body.style.position = '';
    body.style.top = '';
    body.style.left = '';
    body.style.right = '';
    body.style.width = '';
  }, [pathname]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <CursorProvider>
        <ScrollLockGuard />
        <LenisRunner />
        {children}
      </CursorProvider>
    </ThemeProvider>
  );
}
