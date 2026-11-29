import { useState } from 'react';
import { Globe, Phone, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import ReactCountryFlag from "react-country-flag";
import { motion, AnimatePresence } from 'framer-motion';

const languages = [
    { code: "US", name: "English (US)" },
    { code: "FR", name: "Français" },
    { code: "ES", name: "Español" },
    { code: "DE", name: "Deutsch" },
    { code: "SA", name: "العربية" },
];

interface NavbarProps {
    onLanguageChange: (lang: string) => void;
}

export default function Navbar({ onLanguageChange }: NavbarProps) {
    const [isLangOpen, setIsLangOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState(languages[0]);

    return (
        <div className="absolute top-0 left-0 right-0 z-50 w-full">
            <div className="flex items-start justify-between w-full">

                <Link to="/" className="bg-white px-4 md:px-8 pt-4 pb-6 md:pt-6 md:pb-8 rounded-br-[1.5rem] md:rounded-br-[2.5rem] shadow-sm z-10 relative">
                    <span className="text-lg md:text-2xl font-serif font-bold text-[#1A3C34] tracking-wider">
                        ATLAS
                    </span>
                </Link>

                <div className="flex flex-row max-md:flex-wrap items-center flex-1 justify-end md:justify-between px-1 md:px-8 pt-8 md:py-6 gap-1 md:gap-0">

                    <div className="flex flex-row items-center gap-1.5 md:gap-6 mx-auto text-[8px] md:text-[13px] font-medium text-white whitespace-nowrap">
                        <Link to="/" className="hover:text-[#C5A059] transition-colors">Home</Link>
                        <Link to="/destinations" className="hover:text-[#C5A059] transition-colors">Discover</Link>
                        <Link to="/destinations" className="hover:text-[#C5A059] transition-colors">Destinations</Link>
                        <Link to="/" className="hover:text-[#C5A059] transition-colors">Stays</Link>
                        <Link to="/wishlist" className="hover:text-[#C5A059] transition-colors">Wishlist</Link>
                        <a href="#offers" className="hover:text-[#C5A059] transition-colors">Offers</a>
                    </div>

                    <div className="flex items-center space-x-3 ml-4 max-md:ml-0 max-md:w-full max-md:justify-end max-md:space-x-2">

                        <Link to="/signin" className="text-white text-xs max-md:text-[9px] max-md:whitespace-nowrap font-medium hover:text-[#C5A059] transition-colors">
                            Sign In
                        </Link>
                        <Link to="/my-bookings" className="text-white text-xs max-md:text-[9px] max-md:whitespace-nowrap font-medium hover:text-[#C5A059] transition-colors">My Bookings</Link>

                        <div className="relative">
                            <button
                                onClick={() => setIsLangOpen(!isLangOpen)}
                                className="flex items-center space-x-1 text-white text-xs max-md:text-[9px] font-medium px-3 py-1.5 max-md:px-1.5 max-md:py-0.5 rounded-full hover:bg-white/20 transition-colors"
                            >
                                <Globe size={14} />
                                <span>{selectedLang.code}</span>
                                <ChevronDown size={12} className={`transition-transform duration-300 ${isLangOpen ? 'rotate-180' : ''}`} />
                            </button>

                            <AnimatePresence>
                                {isLangOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        transition={{ duration: 0.2 }}
                                        className="absolute top-full right-0 mt-2 w-40 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50"
                                    >
                                        {languages.map((lang, index) => (
                                            <button
                                                key={index}
                                                onClick={() => {
                                                    setSelectedLang(lang);
                                                    setIsLangOpen(false);
                                                    onLanguageChange(lang.code);
                                                }}
                                                className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-[#FDFBF7] transition-colors text-left"
                                            >
                                                <ReactCountryFlag countryCode={lang.code} svg style={{ width: '1.2em', height: '1.2em' }} />
                                                <span className="text-sm text-[#1A3C34] font-medium">{lang.name}</span>
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <button className="flex items-center space-x-2 max-md:space-x-1 bg-[#C5A059] text-white px-5 py-2 max-md:px-2.5 max-md:py-1 rounded-full text-xs max-md:text-[9px] max-md:whitespace-nowrap font-medium hover:bg-[#b08d4a] transition-all shadow-sm">
                            <span>Contact us</span>
                            <Phone size={12} />
                        </button>

                    </div>
                </div>
            </div>
        </div>
    );
}