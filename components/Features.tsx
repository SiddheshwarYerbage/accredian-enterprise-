import Link from 'next/link';

export default function Features() {
  const features = [
    {
      title: 'AI‑Powered Analytics',
      description: 'Real‑time insights powered by cutting‑edge machine learning models.',
      icon: '📊',
    },
    {
      title: 'Scalable Cloud Architecture',
      description: 'Elastic infrastructure that grows with your business needs.',
      icon: '☁️',
    },
    {
      title: 'Secure Data Governance',
      description: 'End‑to‑end encryption and compliance with GDPR, HIPAA, and more.',
      icon: '🔐',
    },
    {
      title: 'Customizable Workflows',
      description: 'Drag‑and‑drop builder to tailor processes to your organization.',
      icon: '⚙️',
    },
  ];

  return (
    <section id="features" className="py-20 bg-[var(--background)] text-[var(--foreground)]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Enterprise Solutions</h2>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-300">{f.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="#contact"
            className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-full font-medium hover:bg-indigo-700 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
