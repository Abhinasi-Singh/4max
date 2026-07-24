import { Star } from 'lucide-react';

export default function Experience() {
  return (
    <section className="py-24 px-8 max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-6xl font-serif leading-tight">Experience Excellence<br/>In Real Estate</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="space-y-10">
          <div className="space-y-4">
            <h3 className="text-3xl font-medium leading-snug">Your Trusted Partner In Finding The Perfect Home</h3>
            <p className="text-gray-500 leading-relaxed text-sm">
              At Formax Realty Brokerage, we believe that buying or selling a home should be an exciting and stress-free experience.
            </p>
          </div>
          <button className="bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
            About Us
          </button>
          
          <div className="pt-8">
            <p className="text-sm text-gray-400 mb-6 font-medium">Our Partner</p>
            <div className="flex items-center gap-8 text-gray-500 text-sm">
              <span className="font-semibold flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 rounded-sm"></div> Pinterest</span>
              <span className="font-semibold flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 rounded-sm"></div> Behance</span>
              <span className="font-semibold flex items-center gap-2"><div className="w-4 h-4 bg-gray-300 rounded-sm"></div> Dribbble</span>
            </div>
          </div>
        </div>

        {/* Middle Column */}
        <div className="h-[550px] rounded-[32px] overflow-hidden shadow-xl">
          <img 
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=1471&q=80" 
            alt="Modern home at dusk" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Column */}
        <div className="space-y-10">
          <div className="pb-6 border-b border-gray-200">
            <h4 className="font-semibold text-lg mb-3">Expert Guidance</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              Our experienced agents provide professional advice and personalized support.
            </p>
          </div>
          
          <div className="pb-6 border-b border-gray-200">
            <h4 className="font-semibold text-lg mb-3">Wide Property Selection</h4>
            <p className="text-sm text-gray-500 leading-relaxed">
              From luxury homes to budget-friendly apartments, we have something for everyone.
            </p>
          </div>

          <div className="pt-4">
            <h4 className="font-semibold text-sm mb-4">Reviews:</h4>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <img src="https://i.pravatar.cc/100?img=1" alt="User" className="w-12 h-12 rounded-full border-[3px] border-white object-cover" />
                <img src="https://i.pravatar.cc/100?img=2" alt="User" className="w-12 h-12 rounded-full border-[3px] border-white object-cover" />
                <img src="https://i.pravatar.cc/100?img=3" alt="User" className="w-12 h-12 rounded-full border-[3px] border-white object-cover" />
                <div className="w-12 h-12 rounded-full border-[3px] border-white bg-black text-white flex items-center justify-center text-xs font-medium z-10 relative">
                  +2k
                </div>
              </div>
              <div className="ml-2">
                <div className="font-bold flex items-center gap-1 text-lg">
                  4.8 <Star size={16} className="fill-black text-black" />
                </div>
                <div className="text-xs text-gray-500 font-medium">Customer Ratings</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
