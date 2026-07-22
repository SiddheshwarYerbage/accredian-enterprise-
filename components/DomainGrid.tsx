"use client";

const domains = [
  { title: "Product & Innovation Hub", icon: "💡" },
  { title: "Gen-AI Mastery", icon: "🧠" },
  { title: "Leadership Elevation", icon: "👥" },
  { title: "Tech & Data Insights", icon: "📊" },
  { title: "Operations Excellence", icon: "⚙️" },
  { title: "Digital Enterprise", icon: "🌐" },
  { title: "Fintech Innovation Lab", icon: "💵" },
];

export default function DomainGrid() {
  return (
    <section id="domains" className="py-16 bg-white">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
            Our <span className="text-[#1d73f5]">Domain Expertise</span>
          </h2>
          <p className="text-gray-500 font-medium">
            <span className="text-[#1d73f5]">Specialized Programs</span> Designed to Fuel Innovation
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {domains.map((d, index) => (
            <div
              key={index}
              className="w-full sm:w-[calc(50%-1rem)] md:w-[calc(33.33%-1rem)] xl:w-[250px] p-6 bg-white rounded-xl border border-gray-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-lg transition-all text-center flex flex-col items-center justify-center cursor-pointer hover:border-blue-200"
            >
              <div className="text-4xl mb-4 text-[#1d73f5]">{d.icon}</div>
              <h3 className="text-sm font-bold text-gray-800">{d.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
