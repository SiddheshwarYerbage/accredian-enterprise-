"use client";

import { useEffect, useState } from "react";
import LeadFormModalContent from "./LeadFormModalContent";

export default function LeadFormModal() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("openLeadModal", handler);
    return () => window.removeEventListener("openLeadModal", handler);
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6 relative">
        <button
          onClick={() => setOpen(false)}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 p-2 text-xl cursor-pointer"
        >
          ✕
        </button>
        <LeadFormModalContent onClose={() => setOpen(false)} />
      </div>
    </div>
  );
}
