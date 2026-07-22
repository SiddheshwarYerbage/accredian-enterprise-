"use client";
import { useState } from 'react';
import { LeadFormData } from '@/types';

export default function LeadFormModalContent({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<LeadFormData>({ name: '', email: '', company: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Network response was not ok');
      setStatus('success');
      setTimeout(() => {
        onClose();
        setForm({ name: '', email: '', company: '' });
        setStatus('idle');
      }, 1500);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-xl font-bold mb-4 text-[#1d73f5]">Enquire Now</h2>
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#1d73f5]"
      />
      <input
        type="email"
        name="email"
        placeholder="Email Address"
        value={form.email}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#1d73f5]"
      />
      <input
        type="text"
        name="company"
        placeholder="Company"
        value={form.company}
        onChange={handleChange}
        required
        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#1d73f5]"
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full bg-[#1d73f5] text-white py-2 rounded hover:bg-[#1660d1] transition font-semibold"
      >
        {status === 'loading' ? 'Sending...' : 'Submit'}
      </button>
      {status === 'success' && <p className="text-green-600 font-medium">Thank you! We&apos;ll be in touch.</p>}
      {status === 'error' && <p className="text-red-500 font-medium">Something went wrong. Please try again.</p>}
    </form>
  );
}
