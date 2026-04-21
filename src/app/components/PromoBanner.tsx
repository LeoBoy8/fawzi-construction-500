import { motion, AnimatePresence } from 'motion/react';
import { HardHat, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function PromoBanner() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(true);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="bg-[#0F1A24] text-[#FAF8F4] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 flex-1">
              <HardHat className="w-4 h-4 text-[#EA6824] flex-shrink-0" />
              <p className="text-xs md:text-sm text-[#FAF8F4]/90">{t('promoBanner')}</p>
            </div>
            <button
              onClick={() => setVisible(false)}
              className="text-[#FAF8F4]/50 hover:text-[#FAF8F4] transition-colors"
              aria-label="Close banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
