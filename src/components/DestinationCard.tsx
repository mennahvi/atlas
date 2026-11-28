import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface DestinationCardProps {
    id: number;
    image: string;
    title: string;
    country: string;
}

export default function DestinationCard({ id, image, title, country }: DestinationCardProps) {
    return (
        <Link to={`/destinations/${id}`} className="group relative block w-full h-full rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A3C34]/90 via-[#1A3C34]/20 to-transparent"></div>

            <div className="absolute bottom-0 left-0 right-0 p-8 flex justify-between items-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <div>
                    <p className="text-[#C5A059] text-sm font-medium tracking-widest uppercase mb-1">{country}</p>
                    <h3 className="text-xl md:text-3xl font-serif text-white">{title}</h3>
                </div>
                <div className="bg-white/20 backdrop-blur-md p-3 rounded-full text-white transform opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                    <ArrowRight size={20} />
                </div>
            </div>
        </Link>
    );
}