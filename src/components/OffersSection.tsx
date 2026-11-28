import OfferCard from './OfferCard';

const offers = [
    {
        id: 1,
        title: "Summer Escape in Santorini",
        description: "Book your dream getaway now and enjoy a complimentary sunset dinner on us. Limited time only for the ultimate Greek experience.",
        discount: "20% OFF",
        image: "/images/santorini.jpg",
        isReversed: false
    },
    {
        id: 2,
        title: "Luxury Bali Retreat",
        description: "Stay 5 nights at our premium partner resorts and get 1 night completely free. Includes daily breakfast and a spa voucher.",
        discount: "FREE NIGHT",
        image: "/images/bali.jpg",
        isReversed: true
    }
];

export default function OffersSection() {
    return (
        <section id="offers" className="bg-[#FDFBF7]">
            {offers.map((offer) => (
                <OfferCard
                    key={offer.id}
                    image={offer.image}
                    title={offer.title}
                    description={offer.description}
                    discount={offer.discount}
                    isReversed={offer.isReversed}
                />
            ))}
        </section>
    );
}