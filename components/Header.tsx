import React, { useState, useEffect, useContext } from 'react';
import { LanguageContext } from '../contexts/LanguageContext';

const Logo: React.FC<{ isScrolled: boolean }> = ({ isScrolled }) => (
    <img
        src={isScrolled ? '/logo-dark.png' : '/logo-light.png'}
        alt="FILIGRAN INC. Logo"
        className="h-10 w-auto transition-transform duration-300 group-hover:scale-110"
    />
);

const NavLink: React.FC<{ sectionId: string; children: React.ReactNode; onClick: (id: string) => void; isScrolled: boolean; mobile?: boolean; }> = ({ sectionId, children, onClick, isScrolled, mobile = false }) => (
    <button onClick={() => onClick(sectionId)} className={`font-medium transition-colors duration-300 group ${mobile ? 'text-gray-200 hover:text-white text-2xl' : isScrolled ? 'text-gray-600 hover:text-red-700' : 'text-gray-200 hover:text-white'}`}>
        {children}
        <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-red-700"></span>
    </button>
);

const LanguageSwitcher: React.FC<{ mode: 'light' | 'dark' }> = ({ mode }) => {
    const { language, setLanguage } = useContext(LanguageContext);

    const languages = [
        { code: 'en', label: 'EN' },
        { code: 'ru', label: 'RU' },
        { code: 'uz', label: 'UZ' },
    ];

    return (
        <div className={`flex items-center space-x-4 border-l pl-4 ml-4 ${mode === 'dark' ? 'border-gray-600' : 'border-gray-500/30'}`}>
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`font-semibold text-sm transition-colors duration-300 ${language === lang.code ? (mode === 'light' ? 'text-red-700' : 'text-white') : (mode === 'light' ? 'text-gray-500 hover:text-red-700' : 'text-gray-400 hover:text-white')}`}
                >
                    {lang.label}
                </button>
            ))}
        </div>
    );
};

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const { t } = useContext(LanguageContext);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    
    useEffect(() => {
        document.body.classList.toggle('overflow-hidden', isMenuOpen);
        return () => {
            document.body.classList.remove('overflow-hidden');
        };
    }, [isMenuOpen]);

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

    const handleMenuLinkClick = (id: string) => {
        setIsMenuOpen(false);
        scrollToSection(id);
    };

    const navLinks = [
        { id: 'about', label: t.header.about },
        { id: 'services', label: t.header.services },
        { id: 'why-us', label: t.header.whyUs },
        { id: 'partners', label: t.header.partners },
        { id: 'testimonials', label: t.header.testimonials },
    ];

    return (
        <>
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
                <div className="container mx-auto px-6 h-20 flex justify-between items-center">
                    <button onClick={() => scrollToSection('hero')} className="group flex items-center space-x-4 cursor-pointer" aria-label="Go to top">
                        {/* ЛОГО: белый до скролла, чёрный после */}
                        <Logo isScrolled={isScrolled} />
                    </button>
                    
                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center">
                        <div className="flex items-center space-x-8">
                            {navLinks.map(link => (
                                <NavLink key={link.id} sectionId={link.id} onClick={scrollToSection} isScrolled={isScrolled}>{link.label}</NavLink>
                            ))}
                        </div>
                        <div className="ml-8">
                            <button 
                                onClick={() => scrollToSection('contact')} 
                                className={`font-semibold px-6 py-2.5 rounded-md transition-all duration-300 border-2 ${isScrolled ? 'bg-red-700 border-red-700 text-white hover:bg-red-800 hover:border-red-800' : 'bg-transparent border-white text-white hover:bg-white hover:text-gray-800'}`}
                            >
                                {t.header.contact}
                            </button>
                        </div>
                        <LanguageSwitcher mode={isScrolled ? 'light' : 'dark'} />
                    </nav>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(true)} aria-label={t.header.openMenu} className={`p-2 rounded-md ${isScrolled ? 'text-gray-800' : 'text-white'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Panel */}
            <div 
                className={`fixed inset-0 z-[100] transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
                role="dialog"
                aria-modal="true"
            >
                <div className="absolute inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)}></div>
                <div className="relative z-10 w-4/5 max-w-sm ml-auto h-full bg-[#111111] p-6 flex flex-col shadow-2xl">
                    <div className="flex justify-between items-center mb-10">
                        <span className="text-xl font-bold tracking-wider text-white">MENU</span>
                        <button onClick={() => setIsMenuOpen(false)} aria-label={t.header.closeMenu} className="p-2 text-gray-400 hover:text-white">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <nav className="flex flex-col items-start space-y-8">
                        {navLinks.map(link => (
                            <NavLink key={link.id} sectionId={link.id} onClick={handleMenuLinkClick} isScrolled={false} mobile={true}>{link.label}</NavLink>
                        ))}
                    </nav>

                    <div className="mt-auto">
                        <button 
                            onClick={() => handleMenuLinkClick('contact')} 
                            className="w-full font-semibold px-6 py-3 rounded-md transition-all duration-300 bg-red-700 border-red-700 text-white hover:bg-red-800"
                        >
                            {t.header.contact}
                        </button>
                        <div className="mt-6 pt-6 border-t border-gray-700 flex justify-center">
                            <LanguageSwitcher mode="dark" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
