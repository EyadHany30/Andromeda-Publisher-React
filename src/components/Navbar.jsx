import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { journalLinks } from "../data/journals";
import { navAcademicServices } from "../data/home";
export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileJournalsOpen, setMobileJournalsOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMobileJournalsOpen(false);
    setMobileServiceOpen(false);
  }, [location]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-sm"
      }`}
    >
      {/* Logo row */}
      <div className="container flex items-center justify-between py-2">
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-gray-700 transition-transform duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}
          />
        </button>

        <Link to="/" className="flex items-center">
          <img
            src="/assets/logos/andromeda.png"
            alt="Andromeda"
            className="h-12 md:w-auto sm:w-10"
          />
        </Link>

        <Link
          to="/contact"
          className="lg:hidden btn-primary text-xs px-1.5 py-2"
        >
          Contact Us
        </Link>
      </div>

      {/* Desktop nav */}
      <nav className="hidden lg:block border-t border-gray-100 bg-[#1a1a2e]">
        <div className="container">
          <ul className="flex items-center gap-1">
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`block px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#750000] ${
                    location.pathname === item.to ? "bg-[#750000]" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            {/* Journals dropdown */}
            <li className="relative group">
              <Link
                to="/journals"
                className={`flex items-center gap-1 px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#750000] ${
                  location.pathname === "/journals" ? "bg-[#750000]" : ""
                }`}
              >
                Journals <i className="fas fa-chevron-down text-xs" />
              </Link>
              <ul className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-b min-w-[180px] z-50 border-t-2 border-[#750000]">
                {journalLinks.map((j) => (
                  <li key={j.label}>
                    <a
                      href={j.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-[#750000] transition-colors"
                    >
                      {j.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <Link
                to="/books"
                className={`block px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#750000] ${
                  location.pathname === "/books" ? "bg-[#750000]" : ""
                }`}
              >
                Books
              </Link>
            </li>

            {/* Academic Service dropdown */}
            <li className="relative group">
              <a
                href="/#academic-service"
                className="flex items-center gap-1 px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#750000]"
              >
                Academic Service <i className="fas fa-chevron-down text-xs" />
              </a>
              <ul className="absolute top-full left-0 hidden group-hover:block bg-white shadow-xl rounded-b min-w-[220px] z-50 border-t-2 border-[#750000]">
                {navAcademicServices.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-red-50 hover:text-[#750000] transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </li>

            {[
              { label: "Conferences & Events", to: "/conference" },
              { label: "Proceedings", to: "/proceeding" },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`block px-4 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#750000] ${
                    location.pathname === item.to ? "bg-[#750000]" : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}

            <li className="ml-auto">
              <Link
                to="/contact"
                className="block px-5 py-3.5 text-sm font-semibold bg-[#750000] text-white transition-colors hover:bg-[#5a0000]"
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-xl">
          <nav className="flex flex-col">
            {/* Simple links */}
            {[
              { label: "Home", to: "/" },
              { label: "About", to: "/about" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-6 py-3.5 text-sm font-medium border-b border-gray-100 transition-colors hover:bg-gray-50 hover:text-[#750000] ${
                  location.pathname === item.to
                    ? "text-[#750000] bg-red-50 border-l-4 border-l-[#750000]"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Journals expandable */}
            <div className="border-b border-gray-100">
              <button
                onClick={() => setMobileJournalsOpen((o) => !o)}
                className={`w-full flex items-center justify-between px-6 py-3.5 text-sm font-medium transition-colors hover:bg-gray-50 hover:text-[#750000] ${
                  location.pathname === "/journals"
                    ? "text-[#750000] bg-red-50"
                    : "text-gray-700"
                }`}
              >
                Journals
                <i
                  className={`fas fa-chevron-down text-xs transition-transform duration-200 ${mobileJournalsOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileJournalsOpen && (
                <div className="bg-gray-50 border-t border-gray-100">
                  <Link
                    to="/journals"
                    className="block px-8 py-2.5 text-sm text-[#750000] font-medium hover:bg-gray-100 border-b border-gray-100"
                  >
                    All Journals
                  </Link>
                  {journalLinks.map((j) => (
                    <a
                      key={j.label}
                      href={j.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block px-8 py-2.5 text-sm text-gray-600 hover:text-[#750000] hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                    >
                      {j.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Books */}
            <Link
              to="/books"
              className={`px-6 py-3.5 text-sm font-medium border-b border-gray-100 transition-colors hover:bg-gray-50 hover:text-[#750000] ${
                location.pathname === "/books"
                  ? "text-[#750000] bg-red-50 border-l-4 border-l-[#750000]"
                  : "text-gray-700"
              }`}
            >
              Books
            </Link>

            {/* Academic Service expandable */}
            <div className="border-b border-gray-100">
              <button
                onClick={() => setMobileServiceOpen((o) => !o)}
                className="w-full flex items-center justify-between px-6 py-3.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-[#750000]"
              >
                Academic Service
                <i
                  className={`fas fa-chevron-down text-xs transition-transform duration-200 ${mobileServiceOpen ? "rotate-180" : ""}`}
                />
              </button>
              {mobileServiceOpen && (
                <div className="bg-gray-50 border-t border-gray-100">
                  {navAcademicServices.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      className="block px-8 py-2.5 text-sm text-gray-600 hover:text-[#750000] hover:bg-gray-100 border-b border-gray-100 last:border-b-0"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Remaining links */}
            {[
              { label: "Conferences & Events", to: "/conference" },
              { label: "Proceedings", to: "/proceeding" },
              { label: "For Authors", to: "/for-authors" },
              { label: "Career", to: "/career" },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`px-6 py-3.5 text-sm font-medium border-b border-gray-100 transition-colors hover:bg-gray-50 hover:text-[#750000] ${
                  location.pathname === item.to
                    ? "text-[#750000] bg-red-50 border-l-4 border-l-[#750000]"
                    : "text-gray-700"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Link to="/contact" className="mx-3 my-3 btn-primary text-center">
              Contact Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
