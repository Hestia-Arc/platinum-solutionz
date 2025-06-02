// import { StaticImageData } from "next/image";
// import Cadence from "../public/Cadence-Store.png";
// import Splitify from "../public/Splitify-dashboard.png";

export interface IProjectProps {
  id: number;
  title: string;
  img: string;
  link: string;
  desc: string;
  stack: string[];
  src: string;
  api?: string;
  date?: string;
  p1?: string;
  p2?: string;
}

export const projects: IProjectProps[] = [
  {
    id: 1,
    title: "Reydesk",
    img: "/Cadence-Store.png",
    link: "https://reydesk.com",
    desc: "An help-desk application. ",
    stack: [
      "Nodejs, Express, PostgreSQL, Reactjs, Typescript, TailwindCSS, ReduxToolkits, Framer-motion, Firebase",
    ],
    src: "",
  },
  // {
  //   id: 2,
  //   title: "LeCadence store",
  //   img: "/Cadence-Store.png",
  //   link: "https://cadence-store.vercel.app/",
  //   desc: "A PERN e-commerce application ...(in development mode). ",
  //   stack: [
  //     "Nodejs, Express, PostgreSQL, Reactjs, Typescript, TailwindCSS, ReduxToolkits, Framer-motion, Firebase",
  //   ],
  //   src: "https://github.com/Hestia-Arc/cadence-store.git",
  // },
  

  // {
  //   id: 3,
  //   title: "Splitify",
  //   img: "/Splitify-dashboard.png",
  //   link: "https://splitify-frontend.onrender.com",
  //   desc: "A MERN stack expense splitting application. It has a landing page and a dashboard. ",
  //   stack: [
  //     "React.js, TailwindCSS, ReduxToolkits, Node.js, Express, MongoDB, Axios",
  //   ],
  //   src: "https://github.com/Hestia-Arc/splitify_frontend.git",
  //   api: "https://github.com/Hestia-Arc/splitify_backend.git",
  //   date: "June 2024",
  //   p1: "This is a group project from Shecode Africa X FedEx academy cohort 1. I was in the backend development track and gained a lot of valuable experience working on a MERN full-stack application for the first time.",
  //   p2: "While I handled the backend operations, I also worked closely with the frontend developer to manage state and integrate the API, since I have experience in frontend development.  ",
  // },
  // {
  //   id: 4,
  //   title: "  Cy_Cycle Real Estate CRM",
  //   img: "/Splitify-dashboard.png",
  //   link: "https://cadence-store.vercel.app/",
  //   desc: "A PERN e-commerce application ...(in development mode). ",
  //   stack: [
  //     "Nodejs, Express, PostgreSQL, Reactjs, Typescript, TailwindCSS, ReduxToolkits, Framer-motion, Firebase",
  //   ],
  //   src: "https://github.com/Hestia-Arc/cadence-store.git",
  // },

//   {
//     id: 1,
//     title: "Recipe App",
//     img: Recipe,
//     link: "https://recipe-app-three-kohl.vercel.app/",
//     desc: "A recipe application that allows user search meals by categories and present ingredients and methods of cooking each meal.",
//     stack: ["HTML", "TailwindCSS", "Typescript", "theMealDB"],
//     src: "",
//   },

//   {
//     id: 2,
//     title: "Movie Discovery App",
//     img: Movie,
//     link: "https://movie-discovery-app-hng.vercel.app/",
//     desc: "A movie discovery application, where user can discover top rated movies, see details about each one and search for a movie by title.",
//     stack: ["React", "MUI", "Fetch API", "The Movie DB API"],
//     src: "",
//   },

//   {
//     id: 3,
//     title: "ClearLink Landing page",
//     img: Clearlink,
//     link: "https://clearlink-alpha.vercel.app/",
//     desc: "A landing page built for TalentSync project assessment.(Desktop view)",
//     stack: ["React", "Material UI", "Vite"],
//     src: "",
//   },

//   {
//     id: 6,
//     title: "Restaurant Landing page",
//     img: Restaurant,
//     link: "https://mias-restuarant.vercel.app/",
//     desc: "A landing page for a restaurant business that provide information about the it and market its products.(...in dev mode)",
//     stack: ["React", "Material UI", "Vite"],
//     src: "",
//   },
];
// ===================================================================
// {
//   id: 3,
//   title: "Spring Strategy",
//   img: Spring,
//   img2: Spring2,
//   link: "https://springstrategy.com.ng",
//   desc: "A responsive website for a consulting firm.",
//   stack: ["HTML, CSS, Vanilla Javascript "],
//   src: "https://github.com/Hestia-Arc/spring-strategy.git",
//   p1: "A responsive website for a consulting firm that conduct research to provide innovative ideas to their clients by analyze market trends, assess operational efficiency, or identify growth opportunities. ",

// },
