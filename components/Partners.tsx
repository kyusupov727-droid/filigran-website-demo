import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';

const BrandLogo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="group [perspective:900px]">
    <div
      className="
        flex items-center justify-center p-4 h-28 bg-gray-100 rounded-lg
        filter grayscale group-hover:grayscale-0
        transition-all duration-300 ease-out cursor-pointer
        hover:-translate-y-2 hover:shadow-xl
        [transform-style:preserve-3d]
        group-hover:[transform:rotateX(6deg)_rotateY(-6deg)_scale(1.06)]
      "
    >
      {children}
    </div>
  </div>
);

const PlaceholderLogo: React.FC<{ text: string }> = ({ text }) => (
  <span className="text-gray-600 font-bold text-lg text-center">{text}</span>
);

// Если уже подключил лого — просто оставь <img src="..."> внутри BrandLogo.
// Здесь пример с массивами как у тебя.
const brandLogos: Record<string, string> = {
  Dinay: '/logos/brands/dinay.png',
  Gumstar: '/logos/brands/gumstar.png',
  'Crystal Berry': '/logos/brands/crystal-berry.png',
  SELESTE: '/logos/brands/seleste.png',
  KELECHEK: '/logos/brands/kelechek.png',
  'HAPPY CORN': '/logos/brands/happy-corn.png',
  'Papa Nachos': '/logos/brands/papa-nachos.png',
};

const retailerLogos: Record<string, string> = {
  korzinka: '/logos/retailers/korzinka.png',
  Makro: '/logos/retailers/makro.png',
  HAVAS: '/logos/retailers/havas.png',
  'Ólma': '/logos/retailers/olma.png',
  baraka: '/logos/retailers/baraka.png',
  ASSORTI: '/logos/retailers/assorti.png',
  bi1: '/logos/retailers/bi1.png',
  TEGEN: '/logos/retailers/tegen.png',
  MASSDAR: '/logos/retailers/massdar.png',
  ANDALUS: '/logos/retailers/andalus.png',
  'uzum market': '/logos/retailers/uzum.png',
  'Яндекс Лавка': '/logos/retailers/yandex-lavka.png',
};

const LogoOrText: React.FC<{ name: string; src?: string }> = ({ name, src }) =>
  src ? (
    <img src={src} alt={name} className="max-h-12 w-auto object-contain" loading="lazy" />
  ) : (
    <PlaceholderLogo text={name} />
  );

const Partners: React.FC = () => {
  const { t } = useContext(LanguageContext);

  const brands = ['Dinay', 'Gumstar', 'Crystal Berry', 'SELESTE', 'KELECHEK', 'HAPPY CORN', 'Papa Nachos'];
  const retailers = ['korzinka', 'Makro', 'HAVAS', 'Ólma', 'baraka', 'ASSORTI', 'bi1', 'TEGEN', 'MASSDAR', 'ANDALUS', 'uzum market', 'Яндекс Лавка'];

  return (
    <section id="partners" className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6">
        {/* верхний блок с большим заголовком и описанием — УБРАН */}
        
        {/* ===== Наши бренды-партнёры (увеличенный заголовок) ===== */}
        <AnimatedElement>
          <h3 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center mb-8">
            {t.partners.brandsTitle}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {brands.map((brand) => (
              <BrandLogo key={brand}>
                <LogoOrText name={brand} src={brandLogos[brand]} />
              </BrandLogo>
            ))}
            <div className="flex items-center justify-center p-4 h-28 bg-red-700 rounded-lg cursor-pointer group hover:bg-red-800 transition-all duration-300 hover:-translate-y-2">
              <span className="text-white font-bold text-lg text-center transition-transform duration-300 group-hover:scale-105">
                {t.partners.yourBrand}
              </span>
            </div>
          </div>
        </AnimatedElement>

        {/* ===== Ритейлеры (увеличенный заголовок + 3D-hover уже в карточке) ===== */}
        <AnimatedElement className="mt-20">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-8">
            {t.partners.retailersTitle}
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
            {retailers.map((retailer) => (
              <BrandLogo key={retailer}>
                <LogoOrText name={retailer} src={retailerLogos[retailer]} />
              </BrandLogo>
            ))}
          </div>
        </AnimatedElement>
      </div>
    </section>
  );
};

export default Partners;
