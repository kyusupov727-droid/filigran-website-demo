import React, { useState, useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';


interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    details: string;
    learnMoreText: string;
    showLessText: string;
    isExpanded: boolean;
    onToggle: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, details, learnMoreText, showLessText, isExpanded, onToggle }) => {
    return (
        <div className="bg-[#1A1A1A] p-8 rounded-lg border border-gray-800/50 hover:border-red-700/50 group hover:-translate-y-2 transition-all duration-300 flex flex-col relative overflow-hidden h-full">
             <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-red-700/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10 flex flex-col h-full">
                <div className="text-red-600 mb-5 stagger-item" style={{ transitionDelay: '0.1s' }}>
                    {icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-100 stagger-item" style={{ transitionDelay: '0.2s' }}>{title}</h3>
                <p className="text-gray-400 mb-4 flex-grow stagger-item" style={{ transitionDelay: '0.3s' }}>{description}</p>
                
                <div 
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}
                    aria-hidden={!isExpanded}
                >
                    <p className="text-gray-400 pt-4 border-t border-gray-700">{details}</p>
                </div>

                <div className="mt-auto pt-4 stagger-item" style={{ transitionDelay: '0.4s' }}>
                    <button 
                        onClick={onToggle}
                        className="text-red-600 font-semibold hover:text-red-500 transition-colors flex items-center"
                        aria-expanded={isExpanded}
                    >
                        {isExpanded ? showLessText : learnMoreText}
                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ml-1 transition-transform duration-300 ${isExpanded ? '-rotate-180' : 'rotate-0'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};

const Services: React.FC = () => {
    const { t } = useContext(LanguageContext);
    const [areServicesExpanded, setAreServicesExpanded] = useState(false);

    const toggleServicesExpansion = () => {
        setAreServicesExpanded(prev => !prev);
    };

    const services = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
            title: t.services.cards.warehousing.title,
            description: t.services.cards.warehousing.description,
            details: t.services.cards.warehousing.details
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10l2-2h8zM21 12h-8.586l-2.293 2.293A1 1 0 0011 16h6a1 1 0 001-1v-3a1 1 0 00-1-1z" /></svg>,
            title: t.services.cards.logistics.title,
            description: t.services.cards.logistics.description,
            details: t.services.cards.logistics.details
        },
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
            title: t.services.cards.automation.title,
            description: t.services.cards.automation.description,
            details: t.services.cards.automation.details
        }
    ];

    return (
        <section id="services" className="py-24 lg:py-32 bg-[#111111]">
            <div className="container mx-auto px-6">
                <AnimatedElement className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">{t.services.title}</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
                        {t.services.subtitle}
                    </p>
                </AnimatedElement>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <AnimatedElement key={index} delay={`${index * 0.1}s`} className="stagger-container h-full">
                            <ServiceCard 
                                {...service} 
                                learnMoreText={t.services.learnMore}
                                showLessText={t.services.showLess}
                                isExpanded={areServicesExpanded}
                                onToggle={toggleServicesExpansion}
                            />
                        </AnimatedElement>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;