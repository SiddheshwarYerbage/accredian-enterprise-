"use client";
import Link from 'next/link';
import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex flex-col bg-white">
        {/* Top Dark Bar */}
        <div className="h-[12px] bg-[#3B414F] w-full"></div>
        
        {/* Main Navbar */}
        <div className="w-full shadow-[0_4px_10px_rgb(0,0,0,0.02)]">
            <div className="max-w-[1400px] mx-auto px-4 lg:px-12 h-[72px] flex items-center justify-between xl:justify-start xl:gap-24">
              
              {/* Logo */}
              <div className="flex flex-col flex-shrink-0 cursor-pointer">
                <span className="text-[#1A73E8] font-bold text-2xl tracking-tight leading-none" style={{ fontFamily: "Inter, sans-serif", letterSpacing: "-0.5px" }}>accredian</span>
                <span className="text-[0.55rem] font-medium text-gray-500 lowercase tracking-widest mt-1">credentials that matter</span>
              </div>

              {/* Hamburger (Mobile) */}
              <div className="xl:hidden">
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700 hover:text-[#1A73E8] focus:outline-none">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
                </button>
              </div>

              {/* Desktop Links */}
              <div className="hidden xl:flex items-center space-x-9 pt-1">
                <Link href="#" className="text-[#1A73E8] font-semibold text-[15px] border-b-[2.5px] border-[#1A73E8] pb-[25px] mt-[26px]">Home</Link>
                <Link href="#stats" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">Stats</Link>
                <Link href="#clients" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">Clients</Link>
                <Link href="#edge" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">Accredian Edge</Link>
                <Link href="#cat" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">CAT</Link>
                <Link href="#how-it-works" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">How It Works</Link>
                <Link href="#faqs" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">FAQs</Link>
                <Link href="#testimonials" className="text-[#202020] hover:text-[#1A73E8] font-medium text-[15px] transition-colors pb-[25px] mt-[26px]">Testimonials</Link>
              </div>
            </div>
            {/* Very light bottom border line across full width */}
            <div className="w-full h-[1px] bg-gray-100"></div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-24 px-6 flex flex-col gap-6 xl:hidden">
          <Link href="#" className="text-[#1A73E8] font-bold text-lg" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link href="#stats" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>Stats</Link>
          <Link href="#clients" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>Clients</Link>
          <Link href="#edge" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>Accredian Edge</Link>
          <Link href="#cat" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>CAT</Link>
          <Link href="#how-it-works" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>How It Works</Link>
          <Link href="#faqs" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>FAQs</Link>
          <Link href="#testimonials" className="text-gray-800 font-semibold text-lg" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link>
        </div>
      )}
    </>
  );
}
