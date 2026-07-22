"use client";

export default function Stats() {
  return (
    <section id="stats" className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center max-w-5xl">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Our <span className="text-[#1d73f5]">Track Record</span>
        </h2>
        <p className="text-gray-500 font-medium mb-12">The Numbers Behind <span className="text-[#1d73f5]">Our Success</span></p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
            <div className="bg-blue-50 text-[#1d73f5] font-bold text-2xl px-6 py-2 rounded-full mb-4">10K+</div>
            <p className="text-sm text-gray-700 font-semibold px-8">Professionals Trained For Exceptional Career Success</p>
          </div>
          <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
            <div className="bg-blue-50 text-[#1d73f5] font-bold text-2xl px-6 py-2 rounded-full mb-4">200+</div>
            <p className="text-sm text-gray-700 font-semibold px-8">Sessions Delivered With Unmatched Learning Excellence</p>
          </div>
          <div className="flex flex-col items-center pt-8 md:pt-0 pb-8 md:pb-0">
            <div className="bg-blue-50 text-[#1d73f5] font-bold text-2xl px-6 py-2 rounded-full mb-4">5K+</div>
            <p className="text-sm text-gray-700 font-semibold px-8">Active Learners Engaged In Dynamic Courses</p>
          </div>
        </div>

        <div id="clients" className="scroll-mt-24">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Our Proven <span className="text-[#1d73f5]">Partnerships</span>
          </h2>
          <p className="text-gray-500 font-medium mb-12">Successful Collaborations With the <span className="text-[#1d73f5]">Industry&apos;s Best</span></p>
        </div>
        
        {/* Partner Logos */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">

          {/* Reliance */}
          <div className="flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="20" r="12" fill="#C8A96E" opacity="0.9"/>
              <path d="M18 20 Q24 10 30 20 Q24 30 18 20Z" fill="#9A7A3A"/>
              <path d="M20 22 Q24 14 28 22" stroke="#fff" strokeWidth="1.5" fill="none"/>
            </svg>
            <span className="text-[10px] font-bold text-gray-700 mt-1 tracking-wide">Reliance</span>
            <span className="text-[7px] text-gray-500 leading-none">Industries Limited</span>
          </div>

          {/* HCL */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="90" height="36" viewBox="0 0 90 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="28" fontFamily="Arial" fontWeight="900" fontSize="32" fontStyle="italic" fill="#0066CC" letterSpacing="-1">HCL</text>
            </svg>
          </div>

          {/* IBM */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="80" height="32" viewBox="0 0 80 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              {[0,6,12,18,24].map((y) => (
                <rect key={y} x="0" y={y} width="80" height="4" fill="#1F70C1"/>
              ))}
              {/* IBM letter cutouts */}
              {[10,11,12].map((x) => (
                <rect key={x} x={x*5} y={0} width="3" height="32" fill="white"/>
              ))}
            </svg>
            <span className="text-[9px] font-bold text-[#1F70C1] tracking-[0.3em] block mt-0.5">IBM</span>
          </div>

          {/* CRIF */}
          <div className="flex flex-col items-center opacity-80 hover:opacity-100 transition-opacity">
            <svg width="70" height="32" viewBox="0 0 70 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="22" fontFamily="Arial" fontWeight="700" fontSize="22" fill="#2B3A8F" letterSpacing="1">CRIF</text>
              <rect x="0" y="24" width="70" height="2" fill="#F5A623"/>
            </svg>
            <span className="text-[7px] text-gray-400 leading-none italic">together to the next level</span>
          </div>

          {/* ADP */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="60" height="36" viewBox="0 0 60 36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="0" y="4" width="60" height="28" rx="4" fill="#ED1C24"/>
              <text x="8" y="26" fontFamily="Arial" fontWeight="900" fontSize="20" fill="white" letterSpacing="1">ADP</text>
            </svg>
          </div>

          {/* Bayer */}
          <div className="opacity-80 hover:opacity-100 transition-opacity">
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="26" cy="26" r="24" stroke="#009B3A" strokeWidth="3" fill="white"/>
              <line x1="26" y1="2" x2="26" y2="50" stroke="#009B3A" strokeWidth="2.5"/>
              <line x1="2" y1="26" x2="50" y2="26" stroke="#009B3A" strokeWidth="2.5"/>
              <text x="26" y="14" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#009B3A">B</text>
              <text x="14" y="29" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#009B3A">A</text>
              <text x="38" y="29" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#009B3A">Y</text>
              <text x="26" y="44" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#009B3A">E</text>
              <text x="26" y="29" textAnchor="middle" fontFamily="Arial" fontWeight="700" fontSize="8" fill="#009B3A">R</text>
            </svg>
          </div>

        </div>
      </div>
    </section>
  );
}
