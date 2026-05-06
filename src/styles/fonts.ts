import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google';

// Display — берём Instrument Serif: близко по характеру к Migra/Editorial New (контрастный антиква).
// На реальном проде сюда подкладываются лицензионные PP Neue Montreal / Migra через @font-face.
export const fontDisplay = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

// Sans — Inter с переменной осью (пока не заменено на Neue Haas Grotesk).
// Inter поддерживает variable axis из коробки, чего достаточно для эффектов на ховере.
export const fontSans = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans',
  display: 'swap',
});

// Mono — для метаданных, координат, "now playing"
export const fontMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});
