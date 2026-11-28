import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Utensils, Waves } from 'lucide-react';
import { destinationsData } from '../data/destinations';

export default function DestinationDetails() {
    const { id } = useParams();
    const destId = Number(id);
    const destination = destinationsData.find(d => d.id === destId);

    if (!destination) {
        return <div className="min-h-screen flex items-center justify-center">Destination not found</div>;
    }

    return (
        <div className="min-h-screen bg-[#FDFBF7] pb-20">
            <div className="relative h-[60vh] w-full">
                <img
                    src={destination.image}
                    alt={destination.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40"></div>

                <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-serif text-white mb-4"
                    >
                        {destination.title}
                    </motion.h1>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="flex items-center text-white/90"
                    >
                        <MapPin size={20} className="mr-2" />
                        <span className="text-lg">{destination.country}</span>
                    </motion.div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-20 -mt-10 relative z-10">
                <Link to="/destinations" className="inline-flex items-center text-[#1A3C34] hover:text-[#C5A059] bg-white px-4 py-2 rounded-full shadow-md mb-8 font-medium">
                    <ArrowLeft size={16} className="mr-2" /> Back to Destinations
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2">
                        <h2 className="text-3xl font-serif text-[#1A3C34] mb-4">About {destination.title}</h2>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            {destination.description}
                        </p>
                        <h3 className="text-2xl font-serif text-[#1A3C34] mb-4">Top Experiences</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center">
                                <Waves className="text-[#C5A059] mr-3" />
                                <span className="font-medium">Sunset Sailing</span>
                            </div>
                            <div className="bg-white p-4 rounded-2xl shadow-sm flex items-center">
                                <Utensils className="text-[#C5A059] mr-3" />
                                <span className="font-medium">Wine Tasting</span>
                            </div>
                        </div>

                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-lg h-fit">
                        <h3 className="text-xl font-serif text-[#1A3C34] mb-4">Average Prices</h3>
                        <div className="flex justify-between items-center py-2 border-b border-gray-100">
                            <span className="text-gray-500">Average Nightly Rate</span>
                            <span className="font-semibold text-[#1A3C34]">{destination.avgPrice}</span>
                        </div>
                        <button className="w-full mt-6 bg-[#1A3C34] text-white py-3 rounded-full hover:bg-[#C5A059] transition-colors">
                            View Available Hotels
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}