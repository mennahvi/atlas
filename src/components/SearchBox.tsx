import { MapPin, Calendar, Users, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { destinationsData } from '../data/destinations';

export default function SearchBox() {
    const navigate = useNavigate();
    const [destination, setDestination] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const filteredDestinations = destinationsData.filter(dest => 
        dest.title.toLowerCase().includes(destination.toLowerCase()) || 
        dest.country.toLowerCase().includes(destination.toLowerCase())
    );

    const handleSelect = (title: string) => {
        setDestination(title);
        setShowSuggestions(false);
    };

    return (
        <div className="absolute bottom-19 md:bottom-10 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-30">
            <div className="relative">
                <div className="bg-white p-1 md:p-1 rounded-full shadow-2xl flex flex-row items-center justify-between border border-gray-100">
                    
                    <div className="flex items-center px-2 md:px-6 w-1/3 min-w-[100px]">
                        <MapPin className="text-[#C5A059] mr-1 md:mr-3 shrink-0" size={14} />
                        <div className="flex flex-col w-full">
                            <span className="text-[8px] md:text-[10px] uppercase text-gray-500 font-semibold">Destination</span>
                            <input 
                                type="text" 
                                placeholder="Where to?" 
                                value={destination}
                                onChange={(e) => {
                                    setDestination(e.target.value);
                                    setShowSuggestions(true);
                                }}
                                onFocus={() => setShowSuggestions(true)}
                                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                                className="outline-none bg-transparent text-[#1A3C34] font-medium w-full text-xs md:text-base placeholder-gray-400" 
                            />
                        </div>
                    </div>

                    <div className="flex items-center px-2 md:px-6 border-l border-gray-200 w-1/3 min-w-[100px]">
                        <Calendar className="text-[#C5A059] mr-1 md:mr-3 shrink-0" size={14} />
                        <div className="flex flex-col w-full">
                            <span className="text-[8px] md:text-[10px] uppercase text-gray-500 font-semibold">Dates</span>
                            <input type="text" placeholder="Add dates" className="outline-none bg-transparent text-[#1A3C34] font-medium w-full text-xs md:text-base" />
                        </div>
                    </div>

                    <div className="flex items-center px-2 md:px-6 border-l border-gray-200 w-1/3 min-w-[100px]">
                        <Users className="text-[#C5A059] mr-1 md:mr-3 shrink-0" size={14} />
                        <div className="flex flex-col w-full">
                            <span className="text-[8px] md:text-[10px] uppercase text-gray-500 font-semibold">Guests</span>
                            <input type="text" placeholder="Guests" className="outline-none bg-transparent text-[#1A3C34] font-medium w-full text-xs md:text-base" />
                        </div>
                    </div>

                    <button 
                        onClick={() => navigate(`/search?destination=${destination}`)}
                        className="bg-[#1A3C34] hover:bg-[#112822] transition-colors text-white p-2 md:p-4 rounded-full flex items-center justify-center shrink-0 ml-1"
                    >
                        <Search size={16} className="md:w-6 md:h-6" />
                    </button>
                </div>

                <AnimatePresence>
                    {showSuggestions && destination.length > 0 && filteredDestinations.length > 0 && (
                        <motion.div 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-4 md:left-8 mt-2 w-[250px] md:w-[300px] bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden z-[100]"
                        >
                            <div className="max-h-[250px] overflow-y-auto">
                                {filteredDestinations.map((dest) => (
                                    <button
                                        key={dest.id}
                                        onClick={() => handleSelect(dest.title)}
                                        className="w-full text-left px-4 py-3 hover:bg-[#FDFBF7] transition-colors flex items-center border-b border-gray-50 last:border-0"
                                    >
                                        <MapPin size={14} className="text-[#C5A059] mr-3 shrink-0" />
                                        <div>
                                            <span className="block text-sm font-medium text-[#1A3C34]">{dest.title}</span>
                                            <span className="block text-xs text-gray-400">{dest.country}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}