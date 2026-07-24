export default function Team() {
  return (
    <section className="bg-transparent text-white py-24 px-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        {/* Left Side: Cards */}
        <div className="flex gap-4 lg:w-3/5 justify-center">
          <div className="flex flex-col gap-3 mt-12">
            <div className="w-44 h-60 rounded-3xl overflow-hidden bg-gray-800">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Carlos Diaz" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-semibold text-[15px]">Carlos Diaz</div>
              <div className="text-xs text-gray-400 mt-1">Head Manager</div>
            </div>
          </div>
          
          <div className="flex flex-col gap-3">
            <div className="w-44 h-60 rounded-3xl overflow-hidden bg-gray-800">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Kaya Sergaard" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-semibold text-[15px]">Kaya Sergaard</div>
              <div className="text-xs text-gray-400 mt-1">Sales Marketing</div>
            </div>
          </div>

          <div className="flex flex-col gap-3 mt-8">
            <div className="w-44 h-60 rounded-3xl overflow-hidden bg-white">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tom Jerris" className="w-full h-full object-cover" />
            </div>
            <div>
              <div className="font-semibold text-[15px]">Tom Jerris</div>
              <div className="text-xs text-gray-400 mt-1">Property Agent</div>
            </div>
          </div>
        </div>

        {/* Right Side: Text */}
        <div className="lg:w-2/5 space-y-8 pl-8">
          <h2 className="text-4xl md:text-[3.5rem] font-serif leading-tight">Meet Our Expert Team</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-md">
            Our team of experienced professionals is committed to helping you find the perfect home or investment property.
          </p>
          <button className="bg-white text-black px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors mt-4">
            View All
          </button>
        </div>

      </div>
    </section>
  );
}
