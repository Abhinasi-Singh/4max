import Navbar from './Navbar';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <div className="p-4">
      <div className="relative w-full h-[92vh] min-h-[600px] rounded-[32px] overflow-hidden">
        <div 
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        
        <Navbar />

        <div className="relative z-10 h-full flex flex-col items-center justify-center px-8 text-white text-center pt-16">
          <div className="max-w-6xl w-full flex flex-col items-start text-left pl-4 md:pl-16">
             <h2 className="text-sm md:text-base tracking-[0.2em] mb-4 uppercase text-gray-200">
               Upgrade your<br/>life with smart home<br/>technology
             </h2>
          </div>
          
          <h1 className="text-[7vw] font-serif leading-none tracking-tight -mt-4 w-full text-center">
            FORMAX REALTY BROKERAGE
          </h1>

          <div className="absolute right-12 top-[60%] -translate-y-1/2 flex flex-col gap-12 text-right hidden lg:flex">
            <div className="flex flex-col items-end">
              <div className="text-5xl font-light mb-2">5.9K+</div>
              <div className="text-xs text-gray-200 max-w-[140px] leading-relaxed">Customers have found their dream home with us</div>
            </div>
            <div className="flex flex-col items-end">
              <div className="text-5xl font-light mb-2">10K+</div>
              <div className="text-xs text-gray-200 max-w-[140px] leading-relaxed">Properties sold in various prestigious locations</div>
            </div>
          </div>

          <div className="absolute bottom-12">
            <button className="bg-white text-black pl-6 pr-2 py-2 rounded-full flex items-center gap-4 hover:bg-gray-100 transition-colors group">
              <span className="text-sm font-bold tracking-wider">DISCOVER MORE</span>
              <div className="bg-black text-white w-10 h-10 rounded-full flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                <ArrowRight size={18} />
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
