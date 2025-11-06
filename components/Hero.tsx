import React, { useContext, useState, useEffect } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

const Hero: React.FC = () => {
    const { t } = useContext(LanguageContext);
    const [isLoaded, setIsLoaded] = useState(false);
    const [offsetY, setOffsetY] = useState(0);

    const handleScroll = () => setOffsetY(window.pageYOffset);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center text-white overflow-hidden">
            
            {/* Фон берем из public/hero.jpg */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: "url('/hero.jpg')",
                    transform: `translateY(${offsetY * 0.4}px) scale(1.15)`
                }}
            ></div>

            <div className="absolute inset-0 bg-black/70"></div>

            <div className="relative z-10 text-center px-6">
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
                    <span className="block overflow-hidden">
                        <span className={`block transition-all duration-700 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'}`}>{t.hero.title1}</span>
                    </span>
                    <span className="block overflow-hidden">
                        <span className={`block transition-all duration-700 ease-out delay-150 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-full'}`}>{t.hero.title2}</span>
                    </span>
                </h1>

                <p className={`text-xl md:text-2xl font-light mb-8 max-w-3xl mx-auto drop-shadow-md transition-all duration-700 ease-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    {t.hero.subtitle}
                </p>

                <div className={`transition-all duration-700 ease-out delay-500 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <button
                        onClick={() => scrollToSection('services')}
                        className="bg-red-700 text-white font-bold py-4 px-10 rounded-md text-lg hover:bg-red-800 transform hover:scale-105 transition-all duration-300 shadow-xl"
                    >
                        {t.hero.button}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
