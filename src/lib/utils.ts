import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Линейная интерполяция — пригодится в анимациях курсора, magnetic и т.д.
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// Маппинг диапазонов
export const map = (v: number, a1: number, b1: number, a2: number, b2: number) =>
  ((v - a1) * (b2 - a2)) / (b1 - a1) + a2;

export const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max);
