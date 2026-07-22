"use client";

export default function CATFramework() {
  return (
    <section id="cat" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          The <span className="text-[#1d73f5]">CAT Framework</span>
        </h2>
        <p className="text-gray-500 font-medium mb-16 text-sm">
          Our Proven Approach to <span className="text-[#1d73f5]">Learning Excellence</span>
        </p>

        {/* CSS approximation of the connected rings */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:-space-x-12 relative overflow-hidden px-8">
          
          <div className="w-56 h-56 rounded-full border-[10px] border-[#1d73f5] relative flex flex-col items-center justify-center bg-white z-10 shadow-lg shrink-0">
             <div className="text-3xl mb-2 text-[#1d73f5]">💡</div>
             <h3 className="font-bold text-gray-900 mb-1">Concept</h3>
             <p className="text-[0.6rem] text-gray-500 max-w-[120px] text-center leading-tight">Foundational knowledge for deep subject understanding.</p>
          </div>

          <div className="w-56 h-56 rounded-full border-[10px] border-[#1d73f5] relative flex flex-col items-center justify-center bg-white z-20 md:mt-16 shadow-lg shrink-0">
             <div className="text-3xl mb-2 text-[#1d73f5]">⚙️</div>
             <h3 className="font-bold text-gray-900 mb-1">Application</h3>
             <p className="text-[0.6rem] text-gray-500 max-w-[120px] text-center leading-tight">Practical implementation through real-world scenarios.</p>
          </div>

          <div className="w-56 h-56 rounded-full border-[10px] border-[#1d73f5] relative flex flex-col items-center justify-center bg-white z-30 shadow-lg shrink-0">
             <div className="text-3xl mb-2 text-[#1d73f5]">🛠️</div>
             <h3 className="font-bold text-gray-900 mb-1">Tools</h3>
             <p className="text-[0.6rem] text-gray-500 max-w-[120px] text-center leading-tight">Resources and techniques for effective skill mastery.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
