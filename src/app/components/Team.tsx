import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Team() {
  const { t } = useLanguage();

  const team = [
    { name: t('team1Name'), role: t('team1Role'), image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=500&q=80' },
    { name: t('team2Name'), role: t('team2Role'), image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80' },
    { name: t('team3Name'), role: t('team3Role'), image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80' },
    { name: t('team4Name'), role: t('team4Role'), image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('teamTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05]">
            {t('teamTitle')}
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#EFEAE0] mb-4">
                <ImageWithFallback
                  src={m.image}
                  alt={m.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-[#EA6824] scale-x-0 group-hover:scale-x-100 origin-left rtl:origin-right transition-transform duration-500" />
              </div>
              <div className="text-[10px] text-[#EA6824] tracking-[0.3em] uppercase font-bold mb-1">
                {String(i + 1).padStart(2, '0')} / 04
              </div>
              <h3 className="font-['Archivo'] font-bold text-lg text-[#0F1A24]">{m.name}</h3>
              <p className="text-sm text-[#4A5B6B] mt-0.5">{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
