'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Глобальный page-transition: при смене pathname закрывает экран
 * вертикальной шторкой акцентного цвета, потом открывает.
 *
 * Это компромисс между "morph" из ТЗ (который требует FLIP-анимаций
 * с привязкой к конкретному элементу-источнику) и реалистичной DX.
 * Реальный morph между списком работ и кейсом легче делать через
 * shared element transitions из Next.js + view-transitions API,
 * но пока эта фича за флагом — оставляем красивый занавес.
 */
export function PageTransition() {
  const pathname = usePathname();
  const [animKey, setAnimKey] = useState(pathname);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    if (pathname !== animKey) {
      setShowOverlay(true);
      const t = setTimeout(() => {
        setAnimKey(pathname);
        setShowOverlay(false);
      }, 700);
      return () => clearTimeout(t);
    }
  }, [pathname, animKey]);

  return (
    <AnimatePresence>
      {showOverlay && (
        <motion.div
          key={pathname}
          className="fixed inset-0 z-[9998] pointer-events-none"
          initial={{ clipPath: 'inset(100% 0 0 0)' }}
          animate={{ clipPath: 'inset(0% 0 0 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
          style={{ background: '#E63A1F' }}
        >
          <div className="absolute bottom-6 left-6 font-mono text-xs uppercase tracking-[0.22em] text-bone">
            переход…
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
