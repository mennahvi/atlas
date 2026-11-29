import { motion } from 'framer-motion';

interface OfferCardProps {
    image: string;
    title: string;
    description: string;
    discount: string;
    isReversed?: boolean;
}

export default function OfferCard({ image, title, description, discount, isReversed }: OfferCardProps) {
    return (
        <div className="relative w-full h-[360px] md:h-[600px] overflow-hidden group">

            <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[2s] ease-out group-hover:scale-105"
                style={{ backgroundImage: `url(${image})` }}>
            </div>

            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>

            <div className={`relative z-10 h-full max-w-7xl mx-auto px-6 md:px-20 flex flex-col justify-center ${isReversed ? 'items-end' : 'items-start'}`}>

                <motion.div
                    initial={{ opacity: 0, x: isReversed ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className={`bg-[#1A3C34]/60 backdrop-blur-sm border border-[#C5A059]/30 p-5 md:p-12 rounded-3xl max-w-md text-white ${isReversed ? 'text-right' : 'text-left'}`}
                >
                    <div className="inline-block bg-[#C5A059] text-white px-3 md:px-4 py-1 rounded-full font-bold text-xs md:text-sm mb-3 md:mb-6">
                        {discount}
                    </div>

                    <h3 className="text-xl md:text-5xl font-serif mb-2 md:mb-4 leading-tight">{title}</h3>
                    <p className="text-white/80 mb-4 md:mb-8 text-xs md:text-base leading-relaxed">
                        {description}
                    </p>

                    <button className="bg-white text-[#1A3C34] px-6 py-2 md:px-8 md:py-3 rounded-full text-xs md:text-sm font-semibold hover:bg-[#C5A059] hover:text-white transition-colors duration-300">
                        Claim Offer
                    </button>
                </motion.div>

            </div>
        </div>
    );
}