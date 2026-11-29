import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { destinationsData } from '../data/destinations';

export default function Destinations() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(
        () => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
    );

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        const update = () => setIsMobile(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    const activeFlex = isMobile ? 12 : 6;

    return (
        <div className="min-h-screen bg-[#1A3C34]">
            <div className="bg-[#1A3C34] pt-32 pb-16 px-6 md:px-20 text-center">
                <h1 className="text-5xl md:text-7xl font-serif text-white mb-6">
                    Curated Journeys
                </h1>
                <p className="text-white/70 max-w-2xl mx-auto">
                    Hover over the panels to explore our exclusive travel packages.
                </p>
            </div>

            <div className="px-4 md:px-10 pt-2 pb-10 flex flex-col justify-center">g
                <div className="flex flex-row w-full h-[60vh] md:h-[70vh] gap-1 md:gap-2 overflow-hidden rounded-[2rem] shadow-2xl">
                    {destinationsData.map((dest, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <motion.div
                                key={dest.id}
                                onMouseEnter={() => { if (!isMobile) setActiveIndex(index); }}
                                className={`relative rounded-2xl overflow-hidden cursor-pointer flex-shrink-0 ${isActive ? 'flex-[6]' : 'flex-[1]'
                                    }`}
                                animate={{ flex: isActive ? activeFlex : 1 }}
                                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                            >
                                <Link
                                    to={`/destinations/${dest.id}`}
                                    className="block w-full h-full"
                                    onClick={(e) => {
                                        if (isMobile && !isActive) {
                                            e.preventDefault();
                                            setActiveIndex(index);
                                        }
                                    }}
                                >
                                    <img
                                        src={dest.image}
                                        alt={dest.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                    />
                                    <div className={`absolute inset-0 transition-colors duration-500 ${isActive ? 'bg-black/30' : 'bg-black/60 hover:bg-black/40'}`}></div>

                                    <div className="absolute inset-0 flex flex-col justify-between p-2 md:p-6">
                                        <div className={`${isActive ? 'flex' : 'hidden md:flex'} justify-end`}>
                                            <div className="bg-white/20 backdrop-blur-md p-2 rounded-full">
                                                <span className="text-white text-xs font-bold">{dest.price}</span>
                                            </div>
                                        </div>

                                        <div>
                                            {isActive ? (
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.4, delay: 0.2 }}
                                                    className="bg-white/10 backdrop-blur-md border border-white/20 p-3 md:p-5 rounded-2xl w-full max-w-sm ml-auto md:ml-0"
                                                >
                                                    <p className="text-[#C5A059] text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1">{dest.country}</p>
                                                    <h3 className="text-lg md:text-3xl font-serif text-white mb-2 md:mb-3 whitespace-nowrap">{dest.title}</h3>

                                                    <div className="space-y-2 mb-3 md:mb-4">
                                                        <div className="flex items-center text-white/80 text-xs md:text-sm">
                                                            <Calendar size={14} className="mr-2 text-[#C5A059] shrink-0" />
                                                            <span>{dest.date}</span>
                                                        </div>
                                                        <div className="flex items-center text-white/80 text-xs md:text-sm">
                                                            <Clock size={14} className="mr-2 text-[#C5A059] shrink-0" />
                                                            <span>{dest.duration}</span>
                                                        </div>
                                                    </div>

                                                    <button className="bg-[#C5A059] text-white px-3 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium hover:bg-white hover:text-[#1A3C34] transition-colors w-full">
                                                        Explore Trip
                                                    </button>
                                                </motion.div>
                                            ) : (
                                                <div className="h-full flex items-end justify-center pb-4">
                                                    <p className="text-white font-serif text-[10px] md:text-xl writing-vertical-rl max-md:[writing-mode:vertical-rl] rotate-180 tracking-widest whitespace-nowrap opacity-80">
                                                        {dest.title}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}