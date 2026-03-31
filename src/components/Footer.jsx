import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-gray-300">
      <div className="container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div>
            <Link to="/">
              <img
                src="/assets/logos/andromeda.png"
                alt="Andromeda Publisher"
                className="h-14 mb-4 brightness-200"
              />
            </Link>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              Andromeda Publishing and Academic Services is dedicated to
              advancing scientific research through high-quality open access
              publishing and comprehensive academic support services.
            </p>
            <div className="flex gap-2">
              {[
                {
                  icon: "fab fa-facebook-f",
                  href: "https://www.facebook.com/Andromedapublishing",
                },
                {
                  icon: "fab fa-linkedin-in",
                  href: "https://www.linkedin.com/company/andromeda-publishing/",
                },
                {
                  icon: "fab fa-youtube",
                  href: "https://www.youtube.com/channel/UCJirB36BPwk-6wg5rTXqrPQ",
                },
                {
                  icon: "fab fa-instagram",
                  href: "https://www.instagram.com/andromeda_publishing2017",
                },
              ].map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.icon}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:bg-[#750000]"
                >
                  <i className={`${s.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold text-base mb-4 pb-2 border-b border-white/10">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "About", to: "/about" },
                { label: "Journals", to: "/journals" },
                { label: "Books", to: "/books" },
                { label: "Academic Services", to: "/#academic-service" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-angle-right text-[#ffffff] text-xs" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold text-base text-lg mb-4 pb-2 border-b border-white/10">
              Resources
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Conferences & Events", to: "/conference" },
                { label: "Proceedings", to: "/proceeding" },
                { label: "Careers", to: "/career" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors flex items-center gap-2"
                  >
                    <i className="fas fa-angle-right text-[#ffffff] text-xs" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-xl text-base mb-4 pb-2 border-b border-white/10">
              Contact Us
            </h3>
            <ul className="space-y-3">
              {[
                {
                  icon: "fas fa-map-marker-alt",
                  text: "178, Merton High Street, London, SW19 1AY, United Kingdom",
                },
                { icon: "fas fa-phone", text: "+44 756 3250 142" },
                {
                  icon: "fas fa-envelope",
                  text: (
                    <a
                      href="mailto:executive_director@andromedapublisher.org"
                      className=" hover:underline"
                    >
                      executive_director
                      <br />
                      @andromedapublisher.org
                    </a>
                  ),
                },
                { icon: "fas fa-clock", text: "Sun – Thu: 9:00 AM – 5:00 PM" },
              ].map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-gray-400">
                  <i
                    className={`${item.icon} text-[#ffffff] mt-0.5 shrink-0`}
                  />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Andromeda Publishing and Academic
            Services. All Rights Reserved.
          </p>
          <Link
            to="/rights"
            className="text-xs text-gray-500 hover:text-white transition-colors"
          >
            Right Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
