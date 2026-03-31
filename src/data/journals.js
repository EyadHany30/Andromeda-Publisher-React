export const journals = [
  {
    logo: "/assets/logos/awl-removebg-preview.png",
    title: "AWL",
    fullName: "Arabic & World Literature Journal",
    year: "2020",
    href: "https://awl.andromedapublisher.org/index.php/AWL",
    img: "/assets/journals/awl.png",
  },
  {
    logo: "/assets/logos/jais-removebg-preview.png",
    title: "JAIS",
    fullName: "Journal of Advanced Instrumentation in Science",
    year: "2022",
    href: "https://jais.andromedapublisher.org/index.php/JAIS",
    img: "/assets/journals/jais.png",
  },
  {
    logo: "/assets/logos/JMLFS-removebg-preview.png",
    title: "JMLFS",
    fullName: "Journal of Machine Learning in Fundamental Science",
    year: "2022",
    href: "https://mlfs.andromedapublisher.org/index.php/JMLFS",
    img: "/assets/journals/jmlfs.png",
  },
  {
    logo: "/assets/logos/phep-removebg-preview.png",
    title: "PHEP",
    fullName: "Progress in High Energy Physics",
    year: "2024",
    href: "https://phep.andromedapublisher.org/index.php/PHEP",
    img: "/assets/journals/phep.png",
  },
  {
    logo: "/assets/logos/seas-removebg-preview.png",
    title: "SEAS",
    fullName: "Studies in Egyptian Archaeology & Science",
    year: "2024",
    href: "https://seas.andromedapublisher.org/index.php/SEAS",
    img: "/assets/journals/seas.png",
  },
  {
    logo: "/assets/logos/ttp-removebg-preview.png",
    title: "TTP",
    fullName: "Trends in Theoretical Physics",
    year: "2024",
    href: "https://ttp.andromedapublisher.org/index.php/ttpjournal",
    img: "/assets/journals/ttp.png",
  },
];

// Shorter list used in Navbar dropdowns and Home carousel (no logo needed)
export const journalLinks = journals.map(({ title, href }) => ({
  label: title,
  href,
}));
