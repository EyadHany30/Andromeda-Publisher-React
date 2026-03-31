import { papers as bsm2025Papers } from "./proceeding_data/bsm2025";
import { papers as bsm2023Papers } from "./proceeding_data/bsm2023";
import { papers as bsm2021Papers } from "./proceeding_data/bsm2021";
import { papers as nudm2020Papers } from "./proceeding_data/nudm2020";
import { papers as bsm2017Papers } from "./proceeding_data/bsm2017";

export const proceedings = [
  {
    img: "/assets/proceeding/p1.png",
    to: "/proceeding/bsm2025",
    title: "Beyond Standard Model: From Theory to Experiment (BSM-2025)",
    desc: "Sabanci University Karaköy Communication Center, Turkey. Start Date: Oct. 6, 2025, End Date: Oct. 9, 2025",
    papers: bsm2025Papers,
  },
  {
    img: "/assets/proceeding/p2.jpeg",
    to: "/proceeding/bsm2023",
    title: "Beyond Standard Model: From Theory to Experiment (BSM-2023)",
    desc: "Hurghada – Egypt, Start Date: Nov. 6, 2023, End Date: Nov. 9, 2023",
    papers: bsm2023Papers,
  },
  {
    img: "/assets/proceeding/p3.jpeg",
    to: "/proceeding/bsm2021",
    title:
      "The International Conference on Beyond Standard Model: From Theory To Experiment (BSM-2021)",
    desc: "Online conference hosted by Zewail City of Science and Technology, Egypt and Sabancı University, Turkey. Start Date: March 29, 2021, End Date: April 2, 2021",
    papers: bsm2021Papers,
  },
  {
    img: "/assets/proceeding/p4.png",
    to: "/proceeding/nudm2020",
    title:
      "The International Conference on Neutrinos and Dark Matter (NDM-2020)",
    desc: "Hurghada, Egypt. Start Date: Jan. 11, 2020, End Date: Jan. 14, 2020",
    papers: nudm2020Papers,
  },
  {
    img: "/assets/proceeding/p5.png",
    to: "/proceeding/bsm2017",
    title: "Beyond Standard Model: From Theory To Experiment (BSM-2017)",
    desc: "Hurghada, Egypt. Start Date: Dec. 17, 2017, End Date: Dec. 21, 2017",
    papers: bsm2017Papers,
  },
];
