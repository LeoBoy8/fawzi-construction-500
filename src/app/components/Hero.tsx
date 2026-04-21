import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const titleLines = t('heroTitle').split('\n');

  return (
    <section ref={ref} className="relative bg-[#FAF8F4] overflow-hidden">
      <div className="absolute inset-0 opacity-[0.035]" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, #0F1A24 0, #0F1A24 1px, transparent 0, transparent 48px), repeating-linear-gradient(90deg, #0F1A24 0, #0F1A24 1px, transparent 0, transparent 48px)',
      }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 md:pt-20 md:pb-28 relative">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ opacity }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 bg-[#EFEAE0] border border-[#E5E0D8] px-3 py-1.5 mb-7">
              <span className="w-2 h-2 bg-[#EA6824]" />
              <span className="text-[11px] tracking-[0.3em] uppercase font-bold text-[#0F1A24]">{t('heroTag')}</span>
            </div>

            <h1 className="font-['Archivo'] text-5xl md:text-6xl lg:text-[5.5rem] font-black text-[#0F1A24] leading-[0.95] tracking-tight mb-7">
              {titleLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.7 }}
                  className="block"
                >
                  {i === titleLines.length - 1 ? (
                    <span>{line.split(' ').slice(0, -1).join(' ')} <span className="relative inline-block">
                      <span className="relative z-10">{line.split(' ').slice(-1)[0]}</span>
                      <span className="absolute inset-x-0 bottom-1 h-4 bg-[#EA6824]/90 -z-0" />
                    </span></span>
                  ) : line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
              className="text-lg text-[#4A5B6B] leading-relaxed max-w-xl mb-9"
            >
              {t('heroSubtitle')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
              className="flex flex-wrap gap-3 mb-10"
            >
              <button
                onClick={() => scrollTo('#booking')}
                className="group inline-flex items-center gap-2.5 bg-[#0F1A24] text-white px-7 py-4 font-['Archivo'] font-bold text-sm tracking-wider uppercase hover:bg-[#EA6824] transition-colors"
              >
                {t('getQuote')}
                <ArrowRight className="w-4 h-4 rtl:rotate-180 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" strokeWidth={2.5} />
              </button>
              <button
                onClick={() => scrollTo('#projects')}
                className="inline-flex items-center gap-2 bg-transparent text-[#0F1A24] px-7 py-4 font-['Archivo'] font-bold text-sm tracking-wider uppercase border border-[#0F1A24] hover:bg-[#0F1A24] hover:text-white transition-colors"
              >
                {t('viewProjects')}
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="flex items-center gap-2 text-xs text-[#4A5B6B]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#EA6824]" strokeWidth={2.5} />
              <span className="tracking-wide">{t('trustedBy')}</span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            style={{ y }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
                alt="Construction site"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A24]/40 via-transparent to-transparent" />
              <div className="absolute top-5 left-5 rtl:right-5 rtl:left-auto bg-[#EA6824] text-white px-3 py-1.5 text-[10px] font-['Archivo'] font-bold tracking-[0.3em] uppercase">
                2014 – 2026
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 rtl:-right-6 rtl:left-auto bg-[#FAF8F4] border border-[#E5E0D8] px-5 py-4 shadow-xl max-w-[240px]">
              <div className="text-4xl font-['Archivo'] font-black text-[#0F1A24] leading-none">200+</div>
              <div className="text-xs text-[#4A5B6B] mt-1.5 tracking-wide">
                Completed projects across Riyadh
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
