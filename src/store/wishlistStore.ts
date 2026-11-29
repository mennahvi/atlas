import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
    items: number[];
    addToWishlist: (id: number) => void;
    removeFromWishlist: (id: number) => void;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set) => ({
            items: [],
            addToWishlist: (id) => set((state) => ({ items: [...state.items, id] })),
            removeFromWishlist: (id) => set((state) => ({ items: state.items.filter((item) => item !== id) })),
        }),
        { name: 'atlas-wishlist' }
    )
);