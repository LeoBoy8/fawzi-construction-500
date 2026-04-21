import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export function FAQ() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: t('faq1Q'), a: t('faq1A') },
    { q: t('faq2Q'), a: t('faq2A') },
    { q: t('faq3Q'), a: t('faq3A') },
    { q: t('faq4Q'), a: t('faq4A') },
    { q: t('faq5Q'), a: t('faq5A') },
    { q: t('faq6Q'), a: t('faq6A') },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-4 md:sticky md:top-24 self-start"
          >
            <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('faqTag')}</p>
            <h2 className="font-['Archivo'] text-3xl md:text-4xl font-black text-[#0F1A24] leading-[1.05]">
              {t('faqTitle')}
            </h2>
          </motion.div>

          <div className="md:col-span-8 space-y-px bg-[#E5E0D8]">
            {faqs.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="bg-white"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full flex items-start justify-between gap-4 px-6 py-5 text-left rtl:text-right group"
                  >
                    <div className="flex items-start gap-4 flex-1">
                      <span className="font-['Archivo'] font-black text-sm text-[#EA6824] mt-1">{String(i + 1).padStart(2, '0')}</span>
                      <h3 className="font-['Archivo'] font-bold text-[#0F1A24] text-base md:text-lg flex-1">{faq.q}</h3>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className={`flex-shrink-0 w-8 h-8 flex items-center justify-center transition-colors ${
                        isOpen ? 'bg-[#EA6824] text-white' : 'bg-[#EFEAE0] text-[#0F1A24]'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </motion.div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pl-[3.75rem] rtl:pr-[3.75rem] rtl:pl-6 text-[#4A5B6B] leading-relaxed text-sm">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
