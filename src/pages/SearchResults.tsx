import { useLocation } from 'react-router-dom';

export default function SearchResults() {
    const location = useLocation();
    const query = new URLSearchParams(location.search).get('destination');

    return (
        <div className="pt-32 pb-20 px-6 md:px-20 min-h-screen bg-[#FDFBF7]">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-serif text-[#1A3C34] mb-4">
                    Search Results
                </h1>
                <p className="text-gray-500">
                    Showing results for: <span className="font-bold text-[#C5A059]">{query || 'All Destinations'}</span>
                </p>
            </div>
        </div>
    );
}