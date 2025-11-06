import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';


const FeatureItem: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-white p-6 md:p-8 rounded-lg border border-gray-200/80 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full">
        <div className="flex items-center mb-4 stagger-item" style={{transitionDelay: '0.1s'}}>
            <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-lg bg-red-700 text-white">
                {icon}
            </div>
            <h3 className="ml-4 text-xl leading-6 font-bold text-gray-900">{title}</h3>
        </div>
        <div className="stagger-item" style={{transitionDelay: '0.2s'}}>
            <p className="text-gray-600 leading-relaxed">{children}</p>
        </div>
    </div>
);

const WhyUs: React.FC = () => {
    const { t } = useContext(LanguageContext);

    return (
        <section id="why-us" className="py-24 lg:py-32 bg-[#F8F8F8]">
            <div className="container mx-auto px-6">
                <AnimatedElement className="text-center mb-16">
                    <h2 className="text-base text-red-700 font-semibold tracking-wide uppercase">{t.whyUs.tagline}</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                        {t.whyUs.title}
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        {t.whyUs.subtitle}
                    </p>
                </AnimatedElement>

                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                    <AnimatedElement delay="0.1s" className="stagger-container">
                        <FeatureItem
                            title={t.whyUs.features.coverage.title}
                            icon={<svg xmlns="http://www.w.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
                        >
                            {t.whyUs.features.coverage.description}
                        </FeatureItem>
                    </AnimatedElement>
                    <AnimatedElement delay="0.2s" className="stagger-container">
                        <FeatureItem
                            title={t.whyUs.features.clients.title}
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>}
                        >
                            {t.whyUs.features.clients.description}
                        </FeatureItem>
                    </AnimatedElement>
                    <AnimatedElement delay="0.3s" className="stagger-container">
                        <FeatureItem
                            title={t.whyUs.features.efficiency.title}
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
                        >
                            {t.whyUs.features.efficiency.description}
                        </FeatureItem>
                    </AnimatedElement>
                    <AnimatedElement delay="0.4s" className="stagger-container">
                        <FeatureItem
                            title={t.whyUs.features.automation.title}
                            icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>}
                        >
                            {t.whyUs.features.automation.description}
                        </FeatureItem>
                    </AnimatedElement>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;