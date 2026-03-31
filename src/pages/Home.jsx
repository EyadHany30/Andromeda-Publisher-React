import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
/* ── data ── */
import { journals } from "../data/journals";
import { stats, academicServices, newsSlides } from "../data/home";
import { featuredConferences } from "../data/conferences";
import { StatItem } from "../hooks/statItem";

export default function Home() {
  const [slide, setSlide] = useState(0);
  const prev = () =>
    setSlide((s) => (s - 1 + newsSlides.length) % newsSlides.length);
  const next = () => setSlide((s) => (s + 1) % newsSlides.length);
  useEffect(() => {
    const t = setInterval(
      () => setSlide((s) => (s + 1) % newsSlides.length),
      5000,
    );
    return () => clearInterval(t);
  }, []);

  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative h-[500px] sm:h-[600px] overflow-hidden"
        id="home"
      >
        <img
          fetchpriority="high"
          src="/assets/i1.jpeg"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover brightness-150"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a1a2e]/80 to-[#1a1a2e]/40" />
        <div className="relative container h-full flex flex-col justify-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Open Access Publishing
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 mb-8">
            Empowering Scientists through Science
          </p>
          <div className="flex gap-3 flex-wrap">
            <Link to="/journals" className="btn-primary">
              Explore Journals
            </Link>
            <Link
              to="/contact"
              className="inline-block border-2 border-white text-white px-6 py-3 rounded font-semibold text-lg transition-all hover:bg-white hover:text-[#1a1a2e]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Journals Carousel ── */}
      <section className="bg-gray-50 py-16">
        <div className="container">
          <h2 className="section-title">Journals</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3   gap-4 mb-8">
            {journals.map((j) => (
              <a
                key={j.title}
                href={j.href}
                target="_blank"
                rel="noreferrer"
                className="group bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col items-center gap-3"
              >
                <img
                  loading="lazy"
                  src={j.img}
                  alt={j.title}
                  className="h-auto object-contain"
                />
                <span className="text-xl font-semibold text-[#1a1a2e] group-hover:text-[#750000] transition-colors">
                  {j.title}
                </span>
                <span className="text-md text-[#750000] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  View Details <i className="fas fa-arrow-right" />
                </span>
              </a>
            ))}
          </div>
          <div className="text-center">
            <Link to="/journals" className="btn-primary">
              View All Journals
            </Link>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── News Slider ── */}
      <section className="py-16">
        <div className="container">
          <h2 className="section-title">News</h2>

          <div className="relative overflow-hidden rounded-2xl shadow-lg bg-white ">
            {newsSlides.map((s, i) => (
              <div
                key={i}
                className={`transition-all duration-500 ${i === slide ? "opacity-100" : "opacity-0 absolute inset-0"}`}
              >
                <div className="flex flex-col-reverse md:flex-row h-full">
                  <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                    <span className="inline-block bg-[#750000] text-white text-lg font-semibold px-3 py-1 rounded-full mb-4 w-fit">
                      {s.badge}
                    </span>
                    <h3 className="text-3xl font-bold text-[#1a1a2e] mb-4 text-justify">
                      {s.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed text-md text-justify ">
                      {s.desc}
                    </p>
                    <a
                      href={s.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-[#750000] font-semibold hover:gap-3 transition-all text-xl"
                    >
                      {s.linkText} <i className="fas fa-arrow-right" />
                    </a>
                  </div>
                  <div className="md:w-1/2 h-80 md:h-96 ">
                    <img
                      loading="lazy"
                      src={s.img}
                      alt={s.title}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
            <button
              onClick={prev}
              aria-label="Previous slide"
              className="absolute left-3 bottom-2 -translate-y-1/2 w-9 h-9 bg-[#1a1a2e] hover:bg-gray-600 rounded-full shadow flex items-center justify-center z-20"
            >
              <i className="fas fa-chevron-left text-white" />
            </button>

            <button
              onClick={next}
              aria-label="Next slide"
              className="absolute right-3 bottom-2 -translate-y-1/2 w-9 h-9 bg-[#1a1a2e] hover:bg-gray-600 rounded-full shadow flex items-center justify-center z-20"
            >
              <i className="fas fa-chevron-right text-white" />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-4">
            {newsSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${i === slide ? "bg-[#750000] w-6" : "bg-gray-300"}`}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Books ── */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <h2 className="section-title">Books</h2>
          <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col-reverse md:flex-row">
            <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <p className="text-gray-600 leading-relaxed mb-6 text-justify ">
                We publish high-quality academic and professional books,
                including monographs, edited volumes, conference proceedings,
                and reference works, across a wide range of disciplines.
              </p>
              <Link
                to="/books"
                className="inline-flex items-center gap-2 text-[#750000] font-semibold hover:gap-3 transition-all text-xl"
              >
                Read More <i className="fas fa-arrow-right" />
              </Link>
            </div>
            <div className="md:w-1/2 h-64 md:h-80 ">
              <img
                loading="lazy"
                src="/assets/b4.jpeg"
                alt="Books Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Academic Services ── */}
      <section className="py-16" id="academic-service">
        <div className="container">
          <h2 className="section-title">Academic Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {academicServices.map((s) => (
              <div
                key={s.title}
                className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 flex flex-col gap-4 "
              >
                <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mx-auto">
                  <i className="fas fa-graduation-cap text-[#750000] text-xl " />
                </div>
                <h3 className="text-2xl font-bold text-[#1a1a2e] text-center">
                  {s.title}
                </h3>
                <p className="text-gray-600 text-md flex-1">{s.desc}</p>
                <Link to="/contact" className="btn-primary text-center text-md">
                  Get Quotation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── Conferences ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container">
          <h2 className="section-title mb-8">Conference & Events</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 ">
            {featuredConferences.map((c) => (
              <a
                key={c.href}
                href={c.href}
                target="_blank"
                rel="noreferrer"
                className="conference-card group relative overflow-hidden rounded-xl shadow-md md:col-span-4"
              >
                <div className={`conference-image overflow-hidden ${"h-64"}`}>
                  <img
                    loading="lazy"
                    src={c.img}
                    alt={c.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="flex items-center gap-2 bg-[#1a1a2e] text-white px-3 py-1  w-fit absolute top-3 left-3 rounded">
                  <span className="text-md font-bold text-white">{c.day}</span>
                  <span className="text-sm text-gray-300 uppercase">
                    {c.month}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white text-lg font-semibold leading-tight  text-white px-3 py-1  w-fit">
                    {c.title}
                  </h3>
                </div>
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/conference" className="btn-primary">
              View All Conferences
            </Link>
          </div>
        </div>
      </section>
      <div className="section-divider" />

      {/* ── Stats ── */}
      <section className="py-6 bg-[#1a1a2e]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {stats.map((s) => (
              <StatItem key={s.label} {...s} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
