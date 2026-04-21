import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Testimonials() {
  const { language, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      name: { en: 'Abdullah Al-Harbi', ar: 'عبدالله الحربي' },
      role: { en: 'Villa owner, Hittin', ar: 'صاحب فيلا، حطين' },
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      project: { en: '650 m² · Handed over November 2025', ar: '٦٥٠ م² · تم التسليم نوفمبر ٢٠٢٥' },
      text: {
        en: 'Asas delivered our villa two weeks ahead of the contract date — at the price we signed. Weekly photo updates meant I never had to chase them. The site supervisor knew every detail of my project. Rare in Riyadh.',
        ar: 'سلّمت أساس فيلتنا قبل موعد العقد بأسبوعين — بالسعر الذي وقّعنا عليه. التحديثات المصورة الأسبوعية تعني أنني لم أضطر لملاحقتهم. مشرف الموقع كان يعرف كل تفصيلة في مشروعي. نادر في الرياض.',
      },
    },
    {
      name: { en: 'Nora Al-Jabri', ar: 'نورة الجابري' },
      role: { en: 'Managing Director, Retail Group', ar: 'مديرة تنفيذية، مجموعة تجزئة' },
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
      project: { en: 'Olaya fit-out · 4 months · 420 m²', ar: 'تشطيب العليا · ٤ أشهر · ٤٢٠ م²' },
      text: {
        en: 'We opened our flagship on the date we promised shareholders — because Asas owned every permit, MEP sign-off, and Baladiyah approval. Their project manager was on our WhatsApp daily. This is how construction should work.',
        ar: 'افتتحنا مقرنا الرئيسي في الموعد الذي وعدنا المساهمين به — لأن أساس تولّت كل تصريح، اعتماد كهروميكانيك، وموافقة البلدية. مدير مشروعهم على واتساب معنا يومياً. هكذا يجب أن يكون البناء.',
      },
    },
    {
      name: { en: 'Khalid Al-Mansouri', ar: 'خالد المنصوري' },
      role: { en: 'Real estate developer', ar: 'مطوّر عقاري' },
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
      project: { en: '3 villas · 18 months · Al Nakheel', ar: '٣ فلل · ١٨ شهراً · النخيل' },
      text: {
        en: 'I\'ve worked with six contractors in fifteen years. Asas is the only one I\'ve given repeat business to. Three villas, on spec, on time. Their warranty team came back at 22 months to check things — that alone earned my loyalty.',
        ar: 'تعاملت مع ستة مقاولين خلال خمس عشرة سنة. أساس هي الوحيدة التي أعطيتها أعمالاً متكررة. ثلاث فلل، وفق المواصفات، في الموعد. فريق الضمان عاد بعد ٢٢ شهراً ليتفقد — هذا وحده كسب ولائي.',
      },
    },
  ];

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[activeIndex];

  return (
    <section className="py-24 bg-[#0F1A24] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: 'repeating-linear-gradient(-45deg, #FAF8F4 0, #FAF8F4 1px, transparent 0, transparent 24px)',
      }} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <p className="text-[#EA6824] font-bold text-xs tracking-[0.3em] uppercase mb-4">{t('testimonialsTag')}</p>
          <h2 className="font-['Archivo'] text-4xl md:text-5xl font-black text-white leading-[1.05]">
            {t('testimonialsTitle')}
          </h2>
        </motion.div>

        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-4xl mx-auto"
        >
          <Quote className="absolute -top-4 left-0 rtl:right-0 rtl:left-auto w-16 h-16 text-[#EA6824]/25" strokeWidth={1.5} />

          <div className="relative pt-10">
            <p className="text-xl md:text-2xl text-white/90 leading-relaxed font-['Archivo'] font-medium mb-10">
              "{current.text[language]}"
            </p>

            <div className="flex items-center justify-between gap-6 flex-wrap pt-6 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 overflow-hidden ring-2 ring-[#EA6824]">
                  <ImageWithFallback src={current.image} alt={current.name[language]} className="w-full h-full object-cover" />
                </div>
                <div>
                  <div className="font-['Archivo'] font-bold text-white">{current.name[language]}</div>
                  <div className="text-sm text-white/60">{current.role[language]}</div>
                  <div className="text-xs text-[#EA6824] tracking-wide mt-0.5">{current.project[language]}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-11 h-11 border border-white/20 hover:bg-[#EA6824] hover:border-[#EA6824] flex items-center justify-center transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>
                <button
                  onClick={next}
                  className="w-11 h-11 border border-white/20 hover:bg-[#EA6824] hover:border-[#EA6824] flex items-center justify-center transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-0.5 transition-all ${i === activeIndex ? 'bg-[#EA6824] w-10' : 'bg-white/20 w-6'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
