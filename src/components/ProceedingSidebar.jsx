import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const sidebarItems = [
  { label: 'BSM (2025)', to: '/proceeding/bsm2025' },
  { label: 'BSM (2023)', to: '/proceeding/bsm2023' },
  { label: 'BSM (2021)', to: '/proceeding/bsm2021' },
  { label: 'NDM (2020)', to: '/proceeding/nudm2020' },
  { label: 'BSM (2017)', to: '/proceeding/bsm2017' },
  { label: 'For Authors', to: '/for-authors' },
];

export default function ProceedingSidebar() {
  const { pathname } = useLocation();

  return (
    <aside className="lg:w-56 shrink-0">
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm sticky top-24">
        {sidebarItems.map(item => (
          <Link
            key={item.to}
            to={item.to}
            className={`block px-5 py-3.5 text-sm border-b border-gray-100 transition-colors last:border-b-0 ${
              pathname === item.to
                ? 'font-semibold text-[#750000] bg-red-50 border-l-4 border-l-[#750000]'
                : 'font-medium text-gray-600 hover:text-[#750000] hover:bg-gray-50'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
