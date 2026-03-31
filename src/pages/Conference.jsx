import React from "react";
import { conferences } from "../data/conferences";

export default function Conference() {
  return (
    <main className="py-16">
      <div className="container">
        <h2 className="section-title">Conferences & Events</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {conferences.map((c) => (
            <a
              key={c.href}
              href={c.href}
              target="_blank"
              rel="noreferrer"
              // Fixed: added explicit h-64 so absolute children have a real parent height
              className="group relative h-64 overflow-hidden rounded-2xl shadow-md block"
            >
              {/* Fixed: removed absolute + inset-0, image now fills the relative parent naturally */}
              <img
                src={c.img}
                alt={c.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

              <div className="flex items-center gap-2 bg-[#1a1a2e] text-white px-3 py-1 w-fit absolute top-3 left-3 rounded">
                <span className="text-sm font-bold">{c.day}</span>
                <span className="text-xs text-gray-300 uppercase">
                  {c.month}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white text-base font-semibold leading-snug">
                  {c.title}
                </h3>
              </div>

              <div className="absolute top-3 right-3 w-8 h-8 bg-white/20 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <i className="fas fa-external-link-alt text-white text-xs" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
