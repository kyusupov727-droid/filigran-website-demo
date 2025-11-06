import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import Timeline from './Timeline';
import AnimatedElement from './AnimatedElement';

const About: React.FC = () => {
    const { t } = useContext(LanguageContext);

    return (
        <section id="about" className="py-24 lg:py-32 bg-[#F8F8F8] overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <AnimatedElement className="relative lg:pr-10">
                        <div className="absolute -top-8 -left-8 w-32 h-32 bg-red-100 rounded-full opacity-50 z-0"></div>
                        <div className="absolute -bottom-8 -right-8 w-48 h-48 border-8 border-red-100 rounded-full z-0"></div>

                        {/* ✅ Поставил локальное фото из public/about.jpg */}
                        <img 
                            src="/about.jpg" 
                            alt="Logistics and distribution warehouse" 
                            className="relative z-10 rounded-lg shadow-2xl w-full h-auto object-cover"
                        />
                    </AnimatedElement>

                    <AnimatedElement className="lg:pl-10" delay="0.2s">
                        <h2 className="text-3xl md:text-4xl font-bold text-[#222222] mb-6 leading-tight" dangerouslySetInnerHTML={{ __html: t.about.title }}>
                        </h2>
                        <p className="text-lg text-gray-600 mb-4 leading-relaxed">
                            {t.about.p1}
                        </p>
                        <p className="text-lg text-gray-600 leading-relaxed">
                           {t.about.p2}
                        </p>
                    </AnimatedElement>
                </div>
                <Timeline />
            </div>
        </section>
    );
};

export default About;
