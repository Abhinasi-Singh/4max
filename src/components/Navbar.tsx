import { Search, Globe, Menu, PhoneCall } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 text-white">
      <div className="flex items-center gap-2 text-xl font-semibold tracking-wider">
        <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-black rounded-full"></div>
        </div>
        Formax Realty Brokerage
      </div>
      
      <div className="hidden lg:flex items-center bg-white/10 backdrop-blur-md rounded-full px-8 py-3 gap-8 text-sm border border-white/20">
        <a href="#" className="hover:text-gray-300 transition-colors">Home</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Types</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Best Places</a>
        <a href="#" className="hover:text-gray-300 transition-colors">Gallery</a>
        <a href="#" className="hover:text-gray-300 transition-colors">About us</a>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden lg:flex items-center gap-4 bg-white/10 backdrop-blur-md rounded-full px-5 py-3 border border-white/20">
           <Globe size={18} className="cursor-pointer hover:text-gray-300 transition-colors" />
           <Search size={18} className="cursor-pointer hover:text-gray-300 transition-colors" />
           <Menu size={18} className="cursor-pointer hover:text-gray-300 transition-colors" />
        </div>
        <button className="bg-white text-black px-5 py-3 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-gray-100 transition-colors">
          <PhoneCall size={16} fill="currentColor" />
          Contact Us
        </button>
      </div>
    </nav>
  );
}
