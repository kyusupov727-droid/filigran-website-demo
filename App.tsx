import React, { useContext, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import Partners from './components/Partners';
import { LanguageContext } from './contexts/LanguageContext';

import CustomCursor from './components/CustomCursor'; // 👈 новый импорт

const App: React.FC = () => {
  const { language } = useContext(LanguageContext);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="bg-[#F8F8F8] text-[#222222] font-sans antialiased" style={{ fontFamily: "'Inter', sans-serif" }}>
      {/* 🔴 Мягкий светящийся курсор */}
      <CustomCursor />

      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <WhyUs />
        <Partners />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
