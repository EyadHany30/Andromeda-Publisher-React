import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="py-32">
      <div className="container max-w-2xl text-center">
        <div className="text-9xl font-bold text-[#750000] mb-4">404</div>
        <h1 className="text-3xl font-bold text-[#1a1a2e] mb-4">
          Page Not Found
        </h1>
        <p className="text-gray-500 mb-10 leading-relaxed">
          The page you're looking for doesn't exist or may have been moved.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/" className="btn-primary">
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-block border-2 border-[#1a1a2e] text-[#1a1a2e] px-6 py-3 rounded font-semibold text-lg transition-all hover:bg-[#1a1a2e] hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
