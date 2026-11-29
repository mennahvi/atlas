import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7] px-6 text-center">
            <h1 className="text-9xl font-serif font-bold text-[#1A3C34] mb-4">404</h1>
            <h2 className="text-3xl font-serif text-[#1A3C34] mb-4">Page Not Found</h2>
            <p className="text-gray-500 mb-8 max-w-md">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
            <Link to="/" className="bg-[#1A3C34] text-white px-8 py-3 rounded-full hover:bg-[#C5A059] transition-colors">
                Back to Home
            </Link>
        </div>
    );
}