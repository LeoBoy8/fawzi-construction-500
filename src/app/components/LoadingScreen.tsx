import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LoadingScreenProps { onComplete: () => void; }

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const { language } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(onComplete, 1900);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-[#0F1A24] flex items-center justify-center"
    >
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'repeating-linear-gradient(45deg, #FAF8F4 0, #FAF8F4 1px, transparent 0, transparent 18px)',
      }} />

      <div className="relative flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="w-20 h-20 border-2 border-[#EA6824] flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-[#FAF8F4]" />
          </div>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
            style={{ originX: 0 }}
            className="absolute -bottom-3 left-0 right-0 h-0.5 bg-[#EA6824]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <div className="font-['Archivo'] font-black text-2xl tracking-[0.3em] text-white">
            {language === 'en' ? 'ASAS' : 'أساس'}
          </div>
          <div className="text-[#EA6824] text-[10px] tracking-[0.5em] uppercase mt-1">
            {language === 'en' ? 'Builders' : 'للمقاولات'}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
