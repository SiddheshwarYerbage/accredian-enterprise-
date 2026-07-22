"use client";
import React from 'react';

export default function Hero() {
  const openModal = () => {
    window.dispatchEvent(new CustomEvent('openLeadModal'));
  };

  return (
    <section className="pt-8 pb-12 px-4 lg:px-12 max-w-screen-xl mx-auto w-full">
      {/* Outer rounded card */}
      <div className="relative bg-[#EEF4FF] rounded-3xl border border-blue-100 overflow-hidden">
        <div className="flex flex-row items-stretch min-h-[340px] md:min-h-[420px]">
          
          {/* ── Left: Text Content ── */}
          <div className="flex flex-col justify-center w-full md:w-1/2 px-8 py-10 md:px-14 md:py-12 z-10">
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Next-Gen{" "}
              <span className="text-[#1A73E8]">Expertise</span>
              <br />
              For Your{" "}
              <span className="text-[#1A73E8]">Enterprise</span>
            </h1>

            <p className="text-base md:text-lg text-gray-800 font-medium leading-snug mb-6">
              Cultivate high-performance
              <br />
              teams through expert learning.
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
              {["Tailored Solutions", "Industry Insights", "Expert Guidance"].map((item) => (
                <div key={item} className="flex items-center text-sm font-semibold text-gray-800">
                  <svg
                    className="w-5 h-5 text-[#22C55E] mr-1.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12l2 2 4-4" />
                  </svg>
                  {item}
                </div>
              ))}
            </div>

            <button
              onClick={openModal}
              className="w-fit bg-[#1A73E8] hover:bg-[#1557B0] active:scale-95 text-white px-8 py-3 rounded-lg font-semibold text-base transition-all shadow-md"
            >
              Enquire Now
            </button>
          </div>

          {/* ── Right: Image ── */}
          <div className="hidden md:flex w-1/2 items-end justify-end overflow-hidden">
            <img
              src="/corporate-big-hero-v4.webp"
              alt="Expert Professionals"
              className="h-full max-h-[450px] w-auto object-contain object-right-bottom select-none"
              draggable="false"
            />
          </div>

        </div>
      </div>

    </section>
  );
}
