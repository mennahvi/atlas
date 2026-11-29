export interface Destination {
    id: number;
    title: string;
    country: string;
    image: string;
    date: string;
    duration: string;
    price: string;
    description?: string;
    avgPrice?: string;
}

export const destinationsData: Destination[] = [
    { id: 1, title: "Amalfi Coast", country: "Italy", image: "/images/amalfi.jpg", date: "May 15 - May 22", duration: "7 Days", price: "$1,200" },
    { id: 2, title: "Santorini", country: "Greece", image: "/images/santorini.jpg", date: "Jun 10 - Jun 17", duration: "7 Days", price: "$1,500" },
    { id: 3, title: "Bali", country: "Indonesia", image: "/images/bali.jpg", date: "Jul 05 - Jul 15", duration: "10 Days", price: "$950" },
    { id: 4, title: "Maldives", country: "Maldives", image: "/images/maldives.jpg", date: "Aug 20 - Aug 27", duration: "7 Days", price: "$2,800" },
    { id: 5, title: "Kyoto", country: "Japan", image: "/images/kyoto.jpg", date: "Apr 01 - Apr 10", duration: "10 Days", price: "$2,100" },
    { id: 6, title: "Istanbul", country: "Turkey", image: "/images/istanbul.jpg", date: "Sep 12 - Sep 18", duration: "6 Days", price: "$800" },
    { id: 7, title: "Tulum", country: "Mexico", image: "/images/tulum.jpg", date: "Nov 05 - Nov 12", duration: "7 Days", price: "$1,100" },
    { id: 8, title: "Lofoten", country: "Norway", image: "/images/norway.jpg", date: "Feb 10 - Feb 17", duration: "7 Days", price: "$1,800" },
    { id: 9, title: "Sri Lanka", country: "Sri Lanka", image: "/images/srilanka.jpg", date: "Jan 15 - Jan 25", duration: "10 Days", price: "$1,300" },
    { id: 10, title: "Marrakech", country: "Morocco", image: "/images/marrakech.jpg", date: "Mar 05 - Mar 10", duration: "5 Days", price: "$700" },
    { id: 11, title: "Reykjavik", country: "Iceland", image: "/images/reykjavik.jpg", date: "Oct 10 - Oct 17", duration: "7 Days", price: "$2,200" },
    { id: 12, title: "Sydney", country: "Australia", image: "/images/sydney.jpg", date: "Dec 20 - Dec 30", duration: "10 Days", price: "$3,000" },
    { id: 13, title: "Rio de Janeiro", country: "Brazil", image: "/images/rio.jpg", date: "Feb 20 - Feb 28", duration: "8 Days", price: "$1,600" },
    { id: 14, title: "Banff", country: "Canada", image: "/images/canada.jpg", date: "Jul 15 - Jul 22", duration: "7 Days", price: "$1,900" }
];