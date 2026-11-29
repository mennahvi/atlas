import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, MapPin, Check, ArrowLeft, Users, Maximize, Bed, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { hotelsData } from '../data/hotels';
import { useBookingStore } from '../store/bookingStore';

export default function HotelDetails() {
    const { id } = useParams();
    const hotel = hotelsData.find(h => h.id === Number(id));
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const navigate = useNavigate();
    const setBooking = useBookingStore((state) => state.setBooking);

    if (!hotel) {
        return <div className="min-h-screen flex items-center justify-center">Hotel not found</div>;
    }

    const handleBook = (room: any) => {
        setBooking(
            { id: hotel.id, name: hotel.name, image: hotel.image },
            room,
            '2024-12-01',
            '2024-12-05'
        );
        navigate('/booking');
    };

    return (
        <div className="min-h-screen bg-[#FDFBF7] pb-20">

            <div className="relative h-[60vh] w-full">
                <img src={hotel.gallery[0]} alt={hotel.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/30"></div>

                <div className="absolute top-28 left-6 md:left-20 z-10">
                    <Link to="/" className="inline-flex items-center text-[#1A3C34] bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-md font-medium hover:bg-white transition-colors">
                        <ArrowLeft size={16} className="mr-2" /> Back
                    </Link>
                </div>

                <div className="absolute bottom-10 left-6 md:left-20 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                        <Star size={20} className="text-[#C5A059] fill-[#C5A059]" />
                        <span className="text-xl font-semibold">{hotel.rating}</span>
                        <span className="text-white/80">({hotel.reviews} reviews)</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-serif mb-2">{hotel.name}</h1>
                    <div className="flex items-center text-white/90">
                        <MapPin size={18} className="mr-2" />
                        <span className="text-lg">{hotel.location}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-20 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-12">

                <div className="lg:col-span-2">

                    <div className="grid grid-cols-3 gap-2 mb-12 h-48">
                        {hotel.gallery.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`Gallery ${index}`}
                                onClick={() => setSelectedImage(img)}
                                className="w-full h-full object-cover rounded-xl cursor-pointer hover:opacity-80 transition-opacity"
                            />
                        ))}
                    </div>

                    <h2 className="text-3xl font-serif text-[#1A3C34] mb-4">About the Hotel</h2>
                    <p className="text-gray-600 leading-relaxed mb-10 text-lg">
                        {hotel.description}
                    </p>

                    <h3 className="text-2xl font-serif text-[#1A3C34] mb-6">Amenities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
                        {hotel.amenities.map((amenity, index) => (
                            <div key={index} className="flex items-center text-gray-700">
                                <Check size={18} className="text-[#C5A059] mr-2" />
                                <span>{amenity}</span>
                            </div>
                        ))}
                    </div>

                    <h3 className="text-2xl font-serif text-[#1A3C34] mb-6">Available Rooms</h3>
                    <div className="flex flex-col gap-4">
                        {hotel.rooms.map((room) => (
                            <div key={room.id} className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h4 className="text-xl font-serif text-[#1A3C34] mb-2">{room.name}</h4>
                                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                                        <span className="flex items-center"><Users size={16} className="mr-1" /> {room.capacity} Guests</span>
                                        <span className="flex items-center"><Maximize size={16} className="mr-1" /> {room.size}</span>
                                        <span className="flex items-center"><Bed size={16} className="mr-1" /> {room.bed}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end w-full md:w-auto">
                                    <div className="mb-2">
                                        <span className="text-2xl font-semibold text-[#1A3C34]">${room.price}</span>
                                        <span className="text-gray-500 text-sm"> / night</span>
                                    </div>
                                    <button
                                        onClick={() => handleBook(room)}
                                        className="bg-[#C5A059] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#b08d4a] transition-colors w-full md:w-auto"
                                    >
                                        Select Room
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-3xl shadow-xl sticky top-32 border border-gray-100">
                        <h3 className="text-2xl font-serif text-[#1A3C34] mb-2">Book your stay</h3>
                        <div className="flex items-end space-x-2 mb-6">
                            <span className="text-4xl font-semibold text-[#1A3C34]">${hotel.price}</span>
                            <span className="text-gray-500 mb-1">/ night</span>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div className="border border-gray-200 rounded-xl p-3">
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Check In</label>
                                <input type="text" placeholder="Select date" className="w-full outline-none text-[#1A3C34] font-medium" />
                            </div>
                            <div className="border border-gray-200 rounded-xl p-3">
                                <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Check Out</label>
                                <input type="text" placeholder="Select date" className="w-full outline-none text-[#1A3C34] font-medium" />
                            </div>
                        </div>

                        <button
                            onClick={() => handleBook(hotel.rooms[0])}
                            className="w-full bg-[#1A3C34] text-white py-4 rounded-full font-semibold hover:bg-[#C5A059] transition-colors shadow-lg"
                        >
                            Reserve Now
                        </button>
                        <p className="text-center text-xs text-gray-400 mt-4">You won't be charged yet</p>
                    </div>
                </div>

            </div>

            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button className="absolute top-6 right-6 text-white hover:text-[#C5A059]">
                            <X size={32} />
                        </button>
                        <motion.img
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            src={selectedImage}
                            alt="Enlarged"
                            className="max-w-full max-h-[90vh] object-contain rounded-lg"
                        />
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
}