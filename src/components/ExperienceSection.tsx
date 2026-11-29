import { motion } from 'framer-motion';
import ExperienceCard from './ExperienceCard';

const experiences = [
    { id: 1, title: "Beach Escapes", image: "/images/exp1.jpg" },
    { id: 2, title: "Mountain Retreats", image: "/images/exp2.jpg" },
    { id: 3, title: "City Breaks", image: "/images/exp3.jpg" },
    { id: 4, title: "Luxury Stays", image: "/images/exp4.jpg" },
    { id: 5, title: "Boutique Hotels", image: "/images/exp5.jpg" },
];

export default function ExperienceSection() {
    return (
        <section className="py-6 bg-[#FDFBF7] overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-20 mb-10 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-5xl font-serif text-[#1A3C34] mb-4"
                >
                    Discover by Experience
                </motion.h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-sm md:text-base">
                    Whether you seek relaxation on sandy beaches or adventure in the mountains, find the perfect vibe for your next trip.
                </p>
            </div>

            <div className="flex justify-center md:justify-start lg:justify-center items-center overflow-x-auto pb-8 px-4 scrollbar-hide">
                <div className="flex items-center justify-center md:justify-start lg:justify-center pl-4 md:pl-10">
                    {experiences.map((exp) => (
                        <ExperienceCard
                            key={exp.id}
                            image={exp.image}
                            title={exp.title}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}