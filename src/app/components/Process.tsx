import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, FileText, Hammer, KeyRound } from 'lucide-react';

export function Process() {
  const { t } = useLanguage();

  const steps = [
    { Icon: Compass, title: t('process1'), desc: t('process1Desc'), num: '01' },
    { Icon: FileText, title: t('process2'), desc: t('process2Desc'), num: '02' },
    { Icon: Hammer, title: t('process3'), desc: t('process3Desc'), num: '03' },
    { Icon: KeyRound, title: t('process4'), desc: t('process4Desc'), num: '04' },
  ];

  return (
    <section className="py-24 bg-[#FAF8F4] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'repeating-linear-gradient(90deg, #0F1A24 0, #0F1A24 1px, transparent 0, transparent 60px)',
      }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('processTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05]">
            {t('processTitle')}
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative bg-white p-7 border-t-2 border-[#0F1A24] hover:border-[#EA6824] transition-colors group"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="w-12 h-12 bg-[#0F1A24] group-hover:bg-[#EA6824] flex items-center justify-center transition-colors">
                  <s.Icon className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <div className="font-['Archivo'] font-black text-5xl text-[#E5E0D8]">{s.num}</div>
              </div>
              <h3 className="font-['Archivo'] font-bold text-lg text-[#0F1A24] mb-3">{s.title}</h3>
              <p className="text-sm text-[#4A5B6B] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
