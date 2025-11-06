import React, { useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';
import AnimatedElement from './AnimatedElement';


const Timeline: React.FC = () => {
    const { t } = useContext(LanguageContext);
    const milestones = t.timeline.milestones;

    return (
        <AnimatedElement tag="div" className="mt-24 lg:mt-32">
             <h3 className="text-3xl font-bold text-gray-800 text-center mb-16">{t.timeline.title}</h3>
            <div className="relative container mx-auto px-6 py-4 max-w-3xl">
                <div className="absolute left-4 md:left-1/2 -ml-px w-0.5 h-full bg-gray-200" aria-hidden="true"></div>
                <div className="absolute left-4 md:left-1/2 -ml-px w-0.5 h-full bg-red-700 timeline-line-progress" aria-hidden="true"></div>

                {milestones.map((item, index) => (
                    <div key={index} className="relative mb-12 flex items-center md:justify-normal md:odd:flex-row-reverse group">
                         <AnimatedElement 
                            className="timeline-card w-full md:w-1/2 stagger-container" 
                            data-direction={index % 2 === 0 ? 'left' : 'right'}
                         >
                            <div className={`p-1 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                                <div className="pl-10 md:pl-0">
                                     <div className="absolute left-4 md:left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center">
                                        
                                        <div className="hidden"></div>
                                        
                                        <div className="hidden"></div>
                                    </div>
                                    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200/80 w-full">
                                        <time className="font-bold text-red-700 text-lg stagger-item">{item.year}</time>
                                        <h4 className="font-bold text-gray-800 text-xl mt-1 mb-1 stagger-item">{item.title}</h4>
                                        <p className="text-sm leading-snug tracking-wide text-gray-600 stagger-item">{item.description}</p>
                                    </div>
                                </div>
                            </div>
                         </AnimatedElement>
                    </div>
                ))}
            </div>
        </AnimatedElement>
    );
};

export default Timeline;