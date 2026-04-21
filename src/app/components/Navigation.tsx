import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';

export function Navigation() {
  const { language, toggleLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#', label: t('home') },
    { href: '#about', label: t('about') },
    { href: '#services', label: t('services') },
    { href: '#projects', label: t('projects') },
    { href: '#pricing', label: t('pricing') },
    { href: '#contact', label: t('contact') },
  ];

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5E0D8]' : 'bg-[#FAF8F4]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="relative">
              <div className="w-9 h-9 border-2 border-[#0F1A24] flex items-center justify-center">
                <div className="w-4 h-4 bg-[#EA6824]" />
              </div>
            </div>
            <div>
              <div className="font-['Archivo'] font-black text-[#0F1A24] text-lg leading-none tracking-wider">
                {language === 'en' ? 'ASAS' : 'أساس'}
              </div>
              <div className="text-[9px] text-[#4A5B6B] tracking-[0.3em] uppercase leading-none mt-0.5">
                {language === 'en' ? 'Builders' : 'للمقاولات'}
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => (
              <button
                key={l.href}
                onClick={() => scrollTo(l.href)}
                className="text-sm text-[#4A5B6B] hover:text-[#EA6824] transition-colors font-medium"
              >
                {l.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="h-9 px-3 rounded-md border border-[#E5E0D8] hover:border-[#0F1A24] text-sm font-semibold text-[#0F1A24] transition-colors flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5" />
              {language === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              onClick={() => scrollTo('#booking')}
              className="hidden md:inline-flex h-9 items-center px-4 bg-[#EA6824] text-white text-sm font-bold hover:bg-[#D25817] transition-colors"
            >
              {t('getQuote')}
            </button>
            <button onClick={() => setOpen(!open)} className="lg:hidden w-9 h-9 flex items-center justify-center text-[#0F1A24]">
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="lg:hidden overflow-hidden border-t border-[#E5E0D8] pb-4"
          >
            <div className="flex flex-col gap-2 pt-3">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => scrollTo(l.href)}
                  className="text-start px-3 py-2.5 text-sm text-[#0F1A24] hover:bg-[#EFEAE0] transition-colors"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => scrollTo('#booking')}
                className="mt-2 px-4 py-3 bg-[#EA6824] text-white font-bold text-sm"
              >
                {t('getQuote')}
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
