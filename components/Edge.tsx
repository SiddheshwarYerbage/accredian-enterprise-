"use client";

const edges = [
  { title: "Tailored Solutions",    desc: "Programs customized to your organization's goals and challenges.",        top: true,  icon: "💡" },
  { title: "Expert Guidance",       desc: "Learn from industry leaders with real-world success.",                    top: false, icon: "👤" },
  { title: "Innovative Framework",  desc: "Proprietary methods for impactful, application-driven results.",         top: true,  icon: "⚙️" },
  { title: "Advanced Technology",   desc: "State-of-the-art LMS for seamless learning experiences.",                top: false, icon: "🌐" },
  { title: "Diverse Offerings",     desc: "Courses across industries, skill levels, and emerging fields.",          top: true,  icon: "✏️" },
  { title: "Proven Impact",         desc: "Trusted by leading organizations for measurable ROI.",                   top: false, icon: "🎯" },
  { title: "Flexible Delivery",     desc: "Online and offline options tailored to your needs.",                     top: true,  icon: "📦" },
];

export default function Edge() {
  return (
    <section id="edge" className="py-20 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          The <span className="text-[#1A73E8]">Accredian Edge</span>
        </h2>
        <p className="text-gray-500 font-medium mb-20 text-sm">
          Key Aspects of <span className="text-[#1A73E8]">Our Strategic Training</span>
        </p>

        {/* Timeline */}
        <div className="relative flex items-center justify-center gap-0">
          {edges.map((edge, idx) => (
            <div key={idx} className="flex items-center">
              {/* Individual node */}
              <div className="flex flex-col items-center relative" style={{ width: 110 }}>

                {/* TOP LABEL — shown above circle when top===true */}
                <div className={`flex flex-col items-center mb-3 h-[120px] justify-end ${edge.top ? "visible" : "invisible"}`}>
                  <p className="text-[11px] font-bold text-gray-900 leading-tight mb-1 text-center">{edge.title}</p>
                  <p className="text-[9.5px] text-gray-500 leading-tight text-center max-w-[90px]">{edge.desc}</p>
                  {/* Vertical line from label to circle */}
                  <div className="w-px h-4 bg-[#1A73E8] mt-2"></div>
                  <div className="w-2 h-2 rounded-full bg-[#1A73E8]"></div>
                </div>

                {/* Circle */}
                <div className="relative flex items-center justify-center">
                  {/* Dashed outer ring */}
                  <div className="absolute w-[80px] h-[80px] rounded-full border-2 border-dashed border-gray-300"></div>
                  {/* White ring */}
                  <div className="absolute w-[70px] h-[70px] rounded-full border-4 border-white shadow-lg"></div>
                  {/* Blue filled circle */}
                  <div className="relative w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#1A73E8] to-[#0D47A1] flex items-center justify-center shadow-[0_4px_20px_rgba(26,115,232,0.4)] z-10">
                    <span className="text-xl text-white select-none">{edge.icon}</span>
                  </div>
                </div>

                {/* BOTTOM LABEL — shown below circle when top===false */}
                <div className={`flex flex-col items-center mt-3 h-[120px] justify-start ${!edge.top ? "visible" : "invisible"}`}>
                  <div className="w-2 h-2 rounded-full bg-[#1A73E8]"></div>
                  <div className="w-px h-4 bg-[#1A73E8] mb-2"></div>
                  <p className="text-[11px] font-bold text-gray-900 leading-tight mb-1 text-center">{edge.title}</p>
                  <p className="text-[9.5px] text-gray-500 leading-tight text-center max-w-[90px]">{edge.desc}</p>
                </div>

              </div>

              {/* Arrow between nodes (not after last) */}
              {idx < edges.length - 1 && (
                <div className="flex items-center pb-0 relative z-20" style={{ marginTop: edge.top ? "0" : "0" }}>
                  {/* Chevron >> */}
                  <svg width="28" height="24" viewBox="0 0 28 24" fill="none" className="text-gray-400">
                    <path d="M6 4l8 8-8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M14 4l8 8-8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
