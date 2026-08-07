export interface Experience {
  id: number;
  role: string;
  company: string;
  type: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  current: boolean;
}

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Frontend Engineer",
    company: "Tech Flow | Software & Digital Solutions",
    type: "Full-Time",
    period: "July 2026 — Present",
    location: "Amsterdam, Netherlands · Remote",
    description:
      "Delivering production SaaS platforms for international clients — from a multi-language matchmaking platform and its admin/agent dashboards to an events-booking product and a full-stack SEO content management system.",
    highlights: [
      "Built core service pages for Zefaaf, a 13+ language Islamic matchmaking platform (Next.js 15, React 19, Tailwind CSS 4, next-intl) with full Arabic RTL support, SEO structured data, and Framer Motion animations",
      "Developed the Zefaf Admin & Agent Dashboard (React, Vite, TanStack Query, Zustand) covering VIP management, payments, identity verification, marriage-request workflows, Mapbox location tools, and Recharts reporting",
      "Built Rewaq, an events discovery & booking platform (Next.js, next-intl, Framer Motion, GSAP) with shadcn UI, React Hook Form, and Zod validation",
      "Delivered a full-stack SEO Dashboard (Node.js, Express, PostgreSQL, Prisma + React/Vite) with a multi-language blog approval workflow, role-based access control, JWT auth, and Cloudinary image management",
    ],
    current: true,
  },
  {
    id: 2,
    role: "Frontend Web Developer — React.js",
    company: "Innovatek",
    type: "Full-Time",
    period: "April 2024 — Present",
    location: "Dubai, UAE · Remote",
    description:
      "Built CAFM Admin, an enterprise facility-management panel for commercial properties, and contributed to Ana Coins, an e-commerce platform for rare coins in the UAE market.",
    highlights: [
      "Built CAFM Admin (React 19, TypeScript, Mantine UI, Feature-Sliced Design) — a bilingual EN/AR RTL panel for managing properties, work orders, maintenance complaints, inspections, and PPM plans with permission-based access control",
      "Integrated a .NET backend via REST (Axios) and GraphQL, using TanStack Query for server state and Zustand for client state",
      "Implemented server-side data grids, dynamic date filtering, audit logging, file uploads, and theme-aware light/dark mode",
      "Built the customer-facing app for Ana Coins — authentication with OTP verification, product catalog with pagination and filtering, wishlist/cart persistence, and Google Maps delivery-address selection",
    ],
    current: false,
  },
  {
    id: 3,
    role: "Freelance Front-End / Full-Stack Developer",
    company: "Freelancer.com",
    type: "Freelance",
    period: "Ongoing",
    location: "Remote",
    description:
      "Delivered web development solutions for international clients on Freelancer.com using Firebase, JavaScript, Node.js, and PHP — maintaining a 5.0 rating.",
    highlights: [
      "Completed production-ready projects across modern JavaScript, Node.js, PHP, and Firebase stacks",
      "Collaborated directly with clients to gather requirements and ship within deadlines",
      "Earned a 5.0 rating for technical quality, professionalism, and reliability",
    ],
    current: false,
  },
  {
    id: 4,
    role: "Front-End Intern",
    company: "CodeAlpha",
    type: "Internship",
    period: "May 2024 — Present",
    location: "Remote",
    description:
      "Contributed to real-world frontend projects as part of the CodeAlpha internship program, sharpening skills in React, component architecture, and collaborative development workflows.",
    highlights: [
      "Built and delivered assigned frontend tasks using React and Tailwind CSS",
      "Collaborated with the team through Git-based version control workflows",
      "Participated in code reviews and integrated feedback to improve code quality",
    ],
    current: false,
  },
  {
    id: 5,
    role: "Front-End Intern",
    company: "GamifierSA",
    type: "Internship",
    period: "May 2024",
    location: "Riyadh, Saudi Arabia · Remote",
    description:
      "Short-term remote internship with a Saudi-based gamification startup. Contributed to frontend tasks and gained exposure to product-oriented development in an international remote environment.",
    highlights: [
      "Implemented UI components aligned with the product's gamification design language",
      "Worked in a fully remote cross-cultural team environment",
    ],
    current: false,
  },
  {
    id: 6,
    role: "Full Stack MERN — Evening Track",
    company: "ITI Scholarship",
    type: "Education",
    period: "May 2024 (3 months)",
    location: "Egypt",
    description:
      "Intensive 3-month scholarship programme by the Information Technology Institute (ITI) covering the complete MERN stack under professional guidance.",
    highlights: [
      "Covered Node.js, Express, MongoDB, and React in a structured curriculum",
      "Delivered a full-stack capstone project within the programme",
    ],
    current: false,
  },
  {
    id: 7,
    role: "Front-End Development Track",
    company: "ITI Scholarship",
    type: "Education",
    period: "2020 — 2021",
    location: "Egypt",
    description:
      "Foundational front-end scholarship programme by ITI covering HTML, CSS, JavaScript, and modern UI development workflows.",
    highlights: [
      "Gained strong foundational skills in semantic HTML, CSS layouts, and vanilla JS",
      "Built and presented a front-end graduation project to ITI instructors",
    ],
    current: false,
  },
  {
    id: 8,
    role: "B.Sc. Computers & Information",
    company: "Al-Manoufia University",
    type: "Education",
    period: "2022 — 2023",
    location: "Egypt",
    description:
      "Bachelor's degree in Computers and Information from Al-Manoufia University, providing a solid grounding in computer science principles, algorithms, and software engineering.",
    highlights: [
      "Studied data structures, algorithms, databases, and software engineering",
      "Applied academic knowledge to practical web development projects",
    ],
    current: false,
  },
];
