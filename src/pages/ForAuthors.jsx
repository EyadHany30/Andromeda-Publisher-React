import React from 'react';
import { Link } from 'react-router-dom';

export default function ForAuthors() {
  return (
    <main className="py-16">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main content */}
          <div className="flex-1 flex flex-col gap-8">
            {/* For Author */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a2e] mb-5 flex items-center gap-3">
                <i className="fas fa-copyright text-[#750000]" /> For Author
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Andromeda Conference Proceedings (ACP) is an open-access scientific archiving platform dedicated to publishing high-quality research across all scientific disciplines.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                All publications are indexed in international scientific databases such as Inspire and ADS, ensuring maximum academic visibility and citation impact for researchers.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Each published manuscript is assigned a Digital Object Identifier (DOI) through Crossref to guarantee permanent citation tracking and academic recognition.
              </p>
              <ul className="space-y-2">
                {[
                  'Open-access academic publishing with strict editorial quality control.',
                  'Rapid and reliable conference proceedings archiving.',
                  'Authors retain intellectual and moral rights to their work.',
                  'All content is protected under international copyright regulations.',
                  'Commercial redistribution requires written authorization.',
                  'Published research must be properly cited when reused.',
                  'Ethical academic publishing standards are strictly enforced.',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                    <i className="fas fa-check-circle text-[#750000] mt-0.5 shrink-0" />{item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Templates */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a2e] mb-5 flex items-center gap-3">
                <i className="fas fa-book-open text-[#750000]" /> Manuscript Templates
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Authors are required to prepare manuscripts using the official ACP submission templates. Both LaTeX and Microsoft Word formats are available.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                Download the official manuscript template package from the links below:
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { href: '/files/Proceedings_Template.zip', label: 'Download ACP Manuscript Templates (LaTeX)' },
                  { href: '/files/AWL-Template for proceedings .docx', label: 'Download ACP Manuscript Templates (AWL Microsoft Word)' },
                  { href: '/files/SEAS-Template for Proceedings .docx', label: 'Download ACP Manuscript Templates (SEAS Microsoft Word)' },
                ].map(f => (
                  <a key={f.href} href={f.href} target="_blank" rel="noreferrer"
                    className="inline-flex items-center gap-2 text-[#750000] font-medium text-sm hover:underline">
                    <i className="fas fa-download text-xs" />{f.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a2e] mb-5 flex items-center gap-3">
                <i className="fas fa-balance-scale text-[#750000]" /> Copyright & Licensing
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">
                Submission of your manuscript and publishing at the ACP implies the application of{' '}
                <a href="http://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noreferrer"
                  className="text-[#750000] hover:underline">
                  Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License
                </a>. Anyone can read, copy, distribute, print and use the published contributions for any other lawful purpose.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Authors' institutions are eligible to possess the copyright of the published articles, and in this case the ACP copyright policy still holds.
              </p>
            </div>

            {/* Contact Email */}
            <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
              <h2 className="text-xl font-bold text-[#1a1a2e] mb-5 flex items-center gap-3">
                <i className="fas fa-envelope text-[#750000]" /> Contact Email
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                For inquiries, technical support, or manuscript submission assistance, please contact us via email:
              </p>
              <div className="flex flex-col gap-2">
                {[
                  'executive_director@andromedapublisher.org',
                  'Journals_Manager@andromedapublisher.org',
                ].map(e => (
                  <a key={e} href={`mailto:${e}`}
                    className="text-[#750000] font-medium text-sm hover:underline">{e}</a>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:w-56 shrink-0">
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm sticky top-24">
              <Link to="/proceeding"
                className="block px-5 py-3.5 text-sm font-medium text-gray-600 border-b border-gray-100 hover:text-[#750000] hover:bg-gray-50 transition-colors">
                Proceedings
              </Link>
              <Link to="/for-authors"
                className="block px-5 py-3.5 text-sm font-semibold text-[#750000] bg-red-50 border-l-4 border-l-[#750000]">
                For Authors
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
