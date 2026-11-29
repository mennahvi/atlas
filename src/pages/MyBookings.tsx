import { useBookingsStore } from '../store/bookingsStore';
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';

export default function MyBookings() {
  const { bookings } = useBookingsStore();

  return (
    <div className="pt-32 pb-20 px-6 md:px-20 min-h-screen bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-serif text-[#1A3C34] mb-8">My Bookings</h1>
        
        {bookings.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg mb-6">You have no bookings yet.</p>
            <Link to="/" className="bg-[#1A3C34] text-white px-8 py-3 rounded-full hover:bg-[#C5A059]">Find a Hotel</Link>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {bookings.map((booking) => (
              <div key={booking.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 items-center">
                <img src={booking.image} alt={booking.hotelName} className="w-full md:w-48 h-32 object-cover rounded-xl" />
                <div className="flex-grow">
                  <h3 className="text-2xl font-serif text-[#1A3C34] mb-2">{booking.hotelName}</h3>
                  <p className="text-gray-500 mb-2">{booking.roomName}</p>
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar size={16} className="mr-2 text-[#C5A059]" />
                    <span>{booking.checkIn} to {booking.checkOut}</span>
                  </div>
                </div>
                <div className="text-right w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-6">
                  <p className="text-sm text-gray-500 mb-1">Booking Ref: <span className="font-bold text-[#1A3C34]">{booking.id}</span></p>
                  <p className="text-xl font-bold text-[#1A3C34]">${booking.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}