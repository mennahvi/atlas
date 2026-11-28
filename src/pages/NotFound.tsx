import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center pt-20">
            <h1 className="text-6xl font-serif text-[#1A3C34] mb-4">404</h1>
            <p className="text-gray-500 mb-8">Page not found</p>
            <Link to="/" className="bg-[#1A3C34] text-white px-6 py-2 rounded-full">Back to Home</Link>
        </div>
    );
}