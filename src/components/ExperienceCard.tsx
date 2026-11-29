import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ExperienceCardProps {
    image: string;
    title: string;
}

export default function ExperienceCard({ image, title }: ExperienceCardProps) {
    return (
        <div className="flex flex-col items-center justify-center group cursor-pointer w-[20vw] md:w-[200px] flex-shrink-0 -ml-[4vw] md:-ml-10 first:ml-0">
            <motion.div
                whileHover={{ scale: 1.05, zIndex: 20 }}
                className="relative w-full h-[200px] md:h-[300px] rounded-t-full rounded-b-3xl overflow-hidden border-2 md:border-4 border-[#FDFBF7] shadow-2xl transition-all duration-500"
            >
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-500"></div>

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-1 md:p-4">
                    <h3 className="text-[11px] leading-tight md:text-3xl font-serif text-white mb-1 md:mb-2">{title}</h3>
                    <ArrowRight className="text-white w-4 h-4 md:w-8 md:h-8" />
                </div>
            </motion.div>
        </div>
    );
}