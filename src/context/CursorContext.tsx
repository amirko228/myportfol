'use client';

import { createContext, useContext, ReactNode } from 'react';

// Кастомный курсор удалён по решению владельца сайта.
// Контекст оставлен заглушкой, чтобы не переписывать компоненты,
// в которых вызывается setCursor / resetCursor — они теперь no-op.

export type CursorVariant =
  | 'default'
  | 'hover-link'
  | 'hover-image'
  | 'hover-text'
  | 'hover-view'
  | 'hover-drag';

interface CursorCtx {
  variant: CursorVariant;
  label?: string;
  setCursor: (v: CursorVariant, label?: string) => void;
  resetCursor: () => void;
}

const noop = () => {};

const Ctx = createContext<CursorCtx>({
  variant: 'default',
  setCursor: noop,
  resetCursor: noop,
});

export function CursorProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={{ variant: 'default', setCursor: noop, resetCursor: noop }}>{children}</Ctx.Provider>;
}

export function useCursor() {
  return useContext(Ctx);
}
