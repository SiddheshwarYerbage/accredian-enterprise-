"use client";

export default function Footer() {
  const openModal = () => window.dispatchEvent(new CustomEvent('openLeadModal'));

  return (
    <footer className="bg-white border-t border-gray-200 mt-0 pt-16 pb-8">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        
        {/* Banner */}
        <div className="bg-[#1d73f5] rounded-xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between mb-16 shadow-[0_8px_30px_rgba(29,115,245,0.4)]">
          <div className="flex items-center mb-6 md:mb-0">
            <div className="bg-white p-4 rounded-xl mr-6 animate-pulse">
              <svg className="w-8 h-8 text-[#1d73f5]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
            </div>
            <div>
              <h3 className="text-xl md:text-3xl font-extrabold mb-1 tracking-tight">Want to Learn More About Our Training Solutions?</h3>
              <p className="text-blue-100 font-semibold text-sm">Get Expert Guidance For Your Team&apos;s Success!</p>
            </div>
          </div>
          <button onClick={openModal} className="bg-white text-[#1d73f5] px-8 py-3 rounded-md font-bold hover:bg-gray-50 flex items-center shadow-lg transition-transform hover:scale-105">
            Contact Us &gt;
          </button>
        </div>

        {/* Footer Content */}
        <div className="flex flex-col md:flex-row justify-between mb-12 border-t border-gray-200 pt-12">
          
          <div className="mb-8 md:mb-0">
             <div className="flex flex-col text-[#1d73f5] font-bold text-2xl leading-tight mb-4">
                <span>accredian</span>
                <span className="text-[0.45rem] font-medium text-gray-500 uppercase tracking-[0.2em] mt-[-2px]">credentials that matter</span>
             </div>
             <div className="flex space-x-4 text-gray-700">
               <a href="#" className="hover:text-[#1d73f5]"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg></a>
               <a href="#" className="hover:text-[#1d73f5]"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></a>
               <a href="#" className="hover:text-[#1d73f5]"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/></svg></a>
               <a href="#" className="hover:text-[#1d73f5]"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
               <a href="#" className="hover:text-[#1d73f5]"><svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
             </div>
             
             <div className="mt-8">
               <h4 className="font-bold text-gray-900 mb-2">Accredian</h4>
               <ul className="text-xs text-gray-600 space-y-1">
                 <li><a href="#" className="hover:text-[#1d73f5]">About</a></li>
                 <li><a href="#" className="hover:text-[#1d73f5]">Blog</a></li>
                 <li><a href="#" className="hover:text-[#1d73f5]">Why Accredian</a></li>
               </ul>
             </div>
          </div>

          <div className="flex flex-col items-start md:items-end md:text-right mt-8 md:mt-0">
             <button onClick={openModal} className="bg-[#1d73f5] hover:bg-[#1660d1] text-white px-8 py-2 rounded-md font-semibold transition-all mb-1 shadow-md">Enquire Now</button>
             <p className="text-[0.65rem] text-gray-500 font-medium mb-8">Speak with our Advisor</p>

             <div className="text-left w-full max-w-xs md:text-left">
               <h4 className="font-bold text-gray-900 mb-2">Contact Us</h4>
               <p className="text-xs text-gray-600 mb-1">Email us: <a href="mailto:enterprise@accredian.com" className="text-[#1d73f5] hover:underline">enterprise@accredian.com</a></p>
               <p className="text-xs text-gray-600 leading-relaxed">Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18, Gurugram, Haryana</p>
             </div>
          </div>
          
        </div>

        <div className="border-t border-gray-200 mt-8 pt-6 pb-4 text-center text-[0.65rem] font-semibold text-gray-400">
           © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
        </div>
      </div>
    </footer>
  );
}
