import { Link } from 'react-router-dom';

export default function SignIn() {
    return (
        <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center px-6 pt-20">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
                <h1 className="text-3xl font-serif text-[#1A3C34] text-center mb-8">Welcome Back</h1>
                <form className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input type="email" className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" placeholder="you@example.com" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                        <input type="password" className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:border-[#C5A059]" placeholder="••••••••" />
                    </div>
                    <button type="button" className="w-full bg-[#1A3C34] text-white py-4 rounded-full font-bold hover:bg-[#C5A059] transition-colors mt-4">Sign In</button>
                </form>
                <p className="text-center text-sm text-gray-500 mt-6">
                    Don't have an account? <Link to="#" className="text-[#C5A059] font-medium">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}