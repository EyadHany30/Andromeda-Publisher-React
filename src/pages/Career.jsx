import React from 'react';
import { Link } from 'react-router-dom';

export default function Career() {
  return (
    <main className="py-16">
      <div className="container max-w-3xl">
        <h1 className="section-title">Careers</h1>
        <div className="bg-white border border-gray-200 rounded-2xl p-10 shadow-sm text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="fas fa-briefcase text-3xl text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-[#1a1a2e] mb-4">No Current Vacancies</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Currently, there are no vacancies available at Andromeda Publishing and Academic Services.
            However, we are always interested in hearing from talented researchers, editors, and professionals
            who are passionate about academic publishing.
          </p>
          <Link to="/contact" className="btn-primary">Get In Touch</Link>
        </div>
      </div>
    </main>
  );
}
