"use client";
import React, { useState } from 'react';

export default function FAQs() {
  const [activeTab, setActiveTab] = useState("About the Course");

  const openModal = () => window.dispatchEvent(new CustomEvent('openLeadModal'));

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-12 text-center md:text-left">
          Frequently Asked <span className="text-[#1d73f5]">Questions</span>
        </h2>

        <div className="flex flex-col md:flex-row gap-8">
           {/* Tabs */}
           <div className="w-full md:w-1/3 flex flex-col gap-3">
             {["About the Course", "About the Delivery", "Miscellaneous"].map(tab => (
               <button 
                 key={tab}
                 onClick={() => setActiveTab(tab)}
                 className={`w-full text-center md:text-left py-4 px-6 rounded-md font-bold text-sm transition-all border ${activeTab === tab ? "border-[#1d73f5] text-[#1d73f5] shadow-sm" : "border-gray-200 text-gray-500 hover:border-gray-300"}`}
               >
                 {tab}
               </button>
             ))}
           </div>

           {/* Accordion List */}
           <div className="w-full md:w-2/3 flex flex-col gap-4">
              <div className="border border-gray-200 rounded-lg p-6 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition">
                 <h4 className="font-bold text-sm text-gray-900">What types of corporate training programs does Accredian offer?</h4>
                 <span className="text-gray-400">∨</span>
              </div>
              <div className="border border-gray-200 rounded-lg p-6 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition">
                 <h4 className="font-bold text-sm text-gray-900">What domain specializations are available?</h4>
                 <span className="text-gray-400">∨</span>
              </div>
           </div>
        </div>

        <div className="mt-12 text-center">
           <button onClick={openModal} className="bg-[#1d73f5] text-white px-8 py-3 rounded-md font-bold shadow-md hover:bg-[#1660d1] transition">Enquire Now</button>
        </div>
      </div>
    </section>
  );
}
