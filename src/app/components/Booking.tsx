import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useState } from 'react';
import { Phone, ArrowRight } from 'lucide-react';

export function Booking() {
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', project: '', location: '', budget: '', start: '', notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', project: '', location: '', budget: '', start: '', notes: '' });
    }, 4000);
  };

  const projectOptions = [t('projectOption1'), t('projectOption2'), t('projectOption3'), t('projectOption4')];
  const budgetOptions = [t('budgetOption1'), t('budgetOption2'), t('budgetOption3'), t('budgetOption4')];

  const inputClass = 'w-full px-4 py-3.5 bg-white border border-[#E5E0D8] text-sm focus:outline-none focus:border-[#EA6824] transition-colors placeholder:text-[#4A5B6B]/60';

  return (
    <section id="booking" className="py-24 bg-[#FAF8F4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('bookingTag')}</p>
            <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-[#0F1A24] leading-[1.05] mb-5">
              {t('bookingTitle')}
            </h2>
            <p className="text-[#4A5B6B] text-lg leading-relaxed mb-8">{t('bookingText')}</p>

            <div className="bg-[#0F1A24] text-white p-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 rtl:left-0 rtl:right-auto w-24 h-24 bg-[#EA6824]/15 rounded-full -translate-y-8 translate-x-8 rtl:-translate-x-8 rtl:translate-x-0" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-[#EA6824] flex items-center justify-center">
                    <Phone className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-[10px] text-white/60 tracking-[0.25em] uppercase">
                      {language === 'en' ? 'Direct line' : 'خط مباشر'}
                    </div>
                    <div className="font-['Archivo'] font-bold">+966 11 987 6543</div>
                  </div>
                </div>
                <p className="text-sm text-white/70 leading-relaxed">
                  {language === 'en'
                    ? 'For projects above SAR 3M, request a direct meeting with our managing partner.'
                    : 'للمشاريع فوق ٣ مليون ر.س، اطلب اجتماعاً مباشراً مع شريكنا الإداري.'}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="bg-white border border-[#E5E0D8] p-8 md:p-10">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                  <div className="w-16 h-16 bg-[#EA6824] flex items-center justify-center mx-auto mb-5">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="font-['Archivo'] text-2xl font-black text-[#0F1A24] mb-2">{t('bookingConfirmed')}</h4>
                  <p className="text-[#4A5B6B]">{t('bookingMessage')}</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder={t('fullName')} required className={inputClass} />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder={t('phoneLabel')} required className={inputClass} />
                  </div>

                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder={t('emailLabel')} required className={inputClass} />

                  <div className="grid md:grid-cols-2 gap-4">
                    <select name="project" value={formData.project} onChange={handleChange} required className={inputClass + ' appearance-none'}>
                      <option value="">{t('projectType')}</option>
                      {projectOptions.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <select name="budget" value={formData.budget} onChange={handleChange} required className={inputClass + ' appearance-none'}>
                      <option value="">{t('budgetLabel')}</option>
                      {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <input type="text" name="location" value={formData.location} onChange={handleChange} placeholder={t('locationLabel')} required className={inputClass} />
                    <input type="date" name="start" value={formData.start} onChange={handleChange} className={inputClass} min={new Date().toISOString().split('T')[0]} />
                  </div>

                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder={t('notesPlaceholder')}
                    rows={4}
                    className={inputClass + ' resize-none'}
                  />

                  <motion.button
                    whileHover={{ x: 3 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full bg-[#0F1A24] text-white py-4 font-['Archivo'] font-bold text-sm tracking-wider uppercase hover:bg-[#EA6824] transition-colors flex items-center justify-center gap-2"
                  >
                    {t('submitBooking')}
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={2.5} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
