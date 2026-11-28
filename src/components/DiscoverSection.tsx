import { motion } from 'framer-motion';
import DestinationCard from './DestinationCard';
import { Link } from 'react-router-dom';

const destinations = [
    {
        id: 1,
        title: "Amalfi Coast",
        country: "Italy",
        image: "/images/amalfi.jpg"
    },
    {
        id: 2,
        title: "Santorini",
        country: "Greece",
        image: "/images/santorini.jpg"
    },
    {
        id: 3,
        title: "Bali",
        country: "Indonesia",
        image: "/images/bali.jpg"
    },
    {
        id: 4,
        title: "Maldives",
        country: "Maldives",
        image: "/images/hero-bg.jpg"
    }
];

export default function DiscoverSection() {
    return (
        <section className="py-12 px-6 md:px-20 bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-4xl md:text-5xl font-serif text-[#1A3C34] mb-4">
                            Discover Your Next <br /> Adventure
                        </h2>
                        <p className="text-gray-500 max-w-xl">
                            Explore handpicked destinations and find the perfect spot for your next escape.
                        </p>
                    </motion.div>
                    <Link to="/destinations" className="mt-6 md:mt-0 text-[#1A3C34] font-medium border-b-2 border-[#C5A059] pb-1 hover:text-[#C5A059] transition-colors">
                        View all destinations
                    </Link>
                </div>

                <div className="flex flex-col md:flex-row gap-6 h-auto md:h-[600px]">

                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-[60%] h-[300px] md:h-full"
                    >
                        <DestinationCard
                            id={destinations[0].id}
                            image={destinations[0].image}
                            title={destinations[0].title}
                            country={destinations[0].country}
                        />
                    </motion.div>

                    <div className="w-full md:w-[40%] flex flex-col gap-6 h-full">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="h-[250px] md:h-1/2"
                        >
                            <DestinationCard
                                id={destinations[1].id}
                                image={destinations[1].image}
                                title={destinations[1].title}
                                country={destinations[1].country}
                            />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="h-[250px] md:h-1/2"
                        >
                            <DestinationCard
                                id={destinations[2].id}
                                image={destinations[2].image}
                                title={destinations[2].title}
                                country={destinations[2].country}
                            />
                        </motion.div>
                    </div>

                </div>

            </div>
        </section >
    );
}