"use client";

export default function DeliverResults() {
  return (
    <section id="how-it-works" className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center max-w-5xl">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          How We <span className="text-[#1d73f5]">Deliver Results</span> That Matter?
        </h2>
        <p className="text-gray-500 font-medium mb-16 text-sm">
          A Structured Three Step Approach to <span className="text-[#1d73f5]">Skill Development</span>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
           
           {/* Connecting Line (hidden on mobile) */}
           <div className="hidden md:block absolute top-[25%] left-[20%] right-[20%] h-0.5 bg-gray-200 z-0"></div>

           <div className="bg-blue-50/50 rounded-xl border border-blue-100 p-8 pt-12 relative z-10 shadow-sm hover:shadow-md transition flex flex-col items-center border-t-[6px] border-t-[#1d73f5]">
             <div className="absolute top-2 left-3 text-xs font-bold text-[#1d73f5] bg-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm">1</div>
             <div className="w-12 h-12 bg-[#1d73f5] rounded-full text-white flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"></path></svg>
             </div>
             <h3 className="font-bold text-gray-900 mb-2">Skill Gap Analysis</h3>
             <p className="text-xs text-gray-500 leading-tight">Assess team skill gaps and developmental needs.</p>
           </div>

           <div className="bg-blue-50/50 rounded-xl border border-blue-100 p-8 pt-12 relative z-10 shadow-sm hover:shadow-md transition flex flex-col items-center border-t-[6px] border-t-[#1d73f5]">
             <div className="absolute top-2 left-3 text-xs font-bold text-[#1d73f5] bg-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm">2</div>
             <div className="w-12 h-12 bg-[#1d73f5] rounded-full text-white flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"></path></svg>
             </div>
             <h3 className="font-bold text-gray-900 mb-2">Customized Training Plan</h3>
             <p className="text-xs text-gray-500 leading-tight">Create a tailored roadmap addressing organizational goals.</p>
           </div>

           <div className="bg-blue-50/50 rounded-xl border border-blue-100 p-8 pt-12 relative z-10 shadow-sm hover:shadow-md transition flex flex-col items-center border-t-[6px] border-t-[#1d73f5]">
             <div className="absolute top-2 left-3 text-xs font-bold text-[#1d73f5] bg-white w-6 h-6 rounded-full flex items-center justify-center shadow-sm">3</div>
             <div className="w-12 h-12 bg-[#1d73f5] rounded-full text-white flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
             </div>
             <h3 className="font-bold text-gray-900 mb-2">Flexible Program Delivery</h3>
             <p className="text-xs text-gray-500 leading-tight">Deliver adaptable programs aligned with industry and organizational needs.</p>
           </div>
        </div>
      </div>
    </section>
  );
}
