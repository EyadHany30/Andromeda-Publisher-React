import React from "react";
import { journals } from "../data/journals";
export default function Journals() {
  return (
    <main className="py-16">
      <div className="container">
        <h2 className="section-title">Our Journals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {journals.map((j) => (
            <a
              key={j.title}
              href={j.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-row"
            >
              {/* Fixed: h-48 w-40 instead of invalid h-68, removed duplicate classes */}
              <div className="bg-gray-50 p-6 flex items-center justify-center h-48 w-40 shrink-0">
                <img
                  src={j.logo}
                  alt={j.title}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col gap-1 flex-1 bg-[#1a1a2e]">
                <span className="text-xs font-semibold text-[#750000] bg-red-50 px-2 py-0.5 rounded w-fit">
                  {j.year}
                </span>
                <h3 className="text-lg font-bold text-white group-hover:text-[#750000] transition-colors">
                  {j.title}
                </h3>
                <p className="text-xs text-gray-300">{j.fullName}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm text-gray-300 font-medium opacity-70 group-hover:opacity-100 transition-opacity">
                  Visit Journal{" "}
                  <i className="fas fa-external-link-alt text-xs" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
