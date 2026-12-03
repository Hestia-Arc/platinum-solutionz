// import { StaticImageData } from "next/image";
// import Cadence from "../public/Cadence-Store.png";
// import Splitify from "../public/Splitify-dashboard.png";

export interface IProjectProps {
  id: number;
  title: string;
  img: string;
  link?: string;
  desc?: string;
  stack: string[];
  src?: string;
  api?: string;
  date?: string;
  p1?: string;
  p2?: string;
  type: string;
}

export const projects: IProjectProps[] = [
  {
    id: 1,
    title: "LeCadence Decor",
    img: "/Cadence-Store.png",
    link: "https://lecadance-decor--storefront.pages.dev/",
    desc: "Developing a full-stack e-commerce platform. (in development) ",
    stack: [
      "Reactjs, Typescript, TailwindCSS, ReduxToolkits, Nestjs, PostgreSQL, Supabase, Turborepo,",
    ],
    src: "https://github.com/Hestia-Arc/cadence-store.git",
    type: "web app",
  },
   {
    id: 2,
    title: "AI Product Integrity System",
    img: "/Product-Listing-pic.png",
    link: "https://ai-pd-integrity-system-solz.streamlit.app/",
    desc: "AI-powered product listing integrity monitoring application.(in development)",
    stack: [
      "Python, Google Gemini API, Pydantic, Streamlit",
    ],
    src: "https://github.com/Hestia-Arc/cr-cycle-crm.git",
    api: "https://github.com/Hestia-Arc/cr-cycle-crm.git",
    type: "web app",
  },
  
  {
    id: 3,
    title: "Icon Legal",
    img: "/p-icon-legal.png",
    link: "https://iconlegal.ca",
    desc: "A Canadian Law Firm. ",
    stack: ["Nextjs, TailwindCSS, Firebase hosting"],
    type: "website",
  },
  {
    id: 4,
    title: "Reydesk",
    img: "/reydesk-shot.png",
    link: "https://reydesk.com",
    desc: "An help-desk management system. (At Netware Innovative Labs)",
    stack: [
      "React, Typescript, MUI, TailwindCSS, ReduxToolkits, Socket.io, Axios, Framer-motion",
    ],
    src: "",
    type: "web app",
  },
  {
    id: 5,
    title: "Splitify",
    img: "/Splitify-dashboard.png",
    link: "https://splitify-frontend.onrender.com",
    desc: "A MERN stack expense splitting application with a landing page and a dashboard. ",
    stack: [
      "React.js, TailwindCSS, ReduxToolkits, Node.js, Express, MongoDB, Axios",
    ],
    src: "https://github.com/Hestia-Arc/splitify_frontend.git",
    api: "https://github.com/Hestia-Arc/splitify_backend.git",
    date: "June 2024",
    p1: "This is a group project from Shecode Africa X FedEx academy cohort 1. I was in the backend development track and gained a lot of valuable experience working on a MERN full-stack application for the first time.",
    p2: "While I handled the backend operations, I also worked closely with the frontend developer to manage state and integrate the API, since I have experience in frontend development.  ",
    type: "web app",
  },
  {
    id: 6,
    title: "Spring Strategy",
    img: "/Home-SpringStrategyPic.png",
    link: "https://spring-strategy-f148c.firebaseapp.com/",
    desc: "A responsive website for a consulting firm.",
    stack: ["HTML, CSS, Vanilla Javascript "],
    // src: "https://github.com/Hestia-Arc/spring-strategy.git",
    p1: "A responsive website for a consulting firm that conduct research to provide innovative ideas to their clients by analyze market trends, assess operational efficiency, or identify growth opportunities. ",
    type: "website",
  },
// {
  //   id: 1,
  //   title: "Cr-Cycle AI-Powered CRM",
  //   img: "/p-cr-crm.png",
  //   link: "https://cr-cycle-crm.vercel.app/",
  //   desc: "An AI-powered real estate crm.(in development mode). ",
  //   stack: [
  //     "Nestjs, Neon, Prisma, Zod, Nextjs, Typescript, Tanstack Query, Shadcn UI, TailwindCSS",
  //   ],
  //   src: "https://github.com/Hestia-Arc/cr-cycle-crm.git",
  //   api: "https://github.com/Hestia-Arc/cr-cycle-crm.git",
  //   type: "web app",
  // },
  // {
  //   id: 2,
  //   title: "Recykle Naija",
  //   img: "/Weather-Application.resized.png",
  //   link: "",
  //   desc: "A gamify recycling app(3mtt hackathon project)",
  //   stack: ["React-Native, Expo, Mobx, Tanstack Query, TailwindCSS"],
  //   type: "mobile app",
  // },

  // {
  //   id: 8,
  //   title: "SciPrimeX",
  //   img: "/Home-SpringStrategyPic.png",
  //   link: "https://sciprimex.com",
  //   stack: ["wordpress"],
  //   type: "wordpress",
  // },
  // {
  //   id: 8,
  //   title: "Cyesiscare",
  //   img: "/p-cyesiscare.png",
  //   link: "https://cyesiscare.com",
  //   stack: ["wordpress"],
  //   type: "wordpress",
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

export const wordPressProjects = [
  { id: 1, name: "SciPrimeX", img: "", link: "https://sciprimex.com" },
  { id: 2, name: "Cyesiscare", img: "", link: "https://cyesiscare.com" },
];

export const resourceData = [
  {
    id: 1,
    title: "Software Design and Architecture",
    link: "https://khalilstemmler.com/articles/software-design-architecture/full-stack-software-design/",
    img: "/RD-1.jpg",
    tag: "articles",
  },
  {
    id: 2,
    title: "Client-Side Architecture Basics [Guide]",
    link: "https://khalilstemmler.com/articles/client-side-architecture/introduction/",
    img: "/RD-2.jpg",
    tag: "articles",
  },
  {
    id: 3,
    title: "How Web Apps Work: AJAX, APIs, and Data Transfer",
    link: "https://blog.isquaredsoftware.com/2020/11/how-web-apps-work-ajax-apis-data/",
    img: "/RD-3.jpg",
    tag: "articles",
  },
  {
    id: 4,
    title: "Front-end handbook 2019",
    link: "https://frontendmasters.com/guides/front-end-handbook/2019/",
    img: "/RD-4.jpg",
    tag: "articles",
  },
  {
    id: 5,
    title: "Front-end handbook 2024",
    link: "https://frontendmasters.com/guides/front-end-handbook/2024/",
    img: "/RD-5.jpg",
    tag: "articles",
  },
  // {
  //   id: 6,
  //   title: "Architecture",
  //   link: "arch.com",
  //   img: "",
  //   tag: "videos"
  // },
  // {
  //   id: 7,
  //   title: "Architecture",
  //   link: "arch.com",
  //   img: "",
  //   tag: "videos"
  // },
  // {
  //   id: 8,
  //   title: "Architecture",
  //   link: "arch.com",
  //   img: "",
  //   tag: "books"
  // }
];
