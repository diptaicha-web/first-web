export function OnePlace() {
  return (
    <section className="bg-black text-white py-24 px-6 md:px-12 pt-[240px] pr-[48px] pb-[96px] pl-[48px]">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              All your thoughts,<br />in one place
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              From quick notes to deep research, capture everything in a unified workspace. 
              Our AI understands context and automatically links related ideas together.
            </p>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition-colors cursor-pointer">
              Explore Features
            </button>
          </div>

          {/* Image Placeholder */}
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl aspect-square flex items-center justify-center">
                <div className="w-64 h-80 bg-gray-700/50 rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}