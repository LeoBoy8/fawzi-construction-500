import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';

export function Contact() {
  const { t } = useLanguage();

  const cards = [
    { Icon: MapPin, label: t('location'), value: t('locationAddress') },
    { Icon: Clock, label: t('hours'), value: t('hoursTime') },
    { Icon: Phone, label: t('phone'), value: t('phoneNumber') },
    { Icon: Mail, label: t('email'), value: t('emailAddress') },
  ];

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-14"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('contactTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05]">
            {t('contactTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E5E0D8]">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ backgroundColor: '#0F1A24' }}
              className="bg-white p-7 group transition-colors cursor-default"
            >
              <div className="w-11 h-11 bg-[#EA6824] flex items-center justify-center mb-5">
                <c.Icon className="w-5 h-5 text-white" strokeWidth={2} />
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#4A5B6B] group-hover:text-white/50 font-bold mb-2 transition-colors">
                {c.label}
              </div>
              <div className="font-['Archivo'] font-bold text-[#0F1A24] group-hover:text-white whitespace-pre-line leading-snug transition-colors">
                {c.value}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
