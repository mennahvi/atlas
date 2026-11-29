import { useState } from 'react';
import { useBookingStore } from '../store/bookingStore';
import { useBookingsStore } from '../store/bookingsStore';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Calendar } from 'lucide-react';

export default function BookingPage() {
    const { hotel, room, checkIn, checkOut } = useBookingStore();
    const addBooking = useBookingsStore((state) => state.addBooking);
    const navigate = useNavigate();
    const [step, setStep] = useState(1);

    const [guestData, setGuestData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        requests: ''
    });

    if (!hotel || !room) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center pt-20">
                <h1 className="text-2xl font-serif text-[#1A3C34] mb-4">No booking data found</h1>
                <Link to="/" className="text-[#C5A059] hover:underline">Go back to Home</Link>
            </div>
        );
    }

    const handleNext = () => setStep((prev) => Math.min(prev + 1, 4));
    const handleBack = () => setStep((prev) => Math.max(prev - 1, 1));

    return (
        <div className="min-h-screen bg-[#FDFBF7] pt-32 pb-20 px-6 md:px-20">
            <div className="max-w-4xl mx-auto">

                <button onClick={() => navigate(-1)} className="inline-flex items-center text-[#1A3C34] hover:text-[#C5A059] mb-8 font-medium">
                    <ArrowLeft size={16} className="mr-2" /> Back
                </button>

                <div className="flex items-center justify-between mb-12 relative">
                    <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 -z-10"></div>
                    {[1, 2, 3, 4].map((num) => (
                        <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${step >= num ? 'bg-[#1A3C34] text-white' : 'bg-gray-200 text-gray-500'}`}>
                            {step > num ? <Check size={18} /> : num}
                        </div>
                    ))}
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                    {step === 1 && (
                        <div>
                            <h2 className="text-2xl font-serif text-[#1A3C34] mb-6">Review your selection</h2>
                            <div className="flex gap-6 mb-6">
                                <img src={hotel.image} alt={hotel.name} className="w-32 h-32 object-cover rounded-xl" />
                                <div>
                                    <h3 className="text-xl font-bold text-[#1A3C34]">{hotel.name}</h3>
                                    <p className="text-gray-500">{room.name}</p>
                                    <div className="flex gap-4 mt-2 text-sm text-gray-600">
                                        <span className="flex items-center"><Calendar size={14} className="mr-1" /> {checkIn} to {checkOut}</span>
                                    </div>
                                    <p className="text-2xl font-bold text-[#1A3C34] mt-2">${room.price}</p>
                                </div>
                            </div>
                            <button onClick={handleNext} className="w-full bg-[#C5A059] text-white py-4 rounded-full font-bold hover:bg-[#b08d4a]">Continue to Guest Details</button>
                        </div>
                    )}

                    {step === 2 && (
                        <div>
                            <h2 className="text-2xl font-serif text-[#1A3C34] mb-6">Guest Information</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                                <input type="text" placeholder="First Name" value={guestData.firstName} onChange={(e) => setGuestData({ ...guestData, firstName: e.target.value })} className="border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" />
                                <input type="text" placeholder="Last Name" value={guestData.lastName} onChange={(e) => setGuestData({ ...guestData, lastName: e.target.value })} className="border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" />
                                <input type="email" placeholder="Email Address" value={guestData.email} onChange={(e) => setGuestData({ ...guestData, email: e.target.value })} className="border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" />
                                <input type="tel" placeholder="Phone Number" value={guestData.phone} onChange={(e) => setGuestData({ ...guestData, phone: e.target.value })} className="border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" />
                            </div>
                            <textarea placeholder="Special Requests (Optional)" value={guestData.requests} onChange={(e) => setGuestData({ ...guestData, requests: e.target.value })} className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059] h-24 mb-6"></textarea>
                            <div className="flex gap-4">
                                <button onClick={handleBack} className="w-1/3 bg-gray-200 text-[#1A3C34] py-4 rounded-full font-bold hover:bg-gray-300">Back</button>
                                <button onClick={handleNext} className="w-2/3 bg-[#C5A059] text-white py-4 rounded-full font-bold hover:bg-[#b08d4a]">Review Booking</button>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div>
                            <h2 className="text-2xl font-serif text-[#1A3C34] mb-6">Confirm your booking</h2>
                            <div className="bg-[#FDFBF7] p-6 rounded-2xl mb-6">
                                <div className="flex justify-between mb-2"><span className="text-gray-500">Hotel</span><span className="font-bold">{hotel.name}</span></div>
                                <div className="flex justify-between mb-2"><span className="text-gray-500">Room</span><span className="font-bold">{room.name}</span></div>
                                <div className="flex justify-between mb-2"><span className="text-gray-500">Dates</span><span className="font-bold">{checkIn} - {checkOut}</span></div>
                                <div className="flex justify-between mb-2"><span className="text-gray-500">Guest</span><span className="font-bold">{guestData.firstName} {guestData.lastName}</span></div>
                                <div className="flex justify-between border-t border-gray-200 pt-4 mt-4"><span className="text-lg font-bold">Total</span><span className="text-2xl font-bold text-[#1A3C34]">${room.price}</span></div>
                            </div>
                            <div className="flex gap-4">
                                <button onClick={handleBack} className="w-1/3 bg-gray-200 text-[#1A3C34] py-4 rounded-full font-bold hover:bg-gray-300">Back</button>
                                <button
                                    onClick={() => {
                                        addBooking({
                                            id: `ATL-${Math.floor(Math.random() * 100000)}`,
                                            hotelName: hotel.name,
                                            roomName: room.name,
                                            checkIn: checkIn,
                                            checkOut: checkOut,
                                            price: room.price,
                                            image: hotel.image
                                        });
                                        handleNext();
                                    }}
                                    className="w-2/3 bg-[#1A3C34] text-white py-4 rounded-full font-bold hover:bg-[#112822]"
                                >
                                    Confirm Booking
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 4 && (
                        <div className="text-center py-10">
                            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Check size={40} />
                            </div>
                            <h2 className="text-3xl font-serif text-[#1A3C34] mb-2">Booking Confirmed!</h2>
                            <p className="text-gray-500 mb-6">Your reservation at {hotel.name} is confirmed.</p>
                            <div className="bg-[#FDFBF7] p-4 rounded-xl inline-block mb-8">
                                <p className="text-sm text-gray-500">Booking Reference</p>
                                <p className="text-2xl font-bold text-[#C5A059]">ATL-{Math.floor(Math.random() * 100000)}</p>
                            </div>
                            <br />
                            <Link to="/my-bookings" className="bg-[#1A3C34] text-white px-8 py-3 rounded-full font-bold hover:bg-[#C5A059]">View My Bookings</Link>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}