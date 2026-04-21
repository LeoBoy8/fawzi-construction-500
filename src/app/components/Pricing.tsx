import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Check, ArrowRight } from 'lucide-react';

export function Pricing() {
  const { t } = useLanguage();

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const plans = [
    {
      name: t('plan1'),
      price: t('plan1Price'),
      meta: t('plan1Hours'),
      features: [t('plan1Feature1'), t('plan1Feature2'), t('plan1Feature3'), t('plan1Feature4'), t('plan1Feature5')],
      featured: false,
    },
    {
      name: t('plan2'),
      price: t('plan2Price'),
      meta: t('plan2Hours'),
      features: [t('plan2Feature1'), t('plan2Feature2'), t('plan2Feature3'), t('plan2Feature4'), t('plan2Feature5'), t('plan2Feature6')],
      featured: true,
      badge: t('plan2Badge'),
    },
    {
      name: t('plan3'),
      price: t('plan3Price'),
      meta: t('plan3Hours'),
      features: [t('plan3Feature1'), t('plan3Feature2'), t('plan3Feature3'), t('plan3Feature4'), t('plan3Feature5'), t('plan3Feature6')],
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center mb-16"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('pricingTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05] mb-4">
            {t('pricingTitle')}
          </h2>
          <p className="text-[#4A5B6B] leading-relaxed">{t('pricingText')}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative p-8 flex flex-col ${
                p.featured
                  ? 'bg-[#0F1A24] text-white md:-translate-y-4 shadow-2xl'
                  : 'bg-white text-[#0F1A24] border border-[#E5E0D8]'
              }`}
            >
              {p.featured && p.badge && (
                <div className="absolute -top-3 left-6 rtl:right-6 rtl:left-auto bg-[#EA6824] text-white text-[10px] font-['Archivo'] font-black px-3 py-1.5 tracking-[0.25em] uppercase">
                  {p.badge}
                </div>
              )}

              <div className="mb-7 pb-7 border-b border-dashed border-opacity-20 border-current">
                <h3 className={`font-['Archivo'] font-bold text-xl mb-1 ${p.featured ? 'text-white' : 'text-[#0F1A24]'}`}>{p.name}</h3>
                <p className={`text-xs tracking-wide ${p.featured ? 'text-white/60' : 'text-[#4A5B6B]'}`}>{p.meta}</p>
              </div>

              <div className="mb-7">
                <div className={`font-['Archivo'] font-black text-3xl md:text-4xl ${p.featured ? 'text-[#EA6824]' : 'text-[#0F1A24]'}`}>
                  {p.price}
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {p.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <div className={`w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5 ${p.featured ? 'bg-[#EA6824]' : 'bg-[#0F1A24]'}`}>
                      <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
                    </div>
                    <span className={p.featured ? 'text-white/85' : 'text-[#4A5B6B]'}>{f}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={scrollToBooking}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-4 font-['Archivo'] font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-colors ${
                  p.featured
                    ? 'bg-[#EA6824] text-white hover:bg-[#D25817]'
                    : 'bg-[#0F1A24] text-white hover:bg-[#EA6824]'
                }`}
              >
                {t('planCta')}
                <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2.5} />
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
