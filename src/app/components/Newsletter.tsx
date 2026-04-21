import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

export function Newsletter() {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 3500);
  };

  return (
    <section className="py-24 bg-[#FAF8F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="bg-[#0F1A24] relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto w-56 h-56 bg-[#EA6824]/20 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.06]" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, #FAF8F4 0, #FAF8F4 1px, transparent 0, transparent 24px)',
          }} />

          <div className="relative p-10 md:p-16 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('newsletterTag')}</p>
              <h2 className="font-['Archivo'] text-3xl md:text-4xl font-black text-white leading-[1.1] mb-5">
                {t('newsletterTitle')}
              </h2>
              <p className="text-white/70 leading-relaxed">{t('newsletterText')}</p>
            </div>

            <div>
              {subscribed ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-[#EA6824] p-6 text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-3 bg-white flex items-center justify-center">
                    <svg className="w-6 h-6 text-[#EA6824]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-white font-['Archivo'] font-bold tracking-wider uppercase text-sm">
                    {language === 'en' ? 'Subscribed' : 'تم الاشتراك'}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="relative">
                    <Mail className="absolute left-4 rtl:right-4 rtl:left-auto top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('newsletterPlaceholder')}
                      required
                      className="w-full pl-11 rtl:pr-11 rtl:pl-4 pr-4 py-4 bg-white/5 border border-white/15 text-white placeholder:text-white/40 focus:outline-none focus:border-[#EA6824] transition-colors"
                    />
                  </div>
                  <motion.button
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full bg-[#EA6824] text-white py-4 font-['Archivo'] font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 hover:bg-[#D25817] transition-colors"
                  >
                    {t('subscribe')}
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2.5} />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
