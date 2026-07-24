import { ArrowUpRight } from 'lucide-react';

export default function Properties() {
  return (
    <section className="py-24 px-8 max-w-[1800px] mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 max-w-7xl mx-auto gap-8">
        <h2 className="text-4xl md:text-[3.5rem] font-serif max-w-lg leading-[1.1]">
          Find Your Dream Home Today
        </h2>
        <p className="text-gray-500 max-w-sm text-sm leading-relaxed pb-2">
          Explore our latest listings in the most sought-after locations and find the perfect home for you.
        </p>
      </div>

      <div className="flex gap-8 justify-center items-center mt-8">
        {/* Left Card (Partial) */}
        <div className="w-[300px] h-[350px] rounded-[32px] overflow-hidden opacity-60 flex-shrink-0 mt-12 hidden md:block">
          <img 
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
            alt="Property" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Card */}
        <div className="w-[700px] flex-shrink-0">
          <div className="h-[450px] rounded-[32px] overflow-hidden relative group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
              alt="Main Property" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            
            <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
              <ArrowUpRight size={20} />
            </div>
          </div>
          <div className="flex justify-between items-center mt-6 px-2">
            <div className="font-bold text-xl">Modern Family Home</div>
            <div className="font-semibold text-xl">$4,500,000</div>
          </div>
        </div>

        {/* Right Card (Partial) */}
        <div className="w-[300px] h-[350px] rounded-[32px] overflow-hidden opacity-60 flex-shrink-0 mt-12 hidden md:block relative">
          <img 
            src="https://images.unsplash.com/photo-1600607687931-ce83637651a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
            alt="Property" 
            className="w-full h-full object-cover"
          />
           <div className="absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
        </div>
      </div>
    </section>
  );
}
