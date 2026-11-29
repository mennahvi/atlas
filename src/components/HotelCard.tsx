import { useState } from 'react';
import { Star, Heart, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useWishlistStore } from '../store/wishlistStore';

interface HotelCardProps {
    image: string;
    name: string;
    location: string;
    rating: number;
    reviews: number;
    price: number;
}

export default function HotelCard({ image, name, location, rating, reviews, price }: HotelCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);

    return (
        <motion.div
            whileHover={{ y: -5 }}
            className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 flex flex-col h-full relative"
        >
            <div className="relative h-[60%] overflow-hidden">
                <motion.img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover absolute inset-0"
                    style={{ width: '120%', left: '-10%' }}
                    whileHover={{ x: '-10%' }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                />

                <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2.5 rounded-full text-[#1A3C34] hover:bg-white transition-colors duration-300 z-10"
                >
                    <motion.div
                        animate={isWishlisted ? { scale: [1, 1.4, 1] } : { scale: 1 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Heart
                            size={18}
                            className={`transition-colors duration-300 ${isWishlisted ? 'fill-[#C5A059] text-[#C5A059]' : 'text-[#1A3C34]'}`}
                        />
                    </motion.div>
                </motion.button>
            </div>

            <div className="p-6 flex flex-col flex-grow justify-between bg-white">
                <div>
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-serif text-[#1A3C34] leading-tight group-hover:text-[#C5A059] transition-colors">{name}</h3>
                        <div className="flex items-center bg-[#FDFBF7] px-2 py-1 rounded-lg shrink-0 ml-2">
                            <Star size={12} className="text-[#C5A059] fill-[#C5A059] mr-1" />
                            <span className="text-xs font-semibold text-[#1A3C34]">{rating}</span>
                        </div>
                    </div>
                    <div className="flex items-center text-gray-500 text-sm mb-4">
                        <MapPin size={14} className="mr-1" />
                        <span>{location}</span>
                    </div>
                </div>

                <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                        <span className="text-xl font-semibold text-[#1A3C34]">${price}</span>
                        <span className="text-xs text-gray-500"> / night</span>
                    </div>
                    <button className="bg-[#1A3C34] text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-[#C5A059] transition-colors">
                        Details
                    </button>
                </div>
            </div>
        </motion.div>
    );
}