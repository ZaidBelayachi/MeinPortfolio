import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  nextjs,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  pc,
  ibntofail,
  essiam,
  
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  outpost,
  shopcart,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About me",
  },
  {
    id: "works",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  
  {
    name: "Next JS",
    icon: nextjs,
  },
  
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "2-Year Studies in Computer Science (Bac+2)",
    company_name: "Essiam",
    icon: essiam,
    iconBg: "#383E56",
    date: " 2021 - 2023",
    points: [
      "Built core foundations in frontend and backend web development using HTML, CSS, JavaScript, and PHP.",
      "Designed relational database schemas and information systems using the Merise modeling methodology.",
      "Developed strong proficiency in technical documentation, data organization, and office productivity tools (Microsoft Word & Excel).",
    ],
  },
  {
    title: "Licence Professionnelle in Computer Science",
    company_name: "University Ibn Tofaïl  Kénitra",
    icon: ibntofail,
    iconBg: "#383E56",
    date: " 2024 - 2025",
    points: [
      "Completed specialized coursework in web development, relational databases, software engineering, and object-oriented programming.",
      "Built academic and capstone projects applying modern frontend and backend architectures",
      "Strengthened problem-solving, version control (Git/GitHub), and clean code practices.",
    ],
  },

  {
    title: "Self-Directed Full-Stack Development",
    company_name: "Independent Study & Project Builds",
    icon: pc,
    iconBg: "#383E56",
    date: " 2025 - 2026",
    points: [
      "Dedicated  year of intensive self-study to mastering modern JavaScript/TypeScript ecosystems (React, Next.js, Node.js, Express)",
      "Managed source control across all projects with Git and GitHub, maintaining structured repositories, feature branches, and clean commit histories.",
      
    ],
  },

  {
    title: "Full-Stack E-Commerce Platform (Shopcart)",
    company_name: "Next.js • Sanity CMS • Stripe • Clerk",
    icon: shopify,
    iconBg: "#383E56",
    date: " 2026 - Present",
    points: [
      "Developed a full-stack e-commerce storefront with Next.js App Router, TypeScript, Tailwind CSS, and Sanity CMS with TypeGen.",
      "Implemented persistent client-side cart and wishlist state with Zustand alongside Clerk authentication gates.",
      "Integrated Stripe Checkout Server Actions and verified webhook handlers to automate order creation and inventory updates.",
    ],
  },
  
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Agentic Workspace Platform (Outpost)",
    description:
      "Collaborative AI workspace enabling teams to brainstorm on an interactive visual canvas, co-write documents in real time with an AI agent, and organize project workflows seamlessly.",
    tags: [
      {
        name: "TypeScript",
        color: "blue-text-gradient",
      },
      {
        name: "Supabase",
        color: "green-text-gradient",
      },
      {
        name: "Next js",
        color: "pink-text-gradient",
      },
    ],
    image: outpost,
    source_code_link: "https://github.com/ZaidBelayachi/outpost",
    live_link: "https://outpost-seven-alpha.vercel.app",
  },
  {
    name: "Ecommerce Website (Shopcart)",
    description:
      "Full-stack e-commerce storefront featuring dynamic product filtering, persistent cart and wishlist management, Clerk authentication, Stripe checkout with automated webhook order processing, and Sanity CMS inventory management.",
    tags: [
      {
        name: "react / nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "stripe",
        color: "green-text-gradient",
      },
      {
        name: "sanity",
        color: "pink-text-gradient",
      },
    ],
    image: shopcart,
    source_code_link: "https://github.com/ZaidBelayachi/ShopCart_ecommerce",
    live_link: "https://shop-cart-ecommerce-nine.vercel.app",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };