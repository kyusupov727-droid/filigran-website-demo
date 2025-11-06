
import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';


const TestimonialCard: React.FC<{ quote: string; name: string; title: string; }> = ({ quote, name, title }) => (
    <div className="bg-[#1A1A1A] p-8 rounded-lg border border-gray-800/50 flex flex-col h-full relative">
        <svg className="w-16 h-16 text-red-700/20 absolute top-6 right-6" aria-hidden="true" fill="currentColor" viewBox="0 0 32 32">
            <path d="M9.333 8h-2.667c-1.473 0-2.667 1.194-2.667 2.667v8c0 1.473 1.194 2.667 2.667 2.667h2.667v-2.667h-2.667v-5.333h2.667v-5.333zm13.333 0h-2.667c-1.473 0-2.667 1.194-2.667 2.667v8c0 1.473 1.194 2.667 2.667 2.667h2.667v-2.667h-2.667v-5.333h2.667v-5.333z"></path>
        </svg>

        <blockquote className="text-gray-300 text-lg italic mb-6 flex-grow relative z-10">
            “{quote}”
        </blockquote>
        <footer className="mt-auto relative z-10">
            <p className="font-bold text-white">{name}</p>
            <p className="text-red-600 font-medium">{title}</p>
        </footer>
    </div>
);

const Testimonials: React.FC = () => {
    const { t } = useContext(LanguageContext);

    const testimonials = [
        {
            quote: t.testimonials.cards.one.quote,
            name: "Sarah Johnson",
            title: "CEO, Innovate Corp"
        },
        {
            quote: t.testimonials.cards.two.quote,
            name: "Michael Chen",
            title: "Operations Director, TechGoods"
        },
        {
            quote: t.testimonials.cards.three.quote,
            name: "Emily Rodriguez",
            title: "Founder, EcoWears"
        }
    ];

    return (
        <section id="testimonials" className="py-24 lg:py-32 bg-[#111111]">
            <div className="container mx-auto px-6">
                <AnimatedElement className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white">{t.testimonials.title}</h2>
                    <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">
                        {t.testimonials.subtitle}
                    </p>
                </AnimatedElement>
                <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                         <AnimatedElement key={index} delay={`${index * 0.1}s`}>
                            <TestimonialCard {...testimonial} />
                         </AnimatedElement>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;