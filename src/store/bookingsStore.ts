import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface Booking {
    id: string;
    hotelName: string;
    roomName: string;
    checkIn: string;
    checkOut: string;
    price: number;
    image: string;
}

interface BookingsState {
    bookings: Booking[];
    addBooking: (booking: Booking) => void;
}

export const useBookingsStore = create<BookingsState>()(
    persist(
        (set) => ({
            bookings: [],
            addBooking: (booking) => set((state) => ({ bookings: [...state.bookings, booking] })),
        }),
        { name: 'atlas-bookings' }
    )
);