import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { FileCheck, HardHat, Camera, ShieldCheck } from 'lucide-react';

export function About() {
  const { t } = useLanguage();

  const features = [
    { Icon: FileCheck, title: t('feature1Title'), desc: t('feature1Desc') },
    { Icon: HardHat, title: t('feature2Title'), desc: t('feature2Desc') },
    { Icon: Camera, title: t('feature3Title'), desc: t('feature3Desc') },
    { Icon: ShieldCheck, title: t('feature4Title'), desc: t('feature4Desc') },
  ];

  return (
    <section id="about" className="py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=900&q=80"
                alt="Engineers reviewing plans"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -right-5 rtl:-left-5 rtl:right-auto w-28 h-28 bg-[#EA6824] flex flex-col items-center justify-center text-white">
              <div className="font-['Archivo'] font-black text-3xl leading-none">12</div>
              <div className="text-[10px] uppercase tracking-[0.2em] font-bold mt-1">Years</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('aboutTag')}</p>
            <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] mb-6 leading-[1.05]">
              {t('aboutTitle')}
            </h2>
            <p className="text-[#4A5B6B] leading-relaxed mb-5">{t('aboutText1')}</p>
            <p className="text-[#4A5B6B] leading-relaxed mb-10">{t('aboutText2')}</p>

            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="border-l-2 border-[#EA6824] pl-4 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <f.Icon className="w-4 h-4 text-[#EA6824]" strokeWidth={2.5} />
                    <h4 className="font-['Archivo'] font-bold text-[#0F1A24] text-sm tracking-wide">{f.title}</h4>
                  </div>
                  <p className="text-xs text-[#4A5B6B] leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
