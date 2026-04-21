import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowUpRight } from 'lucide-react';

export function Projects() {
  const { t } = useLanguage();

  const projects = [
    {
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      title: t('project1Title'), meta: t('project1Meta'),
    },
    {
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
      title: t('project2Title'), meta: t('project2Meta'),
    },
    {
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80',
      title: t('project3Title'), meta: t('project3Meta'),
    },
    {
      image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80',
      title: t('project4Title'), meta: t('project4Meta'),
    },
    {
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      title: t('project5Title'), meta: t('project5Meta'),
    },
    {
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80',
      title: t('project6Title'), meta: t('project6Meta'),
    },
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('projectsTag')}</p>
            <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05] mb-4">
              {t('projectsTitle')}
            </h2>
            <p className="text-[#4A5B6B] leading-relaxed">{t('projectsSubtitle')}</p>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden mb-4">
                <ImageWithFallback
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1A24]/80 via-[#0F1A24]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute top-4 right-4 rtl:left-4 rtl:right-auto w-10 h-10 bg-[#EA6824] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-[-4px] group-hover:translate-y-0">
                  <ArrowUpRight className="w-4 h-4 text-white rtl:rotate-[-90deg]" strokeWidth={2.5} />
                </div>
                <div className="absolute top-4 left-4 rtl:right-4 rtl:left-auto bg-[#0F1A24]/85 backdrop-blur-sm text-white text-[10px] font-bold tracking-[0.25em] uppercase px-2.5 py-1">
                  {String(i + 1).padStart(2, '0')}
                </div>
              </div>
              <h3 className="font-['Archivo'] font-bold text-lg text-[#0F1A24] mb-1 group-hover:text-[#EA6824] transition-colors">
                {p.title}
              </h3>
              <p className="text-xs text-[#4A5B6B] tracking-wide">{p.meta}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
