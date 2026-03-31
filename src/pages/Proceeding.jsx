import React from "react";
import { Link, useLocation } from "react-router-dom";
import { proceedings } from "../data/proceedings";

export default function Proceeding() {
  return (
    <main className="py-16">
      <div className="container">
        <h2 className="section-title">Published Proceedings</h2>
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <section className="flex-1 flex flex-col gap-6">
            {proceedings.map((p) => (
              <div
                key={p.to}
                className="group flex flex-col sm:flex-row gap-5 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="sm:w-40 h-48 sm:h-auto overflow-hidden shrink-0">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col justify-center gap-2">
                  <Link
                    to={p.to}
                    className="text-lg font-bold text-[#1a1a2e] hover:text-[#750000] transition-colors leading-snug"
                  >
                    {p.title}
                  </Link>
                  <p className="text-sm text-gray-500">{p.desc}</p>
                  <Link
                    to={p.to}
                    className="inline-flex items-center gap-1 text-[#750000] text-sm font-semibold hover:gap-2 transition-all w-fit mt-1"
                  >
                    View Details <i className="fas fa-arrow-right text-xs" />
                  </Link>
                </div>
              </div>
            ))}
          </section>

          {/* Sidebar */}
          <aside className="lg:w-56 shrink-0">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm sticky top-24">
              <Link
                to="/proceeding"
                className="block px-5 py-3.5 text-sm font-semibold border-b border-gray-100 text-[#750000] bg-red-50 border-l-4 border-l-[#750000]"
              >
                Proceedings
              </Link>
              <Link
                to="/for-authors"
                className="block px-5 py-3.5 text-sm font-medium text-gray-600 hover:text-[#750000] hover:bg-gray-50 transition-colors"
              >
                For Authors
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
