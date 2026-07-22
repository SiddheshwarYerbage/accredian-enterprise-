"use client";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-5xl text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Testimonials from <span className="text-[#1d73f5]">Our Partners</span>
        </h2>
        <p className="text-gray-500 font-medium mb-12 text-sm">
          What <span className="text-[#1d73f5]">Our Clients</span> Are Saying
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="border border-gray-200 rounded-xl p-8 text-left shadow-sm hover:shadow-md transition">
              <div className="text-[#1d73f5] font-black text-2xl italic tracking-widest mb-6 uppercase">ADP</div>
              <p className="text-sm text-gray-600 font-medium leading-relaxed">
                 &quot;We would like to thank Accredian for the wonderful support and the beautiful journey. The team turned our vision into reality with unparalleled dedication, service, and expertise throughout the entire process.&quot;
              </p>
           </div>
           
           <div className="border border-gray-200 rounded-xl p-8 text-left shadow-sm hover:shadow-md transition">
              <div className="text-green-600 font-black text-2xl italic tracking-widest mb-6 uppercase border-2 border-green-600 rounded-full w-12 h-12 flex items-center justify-center text-sm">BAYER</div>
              <p className="text-sm text-gray-600 font-medium leading-relaxed">
                 &quot;Accredian&apos;s commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met and exceeded, providing reliable support and high-quality service every step of the way.&quot;
              </p>
           </div>
        </div>

        {/* Carousel indicators */}
        <div className="flex justify-center mt-8 gap-2">
           <div className="w-2 h-2 rounded-full bg-[#1d73f5]"></div>
           <div className="w-2 h-2 rounded-full bg-gray-300"></div>
        </div>
      </div>
    </section>
  );
}
