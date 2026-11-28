import { motion } from 'framer-motion';
import { Star, Heart, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hotelsData } from '../data/hotels';

export default function FeaturedStays() {
    return (
        <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-6 md:px-20 mb-8 flex justify-between items-end">
                <div>
                    <h2 className="text-4xl md:text-5xl font-serif text-[#1A3C34] mb-3">
                        Featured Stays
                    </h2>
                    <p className="text-gray-500 max-w-xl">
                        Experience unparalleled luxury at our handpicked resorts.
                    </p>
                </div>
                <Link to="/destinations" className="hidden md:flex items-center text-[#C5A059] hover:text-[#1A3C34] transition-colors font-medium">
                    View all stays <ArrowRight size={16} className="ml-2" />
                </Link>
            </div>

            <div className="flex flex-col gap-4">
                {hotelsData.map((hotel, index) => (
                    <motion.div
                        key={hotel.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="w-full relative group"
                    >
                        <div className="flex flex-col md:flex-row h-auto md:h-[180px] bg-[#1A3C34] overflow-hidden rounded-2xl">

                            <div className="w-full md:w-[50%] relative overflow-hidden h-[150px] md:h-full">
                                <img
                                    src={hotel.image}
                                    alt={hotel.name}
                                    className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700 ease-in-out"
                                />
                            </div>

                            <div className="w-full md:w-[50%] p-4 md:p-6 flex flex-row items-center justify-between relative">

                                <div className="flex flex-col justify-center h-full">
                                    <div className="flex items-center space-x-2 text-[#C5A059] mb-1">
                                        <Star size={12} className="fill-[#C5A059]" />
                                        <span className="text-xs font-semibold">{hotel.rating}</span>
                                        <span className="text-white/50 text-[10px]">({hotel.reviews} reviews)</span>
                                    </div>

                                    <h3 className="text-xl md:text-2xl font-serif text-white mb-1 leading-tight">
                                        {hotel.name}
                                    </h3>

                                    <div className="flex items-center text-white/60 text-xs">
                                        <MapPin size={12} className="mr-1" />
                                        <span>{hotel.location}</span>
                                    </div>
                                </div>

                                <div className="flex flex-col items-end justify-center h-full space-y-2">
                                    <button className="bg-white/10 backdrop-blur-md p-2 rounded-full text-white hover:bg-[#C5A059] transition-colors">
                                        <Heart size={16} />
                                    </button>
                                    <div className="text-right">
                                        <span className="text-lg font-semibold text-white block">${hotel.price}</span>
                                        <span className="text-white/50 text-[10px]"> / night</span>
                                    </div>
                                </div>

                            </div>

                            <div className="absolute bottom-3 right-4 md:right-6">
                                <Link to={`/hotels/${hotel.id}`} className="bg-[#C5A059] text-white px-4 py-1.5 rounded-full text-xs font-medium hover:bg-white hover:text-[#1A3C34] transition-colors inline-block">
                                    View Details
                                </Link>
                            </div>

                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}