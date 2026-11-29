import { MapPin, Phone, Mail, Globe, MessageCircle, Camera } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-[#1A3C34] text-white">

            <div className="border-b border-white/10">
                <div className="max-w-7xl mx-auto px-6 md:px-20 py-8 md:py-16 flex flex-col md:flex-row items-center justify-between">
                    <div className="mb-5 md:mb-0 text-center md:text-left">
                        <h3 className="text-2xl md:text-3xl font-serif mb-2">Join the Atlas Newsletter</h3>
                        <p className="text-white/70 text-sm">Subscribe to get the latest offers, travel guides, and exclusive deals.</p>
                    </div>
                    <div className="flex w-full md:w-auto bg-white/10 backdrop-blur-md rounded-full p-1 border border-white/20">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="bg-transparent px-6 py-3 outline-none text-sm w-full md:w-64 placeholder-white/50"
                        />
                        <button className="bg-[#C5A059] text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-[#b08d4a] transition-colors">
                            Subscribe
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-20 py-8 md:py-16 grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 md:gap-12">

                <div className="col-span-1 md:col-span-1">
                    <span className="text-2xl font-serif font-bold tracking-wider block mb-4">ATLAS</span>
                    <p className="text-white/60 text-sm leading-relaxed mb-6">
                        Your gateway to the world. Discover curated travel experiences, luxury stays, and unforgettable adventures.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="text-white/60 hover:text-[#C5A059] transition-colors"><Globe size={20} /></a>
                        <a href="#" className="text-white/60 hover:text-[#C5A059] transition-colors"><MessageCircle size={20} /></a>
                        <a href="#" className="text-white/60 hover:text-[#C5A059] transition-colors"><Camera size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-[#C5A059]">Explore</h4>
                    <ul className="space-y-3 text-sm text-white/70">
                        <li><a href="#" className="hover:text-white transition-colors">Destinations</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Stays</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Experiences</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Offers</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-[#C5A059]">Company</h4>
                    <ul className="space-y-3 text-sm text-white/70">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-semibold mb-4 text-[#C5A059]">Contact</h4>
                    <ul className="space-y-4 text-xs md:text-sm text-white/70">
                        <li className="flex items-start">
                            <MapPin size={18} className="mr-3 text-[#C5A059] shrink-0" />
                            <span>123 Travel Avenue,<br />New York, NY 10001</span>
                        </li>
                        <li className="flex items-center">
                            <Phone size={18} className="mr-3 text-[#C5A059] shrink-0" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li className="flex items-center">
                            <Mail size={18} className="mr-3 text-[#C5A059] shrink-0" />
                            <span>hello@atlastravel.com</span>
                        </li>
                    </ul>
                </div>

            </div>

            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-6 md:px-20 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/50">
                    <p>© 2024 Atlas Travel. All rights reserved.</p>
                    <div className="flex space-x-4 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>

        </footer>
    );
}