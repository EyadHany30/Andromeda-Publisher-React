import React from "react";

export default function About() {
  return (
    <main>
      {/* Who We Are */}
      <section className="py-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="/assets/about.jpeg"
                alt="Andromeda"
                className="w-full rounded-2xl shadow-xl object-cover max-h-[480px]"
              />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#750000] rounded-2xl opacity-20" />
            </div>
            <div>
              <h2 className="section-title">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Andromeda is a leading academic publisher dedicated to the
                dissemination of high-quality, peer-reviewed, open-access
                journals across a broad spectrum of academic disciplines.
                Founded in December 2017 by a distinguished group of academics
                and scientists from the United Kingdom, the United States, and
                Egypt, Andromeda is committed to advancing global scholarly
                communication and supporting the academic community through
                excellence, integrity, and innovation.
              </p>
              <div className="flex flex-col gap-4">
                {[
                  {
                    icon: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
                    title: "Exceptional Quality Standards",
                  },
                  {
                    icon: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z M12 6v6l4 2",
                    title: "Efficient and Timely Delivery",
                  },
                  {
                    icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
                    title: "Highly Experienced Expert Team",
                  },
                ].map((f) => (
                  <div
                    key={f.title}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-[#750000]/10 rounded-xl flex items-center justify-center shrink-0">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#750000"
                        strokeWidth="2"
                      >
                        <path d={f.icon} />
                      </svg>
                    </div>
                    <h4 className="font-semibold text-[#1a1a2e]">{f.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
                title: "Our Vision",
                text: "Andromeda envisions becoming a globally recognized leader in academic publishing and research support, empowering scientists and scholars to share knowledge without barriers. We strive to shape the future of scholarly communication by promoting open science, ethical publishing practices, and impactful research that contributes to scientific advancement and societal development.",
                accent: "bg-[#750000]",
              },
              {
                icon: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
                title: "Our Mission",
                text: "Andromeda's mission is to advance scholarly knowledge by providing high-quality, peer-reviewed, open-access publishing platforms that support researchers, academics, and professionals worldwide. Through journals, books, conferences, academic services, and capacity-building workshops, we are committed to upholding the highest standards of academic integrity, editorial excellence, and accessibility.",
                accent: "bg-[#750000]",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl shadow-md p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <div
                  className={`w-16 h-16 ${card.accent} rounded-2xl flex items-center justify-center mb-6`}
                >
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                  >
                    <path d={card.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-[#1a1a2e] mb-4">
                  {card.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
