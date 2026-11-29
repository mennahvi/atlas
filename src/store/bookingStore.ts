import { create } from 'zustand';

interface Room {
    id: number;
    name: string;
    price: number;
}

interface Hotel {
    id: number;
    name: string;
    image: string;
}

interface BookingState {
    hotel: Hotel | null;
    room: Room | null;
    checkIn: string;
    checkOut: string;
    setBooking: (hotel: Hotel, room: Room, checkIn: string, checkOut: string) => void;
    clearBooking: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
    hotel: null,
    room: null,
    checkIn: '',
    checkOut: '',
    setBooking: (hotel, room, checkIn, checkOut) => set({ hotel, room, checkIn, checkOut }),
    clearBooking: () => set({ hotel: null, room: null, checkIn: '', checkOut: '' }),
}));