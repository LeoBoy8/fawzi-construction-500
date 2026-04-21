import { useLanguage } from '../context/LanguageContext';
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const { t, language } = useLanguage();

  const socials = [
    { Icon: Instagram, href: '#' },
    { Icon: Twitter, href: '#' },
    { Icon: Linkedin, href: '#' },
    { Icon: Youtube, href: '#' },
  ];

  const links = [
    { label: t('home'), href: '#' },
    { label: t('about'), href: '#about' },
    { label: t('services'), href: '#services' },
    { label: t('projects'), href: '#projects' },
    { label: t('pricing'), href: '#pricing' },
    { label: t('booking'), href: '#booking' },
  ];

  return (
    <footer className="bg-[#0F1A24] text-white pt-20 pb-8 border-t-4 border-[#EA6824]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 border-2 border-white flex items-center justify-center">
                <div className="w-5 h-5 bg-[#EA6824]" />
              </div>
              <div>
                <div className="font-['Archivo'] font-black text-xl tracking-wider leading-none">
                  {language === 'en' ? 'ASAS' : 'أساس'}
                </div>
                <div className="text-[10px] text-white/50 tracking-[0.3em] uppercase leading-none mt-1">
                  {language === 'en' ? 'Builders' : 'للمقاولات'}
                </div>
              </div>
            </div>
            <p className="text-white/65 leading-relaxed max-w-md mb-6 text-sm">
              {language === 'en'
                ? 'Fixed-price turnkey construction across Riyadh. Licensed engineers, weekly photo reports, and a two-year warranty you can actually call in.'
                : 'بناء جاهز بأسعار ثابتة في الرياض. مهندسون مرخّصون، تقارير مصورة أسبوعية، وضمان سنتين يمكنك الاعتماد عليه.'}
            </p>
            <div className="flex gap-2">
              {socials.map(({ Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 border border-white/15 flex items-center justify-center hover:bg-[#EA6824] hover:border-[#EA6824] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="font-['Archivo'] font-bold text-xs tracking-[0.3em] uppercase mb-5 text-[#EA6824]">
              {language === 'en' ? 'Navigate' : 'روابط'}
            </div>
            <ul className="space-y-3">
              {links.map((l, i) => (
                <li key={i}>
                  <a href={l.href} className="text-white/70 hover:text-white transition-colors text-sm">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="font-['Archivo'] font-bold text-xs tracking-[0.3em] uppercase mb-5 text-[#EA6824]">
              {t('contact')}
            </div>
            <ul className="space-y-3 text-white/70 text-sm">
              <li>{t('locationAddress')}</li>
              <li>{t('phoneNumber')}</li>
              <li>{t('emailAddress')}</li>
            </ul>
            <div className="mt-5 text-[10px] text-white/40 tracking-wider leading-relaxed">
              {t('licenseLine')}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-white/40 text-xs">
          <div>
            © 2026 {language === 'en' ? 'Asas Builders' : 'أساس للمقاولات'}. {t('allRightsReserved')}
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">{language === 'en' ? 'Privacy' : 'الخصوصية'}</a>
            <a href="#" className="hover:text-white transition-colors">{language === 'en' ? 'Terms' : 'الشروط'}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
