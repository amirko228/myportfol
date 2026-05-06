'use client';

import { useTheme } from '@/context/ThemeContext';
import { useCursor } from '@/context/CursorContext';
import { motion } from 'framer-motion';
import { useMagnetic } from '@/hooks/useMagnetic';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { setCursor, resetCursor } = useCursor();
  const ref = useMagnetic<HTMLButtonElement>(0.3);

  return (
    <button
      ref={ref}
      onClick={toggle}
      onMouseEnter={() => setCursor('hover-link')}
      onMouseLeave={resetCursor}
      aria-label={theme === 'dark' ? 'Переключить на светлую тему' : 'Переключить на тёмную тему'}
      className="magnetic-target relative grid h-10 w-10 place-items-center"
    >
      {/* Морф-иконка: круг превращается в полумесяц через clipPath */}
      <motion.div
        className="relative h-4 w-4"
        animate={{ rotate: theme === 'dark' ? 0 : 180 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.div
          className="absolute inset-0 rounded-full bg-current"
          animate={{
            // smooth морф между sun и moon: маска сдвигается
            clipPath:
              theme === 'dark'
                ? 'circle(50% at 70% 30%)'
                : 'circle(50% at 50% 50%)',
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </motion.div>
    </button>
  );
}
