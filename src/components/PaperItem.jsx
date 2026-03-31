import React, { useState } from "react";

export default function PaperItem({ paper }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-lg font-bold text-[#1a1a2e] mb-2 leading-snug">
        {paper.title}
      </h3>
      <p className="text-sm text-gray-600 mb-1">{paper.authors}</p>
      <p className="text-xs text-gray-400 mb-4">{paper.affiliation}</p>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="text-sm font-medium text-white bg-[#1a1a2e] hover:bg-[#750000] transition-colors px-4 py-1.5 rounded-lg"
        >
          {open ? "Hide Abstract" : "Show Abstract"}
        </button>
        <a
          href={`/${paper.pdf}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm font-medium text-white bg-[#750000] hover:bg-[#5a0000] transition-colors px-4 py-1.5 rounded-lg flex items-center gap-1.5"
        >
          <i className="fas fa-file-pdf text-xs" /> Download PDF
        </a>
      </div>

      {open && (
        <div className="mt-4 bg-gray-50 rounded-xl p-4 text-sm text-gray-600 leading-relaxed border-l-4 border-[#750000]">
          {paper.abstract}
        </div>
      )}
    </div>
  );
}
