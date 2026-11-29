import { Link } from 'react-router-dom';
import { useWishlistStore } from '../store/wishlistStore';
import { hotelsData } from '../data/hotels';
import { Star, MapPin, Trash2 } from 'lucide-react';

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlistStore();
  const savedHotels = hotelsData.filter(hotel => items.includes(hotel.id));

  return (
    <div className="pt-32 pb-20 px-6 md:px-20 min-h-screen bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-serif text-[#1A3C34] mb-8">Your Wishlist</h1>
        
        {savedHotels.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg mb-6">Your wishlist is empty.</p>
            <Link to="/" className="bg-[#1A3C34] text-white px-8 py-3 rounded-full hover:bg-[#C5A059]">Explore Hotels</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedHotels.map(hotel => (
              <div key={hotel.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 group">
                <div className="relative h-48 overflow-hidden">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <button 
                    onClick={() => removeFromWishlist(hotel.id)}
                    className="absolute top-4 right-4 bg-white/90 p-2 rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-1 mb-2">
                    <Star size={14} className="text-[#C5A059] fill-[#C5A059]" />
                    <span className="text-sm font-bold">{hotel.rating}</span>
                  </div>
                  <h3 className="text-xl font-serif text-[#1A3C34] mb-1">{hotel.name}</h3>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin size={14} className="mr-1" />
                    <span>{hotel.location}</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-100 pt-4">
                    <span className="text-xl font-bold text-[#1A3C34]">${hotel.price}</span>
                    <Link to={`/hotels/${hotel.id}`} className="text-[#C5A059] font-medium text-sm hover:text-[#1A3C34]">View Details</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}