export interface SkillCategory {
  label: string;
  skills: { name: string; icon: string }[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Frontend",
    skills: [
      { name: "React JS", icon: "⚛" },
      { name: "Next.js", icon: "▲" },
      { name: "Angular", icon: "🅰" },
      { name: "TypeScript", icon: "TS" },
      { name: "Tailwind CSS", icon: "✦" },
      { name: "shadcn/ui", icon: "◼" },
      { name: "Material UI", icon: "◈" },
      { name: "Mantine UI", icon: "◇" },
      { name: "Styled Components", icon: "💅" },
      { name: "Framer Motion", icon: "◉" },
      { name: "Responsive Design", icon: "⬚" },
    ],
  },
  {
    label: "State & Architecture",
    skills: [
      { name: "Redux Toolkit", icon: "⬡" },
      { name: "TanStack Query", icon: "⇄" },
      { name: "Zustand", icon: "⊕" },
      { name: "Context API", icon: "◆" },
      { name: "TanStack Table", icon: "⊞" },
      { name: "Design Patterns", icon: "⬡" },
      { name: "System Design", icon: "⚙" },
      { name: "Feature-Sliced Design", icon: "FSD" },
      { name: "Clean Architecture", icon: "CA" },
    ],
  },
  {
    label: "Backend & APIs",
    skills: [
      { name: "Node.js", icon: "⬡" },
      { name: "NestJS", icon: "N" },
      { name: "Express", icon: "Ex" },
      { name: "Strapi", icon: "S" },
      { name: "GraphQL", icon: "❖" },
      { name: "REST APIs", icon: "⇄" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "Prisma", icon: "Pr" },
      { name: "MongoDB", icon: "🍃" },
      { name: "JWT", icon: "🔑" },
    ],
  },
  {
    label: "Tools & Integrations",
    skills: [
      { name: "Git & GitHub", icon: "⎇" },
      { name: "Figma", icon: "◉" },
      { name: "Postman", icon: "✦" },
      { name: "Azure", icon: "☁" },
      { name: "Mapbox", icon: "📍" },
      { name: "Google Maps", icon: "🗺" },
      { name: "Cloudinary", icon: "🖼" },
      { name: "Vite", icon: "⚡" },
      { name: "GSAP", icon: "✧" },
      { name: "next-intl", icon: "🌐" },
      { name: "React Hook Form", icon: "RHF" },
      { name: "Zod", icon: "Z" },
      { name: "Recharts", icon: "📊" },
    ],
  },
  {
    label: "AI Tools",
    skills: [
      { name: "Claude Code", icon: "✦" },
      { name: "ChatGPT", icon: "🤖" },
      { name: "GitHub Copilot", icon: "🐙" },
      { name: "Figma AI (Figma Make)", icon: "🎨" },
      { name: "MCP", icon: "🔌" },
    ],
  },
];

export const marqueeRow1 = [
  "React JS",
  "Next.js",
  "Angular",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Material UI",
  "Mantine UI",
  "Redux Toolkit",
  "TanStack Query",
  "Node.js",
  "NestJS",
  "MongoDB",
  "GraphQL",
  "PostgreSQL",
];

export const marqueeRow2 = [
  "Framer Motion",
  "Styled Components",
  "Zustand",
  "Context API",
  "Express",
  "Strapi",
  "TanStack Table",
  "Azure",
  "Design Patterns",
  "Git & GitHub",
  "REST APIs",
  "Figma",
  "Postman",
  "Mapbox",
  "next-intl",
];

export const marqueeRow3 = [
  "NestJS",
  "Azure",
  "TanStack Table",
  "Design Patterns",
  "Strapi",
  "GSAP",
  "Vite",
  "Redux Query",
  "Framer Motion",
  "TypeScript",
  "Prisma",
  "Cloudinary",
];
