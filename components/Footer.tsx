import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';

// E-mail оставляем константой (если нужно — потом тоже вынесем в translations)
const EMAIL = 'info@filigran.uz';

const Logo: React.FC = () => (
  <img src="/logo-light.png" alt=" Logo" className="h-12 w-auto" />
);

const Footer: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const navLinks = [
    { id: 'about', label: t.header.about },
    { id: 'services', label: t.header.services },
    { id: 'why-us', label: t.header.whyUs },
    { id: 'partners', label: t.header.partners },
    { id: 'testimonials', label: t.header.testimonials },
    { id: 'contact', label: t.header.contact },
  ];

  // Телефон теперь берём из переводов (t.footer.phone)
  const phoneHref = `tel:${(t.footer.phone || '').replace(/\s+/g, '')}`;
  const mailHref = `mailto:${EMAIL}`;

  return (
    <footer className="bg-[#111111] text-gray-400">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Лого + описание */}
          <AnimatedElement className="lg:col-span-4">
            <div className="flex items-center space-x-4 mb-4">
              <Logo />
              <span className="text-2xl font-bold tracking-wider text-white"></span>
            </div>
            <p className="text-gray-500 leading-relaxed pr-8">{t.footer.description}</p>
          </AnimatedElement>

          {/* Быстрые ссылки */}
          <AnimatedElement className="lg:col-span-4" delay="0.1s">
            <h3 className="text-white font-semibold tracking-wider mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2">
              {navLinks.map(link => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="hover:text-red-500 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </AnimatedElement>

          {/* Контакты — все тексты из translations */}
          <AnimatedElement className="lg:col-span-4" delay="0.2s">
            <h3 className="text-white font-semibold tracking-wider mb-4">
              {t.footer.contactInfo}
            </h3>
            <ul className="space-y-4">
              {/* Адрес */}
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 mt-1 text-red-600 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="text-sm text-neutral-400">{t.footer.addressLabel}</div>
                  <div className="text-gray-300">{t.footer.address}</div>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 mt-0.5 text-red-600 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <div>
                  <div className="text-sm text-neutral-400">{t.footer.emailLabel}</div>
                  <a href={mailHref} className="text-gray-300 hover:text-red-500 transition-colors">
                    {EMAIL}
                  </a>
                </div>
              </li>

              {/* Телефон */}
              <li className="flex items-start">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 mt-0.5 text-red-600 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.25 6.75A2.25 2.25 0 014.5 4.5h2.086c.97 0 1.83.658 2.074 1.598l.402 1.558a2.25 2.25 0 01-.654 2.233l-1.036.933a15.75 15.75 0 007.639 7.639l.933-1.036a2.25 2.25 0 012.233-.654l1.558.402a2.25 2.25 0 011.598 2.074V19.5a2.25 2.25 0 01-2.25 2.25H18C10.544 21.75 4.5 15.706 4.5 8.25V6.75a2.25 2.25 0 00-2.25-2.25z" />
                </svg>
                <div>
                  <div className="text-sm text-neutral-400">{t.footer.phoneLabel}</div>
                  <a href={phoneHref} className="text-gray-300 hover:text-red-500 transition-colors">
                    {t.footer.phone}
                  </a>
                </div>
              </li>
            </ul>
          </AnimatedElement>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
