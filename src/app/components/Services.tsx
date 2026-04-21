import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Home, Building2, Wrench, Hammer, Trees, ClipboardList, ArrowUpRight } from 'lucide-react';

export function Services() {
  const { t } = useLanguage();

  const services = [
    { Icon: Home, title: t('service1'), desc: t('service1Desc'), num: '01' },
    { Icon: Building2, title: t('service2'), desc: t('service2Desc'), num: '02' },
    { Icon: Wrench, title: t('service3'), desc: t('service3Desc'), num: '03' },
    { Icon: Hammer, title: t('service4'), desc: t('service4Desc'), num: '04' },
    { Icon: Trees, title: t('service5'), desc: t('service5Desc'), num: '05' },
    { Icon: ClipboardList, title: t('service6'), desc: t('service6Desc'), num: '06' },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mb-16"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('servicesTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05] mb-4">
            {t('servicesTitle')}
          </h2>
          <p className="text-[#4A5B6B] leading-relaxed">{t('servicesText')}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E0D8]">
          {services.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ backgroundColor: '#0F1A24' }}
              className="bg-white p-8 md:p-10 group cursor-pointer transition-colors"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-12 h-12 border-2 border-[#0F1A24] group-hover:border-[#EA6824] flex items-center justify-center transition-colors">
                  <s.Icon className="w-5 h-5 text-[#0F1A24] group-hover:text-[#EA6824] transition-colors" strokeWidth={2} />
                </div>
                <div className="font-['Archivo'] font-black text-3xl text-[#E5E0D8] group-hover:text-[#EA6824] transition-colors">
                  {s.num}
                </div>
              </div>
              <h3 className="font-['Archivo'] font-bold text-xl text-[#0F1A24] group-hover:text-white mb-3 transition-colors">
                {s.title}
              </h3>
              <p className="text-sm text-[#4A5B6B] group-hover:text-white/70 leading-relaxed mb-5 transition-colors">
                {s.desc}
              </p>
              <div className="flex items-center gap-1.5 text-xs font-bold tracking-[0.2em] uppercase text-[#0F1A24] group-hover:text-[#EA6824] transition-colors">
                Details
                <ArrowUpRight className="w-3.5 h-3.5 rtl:rotate-[-90deg] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={2.5} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
