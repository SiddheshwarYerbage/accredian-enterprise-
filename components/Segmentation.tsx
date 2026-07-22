"use client";

export default function Segmentation() {
  const cards = [
    { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificate", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=300&auto=format&fit=crop" },
    { title: "Industry Specific", desc: "IT, Healthcare, Retail, Finance, Education, Manufacturing", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=300&auto=format&fit=crop" },
    { title: "Topic Specific", desc: "Machine Learning, Design, Analytics, Cybersecurity, Cloud", img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=300&auto=format&fit=crop" },
    { title: "Level Specific", desc: "Senior Leadership, Mid-Career Professionals, Freshers", img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=300&auto=format&fit=crop" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 text-center max-w-6xl">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
          Tailored <span className="text-[#1d73f5]">Course Segmentation</span>
        </h2>
        <p className="text-gray-500 font-medium mb-12 text-sm">
          Explore <span className="text-[#1d73f5]">Custom-fit Courses</span> Designed to Address Every Professional Focus
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <div key={idx} className="bg-white rounded-lg overflow-hidden border border-gray-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-xl transition-shadow flex flex-col">
              <div className="h-40 w-full overflow-hidden">
                <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 flex-1 flex flex-col items-center justify-center">
                <h3 className="text-[#1d73f5] font-bold text-center mb-2 leading-tight">{card.title}</h3>
                <p className="text-xs text-gray-500 text-center leading-tight">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
