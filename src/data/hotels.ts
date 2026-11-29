export const hotelsData = [
    {
        id: 1,
        name: "Amanzoe Resort",
        location: "Santorini, Greece",
        rating: 4.9,
        reviews: 124,
        price: 850,
        image: "/images/aman1.jpg",
        description: "Amanzoe is a luxury resort situated on a serene hilltop in the Peloponnese. With private pools and panoramic views of the Aegean Sea, it offers an unparalleled retreat.",
        amenities: ["Free WiFi", "Infinity Pool", "Spa", "Restaurant", "Fitness Center", "Airport Shuttle"],
        gallery: ["/images/aman1.jpg", "/images/aman2.jpg", "/images/aman3.jpg"],
        rooms: [
            { id: 101, name: "Deluxe Villa", price: 850, capacity: 2, size: "75 sqm", bed: "1 King Bed" },
            { id: 102, name: "Premium Suite", price: 1200, capacity: 4, size: "110 sqm", bed: "2 King Beds" }
        ]
    },
    {
        id: 2,
        name: "Ubud Hanging Gardens",
        location: "Bali, Indonesia",
        rating: 4.8,
        reviews: 342,
        price: 420,
        image: "/images/ubud1.jpg",
        description: "Nestled in the heart of the Balinese jungle, this resort features iconic infinity pools and luxurious villas surrounded by lush rice terraces and ancient temples.",
        amenities: ["Free WiFi", "Jungle Pool", "Yoga Studio", "Spa", "Restaurant", "Nature Tours"],
        gallery: ["/images/ubud1.jpg", "/images/ubud2.jpg", "/images/ubud3.jpg"],
        rooms: [
            { id: 201, name: "Garden Villa", price: 420, capacity: 2, size: "60 sqm", bed: "1 Queen Bed" },
            { id: 202, name: "Riverside Suite", price: 650, capacity: 3, size: "90 sqm", bed: "1 King Bed" }
        ]
    }
];