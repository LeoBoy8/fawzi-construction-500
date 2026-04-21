import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${Math.round(v).toLocaleString()}${suffix}`);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
      return () => controls.stop();
    }
  }, [inView, to, count]);

  return <motion.span ref={ref}>{rounded}</motion.span>;
}

export function Stats() {
  const { t } = useLanguage();

  const stats = [
    { value: 200, suffix: '+', label: t('statsProjects') },
    { value: 185000, suffix: '+', label: t('statsSqm') },
    { value: 12, suffix: '', label: t('statsYears') },
    { value: 94, suffix: '%', label: t('statsOnTime') },
  ];

  return (
    <section className="bg-[#0F1A24] text-white border-t-4 border-[#EA6824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-4 divide-x divide-white/10 rtl:divide-x-reverse">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center px-2"
            >
              <div className="font-['Archivo'] font-black text-4xl md:text-5xl lg:text-6xl text-white">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="text-[11px] text-[#EA6824] tracking-[0.25em] uppercase font-bold mt-3">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
