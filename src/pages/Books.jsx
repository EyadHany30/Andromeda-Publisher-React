import React from "react";
import { books } from "../data/books";

export default function Books() {
  return (
    <main className="py-16">
      <div className="container">
        {/* Books Grid */}
        <h2 className="section-title">Our Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {books.map((b) => (
            <a
              key={b.href}
              href={b.href}
              target="_blank"
              rel="noreferrer"
              className="group bg-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-row border border-gray-200"
            >
              <div className="overflow-hidden h-64 w-52 shrink-0">
                <img
                  src={b.img}
                  alt={`Book by ${b.author}`}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex flex-col gap-1 flex-1">
                <p className="text-sm text-gray-400 uppercase tracking-wide">
                  Author
                </p>
                <p className="text-xl font-semibold text-[#750000] group-hover:text-[#1a1a2e] transition-colors">
                  {b.author}
                </p>
                <p className="text-sm text-gray-400 mt-auto font-bold pt-2 border-t border-gray-100">
                  {b.year}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Info cards — fixed: flex flex-col instead of broken grid-rows */}
        <div className="flex flex-col gap-8">
          {/* Submission */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 flex justify-center items-center gap-4">
              <i className="fas fa-copyright text-[#750000]" /> Book Submission
              & Publication Process
            </h2>
            <ul className="space-y-3">
              {[
                "Submission: Once you have submitted your book proposal, it will be reviewed by the editorial team.",
                "Peer Review: Your editor will send your proposal to qualified reviewers for evaluation.",
                "Author Response: When the review is complete, you may revise your manuscript if required.",
                "Board Approval: Final approval is granted based on editorial board recommendation.",
                "Contract: You will receive an official publication agreement.",
                "Production: Prepare and deliver the final manuscript version.",
                "Publication: Your book will be officially published.",
              ].map((step, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-[#750000] text-white flex items-center justify-center text-xs shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Templates */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 flex items-center gap-2 justify-center">
              <i className="fas fa-book-open text-[#750000]" /> Templates
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Authors should use the official submission proposal form.
            </p>
            <a
              href="/files/Andromeda_Publishing_Proposal .docx"
              target="_blank"
              className="inline-flex items-center gap-2 text-[#750000] font-semibold text-sm hover:underline"
            >
              <i className="fas fa-download" /> Download Proposal Form
            </a>
          </div>

          {/* Contact */}
          <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-[#1a1a2e] mb-4 flex items-center gap-2 justify-center">
              <i className="fas fa-envelope text-[#750000]" /> Contact Email
            </h2>
            <p className="text-sm text-gray-600 mb-4">
              For inquiries, technical support, or manuscript submission
              assistance, please contact us via email:
            </p>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:executive_director@andromedapublisher.org"
                className="text-[#750000] font-medium text-sm hover:underline"
              >
                executive_director@andromedapublisher.org
              </a>
              <a
                href="mailto:books@andromedapublisher.org"
                className="text-[#750000] font-medium text-sm hover:underline"
              >
                books@andromedapublisher.org
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
