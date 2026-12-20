export interface Project {
  id: number;
  number: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string;
  githubUrl?: string;
  backendUrl?: string;
  image: string;
  category: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "Zefaaf Platform",
    description:
      "Multi-language Islamic matchmaking and marriage platform serving Muslim communities worldwide, with core service pages for intelligent matching, identity verification, family consultation, and marriage registration.",
    tags: ["Next.js 15", "React 19", "Tailwind CSS 4", "next-intl", "Framer Motion"],
    liveUrl: "https://www.zefaaf.net/en/",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&q=80",
    category: "Matchmaking Platform",
    featured: true,
  },
  {
    id: 2,
    number: "02",
    title: "Zefaf Admin & Agent Dashboard",
    description:
      "Internal administration and agent portal for managing Zefaaf's operations — VIP user management, payments, identity verification, marriage-request approval workflows, event management, and support tooling.",
    tags: ["React", "Vite", "TanStack Query", "Zustand", "Mapbox", "Recharts"],
    liveUrl: "https://new-dashboard.zefaafapi.com",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80",
    category: "Admin Dashboard",
    featured: false,
  },
  {
    id: 3,
    number: "03",
    title: "Rewaq",
    description:
      "Events discovery and booking platform with event listings, detail pages, and checkout flows, built with smooth Framer Motion and GSAP animations.",
    tags: ["Next.js", "next-intl", "Framer Motion", "GSAP", "shadcn/ui", "Zod"],
    liveUrl: "https://www.rewaq.nl/en",
    image:
      "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1200&q=80",
    category: "Events & Booking",
    featured: false,
  },
  {
    id: 4,
    number: "04",
    title: "SEO Dashboard",
    description:
      "Production-grade, full-stack SEO content management system with multi-language blog management, a draft-to-published approval workflow, and role-based access control.",
    tags: ["Node.js", "Express", "PostgreSQL", "Prisma", "React", "Vite"],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=80",
    category: "SEO / CMS",
    featured: false,
  },
  {
    id: 5,
    number: "05",
    title: "Tabeebak",
    description:
      "A healthcare platform connecting patients with doctors. Features appointment booking, doctor search by specialty, patient profiles, and a clean medical-grade UI.",
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "REST API"],
    liveUrl: "https://tabeebak-frontend.vercel.app/",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/tabeebak-frontend",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&q=80",
    category: "Healthcare",
    featured: false,
  },
  {
    id: 6,
    number: "06",
    title: "Educational Platform",
    description:
      "Full-stack e-learning platform with course catalog, student dashboard, and admin controls. React frontend powered by a Node.js & Express REST API with MongoDB.",
    tags: ["React", "Node.js", "Express", "MongoDB", "TypeScript", "JWT"],
    liveUrl: "https://educational-platform-umber.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/educational-platform",
    backendUrl:
      "https://github.com/Mohamed-Mubarak-142000/educational-platform-BE",
    image:
      "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1200&q=80",
    category: "E-Learning",
    featured: false,
  },
  {
    id: 7,
    number: "07",
    title: "Electronic Shop",
    description:
      "Full-featured e-commerce store for electronics with product listings, shopping cart, user authentication, order tracking, and an admin dashboard.",
    tags: ["React", "Redux Toolkit", "Node.js", "MongoDB", "TypeScript"],
    liveUrl:
      "https://electronic-shop-client-ihu8akc17-142000s-projects.vercel.app/",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/electronic-shop-client",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 8,
    number: "08",
    title: "Chill Scoop",
    description:
      "Delightful ice cream shop website with a vibrant UI, product showcase, flavor catalog, and smooth animations for an engaging customer experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://chill-scoop.vercel.app/",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/chill-scoop",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=1200&q=80",
    category: "Food & Beverage",
    featured: false,
  },
  {
    id: 9,
    number: "09",
    title: "Underground Gym",
    description:
      "Multilingual gym website with membership plans, training schedules, and trainer profiles. Fully internationalized with next-intl for AR/EN locales.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "next-intl", "i18n"],
    liveUrl: "https://under-ground-gym.vercel.app/en",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/UnderGround-Gym-",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80",
    category: "Health & Fitness",
    featured: false,
  },
  {
    id: 10,
    number: "10",
    title: "Kahuitak",
    description:
      "Modern multilingual platform with a polished, accessible UI. Built with Next.js and next-intl for seamless internationalization across multiple locales.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "next-intl", "i18n"],
    liveUrl: "https://kahuitak.vercel.app/en",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/kahuitak",
    image:
      "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?w=1200&q=80",
    category: "Platform",
    featured: false,
  },
  {
    id: 11,
    number: "11",
    title: "Twister Restaurant",
    description:
      "Appetizing restaurant website with an interactive menu, food gallery, and a smooth modern layout. Optimized for all devices with clean responsive design.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    liveUrl: "https://twister-resturane.vercel.app/",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/Twister-resturane-",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
    category: "Food & Beverage",
    featured: false,
  },
  {
    id: 12,
    number: "12",
    title: "Portfolio Template",
    description:
      "High-performance developer portfolio with GSAP animations, smooth Lenis scroll, magnetic buttons, and a custom cursor — built entirely with Next.js 14.",
    tags: ["Next.js 14", "TypeScript", "Tailwind CSS", "GSAP", "Lenis"],
    liveUrl: "https://portfolio-templet-1o47.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/portfolio-templet",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&q=80",
    category: "Portfolio",
    featured: false,
  },
  {
    id: 13,
    number: "13",
    title: "Feature React Architecture",
    description:
      "Showcase of feature-based React architecture patterns — scalable folder structures, co-located logic, and best practices for building large-scale applications.",
    tags: ["React", "TypeScript", "Feature Architecture", "Redux Toolkit"],
    liveUrl: "#",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/feature-react-architectures-showcase",
    image:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=1200&q=80",
    category: "Dev Tools",
    featured: false,
  },
  {
    id: 14,
    number: "14",
    title: "Stepper Form Package",
    description:
      "Open-source NPM package providing a customizable multi-step form stepper built with React Hook Form & Mantine UI. Reusable, validated, and developer-friendly.",
    tags: ["React", "React Hook Form", "Mantine UI", "TypeScript", "NPM"],
    liveUrl: "https://www.npmjs.com/package/react-multi-form-step",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/stepper-form-package",
    image:
      "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?w=1200&q=80",
    category: "Open Source",
    featured: false,
  },
  {
    id: 15,
    number: "15",
    title: "Body Signature",
    description:
      "Wellness and fitness brand website presenting membership plans, coaching services, and programs with a modern, bilingual (Arabic/English) design.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://body-signature-website.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/body-signature-website",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200&q=80",
    category: "Health & Fitness",
    featured: false,
  },
  {
    id: 16,
    number: "16",
    title: "Body Signature Dashboard",
    description:
      "Staff administration dashboard for Body Signature — manages members, coaching schedules, and day-to-day gym operations.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://body-signature-dashboard.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/body-signature-dashboard",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    category: "Admin Dashboard",
    featured: false,
  },
  {
    id: 17,
    number: "17",
    title: "Al-Manara",
    description:
      "Arabic Islamic platform (المنارة) with a page-by-page mushaf with tafsir and tajweed colours, hundreds of reciters and live radio, prayer times, hadith, khatma and memorization plans, and a gamified Quran garden for children.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Supabase", "Tailwind CSS", "GSAP"],
    liveUrl: "https://eslami-platform.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/eslami-platform",
    image:
      "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1200&q=80",
    category: "Islamic Platform",
    featured: false,
  },
  {
    id: 18,
    number: "18",
    title: "Craftier Perfume",
    description:
      "Elegant e-commerce storefront for a perfume brand, showcasing fragrance collections with a luxurious, Arabic-first shopping experience.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://bran-perfume.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/perfume-bran",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 19,
    number: "19",
    title: "Captain Tours",
    description:
      "Client-facing site for Captain Tours (كابتن تورز), a Hajj, Umrah, and travel agency — trip packages, tour organization, and flight ticket booking.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "i18n"],
    liveUrl: "https://kabtin-tourz-client.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/kabtin-tourz-client",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1200&q=80",
    category: "Travel & Tourism",
    featured: false,
  },
  {
    id: 20,
    number: "20",
    title: "Captain Tours Dashboard",
    description:
      "Internal admin dashboard for Captain Tours, used to manage trip bookings, packages, and customer requests.",
    tags: ["React", "Vite", "TypeScript", "Mapbox", "React Hook Form", "Zod"],
    liveUrl: "https://kabtin-tourz-dashboard.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/kabtin-tourz-dashboard",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&q=80",
    category: "Admin Dashboard",
    featured: false,
  },
  {
    id: 21,
    number: "21",
    title: "SmartFlow ERP",
    description:
      "Enterprise Resource Planning system prototype covering core business modules for streamlined operations management.",
    tags: ["Vite", "TypeScript", "React"],
    liveUrl: "https://enterprise-erp-hidrolic.vercel.app",
    image:
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80",
    category: "Enterprise Software",
    featured: false,
  },
  {
    id: 22,
    number: "22",
    title: "Airbnb Clone",
    description:
      "Airbnb-inspired property rental clone with listing browsing, search, and detail pages, built with Next.js and TypeScript.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://airbnb-clone-nine-phi-54.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/airbnb-clone",
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
    category: "Real Estate / Clone",
    featured: false,
  },
  {
    id: 23,
    number: "23",
    title: "Kanban Todo App",
    description:
      "Drag-and-drop Kanban-style task board for organizing todos across customizable workflow columns.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://kanban-app-three-gules.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/kanban-app",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
    category: "Productivity",
    featured: false,
  },
  {
    id: 24,
    number: "24",
    title: "Amazon Clone (Svelte)",
    description:
      "Amazon-inspired e-commerce clone built with Svelte and Vite to explore product listing, cart, and checkout flows outside the React ecosystem.",
    tags: ["Svelte", "Vite", "TypeScript"],
    liveUrl: "https://amazone-by-svelte.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/amazone-by-svelte",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 25,
    number: "25",
    title: "Coffee World",
    description:
      "Coffee brand web app (عالم القهوة) with an animated homepage, a filterable coffee menu, product detail pages, real-time search, and a shopping cart.",
    tags: ["React", "Tailwind CSS", "Framer Motion", "JSON Server"],
    liveUrl: "https://coffie-shop-tau.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/coffie--shop",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
    category: "Food & Beverage",
    featured: false,
  },
  {
    id: 26,
    number: "26",
    title: "B Chief",
    description:
      "Leadership and personal-development website teaching visitors how to become an effective chief/leader.",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://b-chief-sigma.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/b-chief",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&q=80",
    category: "Business",
    featured: false,
  },
  {
    id: 27,
    number: "27",
    title: "Task Manager",
    description:
      "Task management dashboard for creating, assigning, and tracking tasks across projects.",
    tags: ["React", "JavaScript"],
    liveUrl: "https://task-manger-psi.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/task-manger",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&q=80",
    category: "Productivity",
    featured: false,
  },
  {
    id: 28,
    number: "28",
    title: "E-Commerce (Angular)",
    description:
      "E-commerce storefront built with Angular to practice component architecture, routing, and state management outside the React ecosystem.",
    tags: ["Angular", "TypeScript"],
    liveUrl: "https://e-commerce-using-angular-mauve.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/e-commerce-using-angular",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 29,
    number: "29",
    title: "Meridian",
    description:
      "Outdoor furniture e-commerce storefront with seasonal promotions, a product catalog, and a dedicated retailer/dealer program flow.",
    tags: ["Next.js", "Tailwind CSS", "JavaScript"],
    liveUrl: "https://meridian-gilt.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/meridian",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 30,
    number: "30",
    title: "Plants App",
    description:
      "Next.js storefront concept for a plants and greenery shop, showcasing product listings with a clean, minimal UI.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://plants-app-opal.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/plants-app",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 31,
    number: "31",
    title: "Loaves System",
    description:
      "React and TypeScript prototype for a bakery-style management system covering inventory and order tracking.",
    tags: ["React", "Vite", "TypeScript"],
    liveUrl: "https://loaves-system.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/loaves-system",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 32,
    number: "32",
    title: "My Portfolio Links",
    description:
      "Personal link-in-bio landing page consolidating portfolio, social, and contact links in one place.",
    tags: ["React", "Vite", "JavaScript"],
    liveUrl: "https://my-portofolio-links.vercel.app",
    githubUrl:
      "https://github.com/Mohamed-Mubarak-142000/my-portofolio-links",
    image:
      "https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&q=80",
    category: "Personal",
    featured: false,
  },
  {
    id: 33,
    number: "33",
    title: "Bling Wedding",
    description:
      "Wedding planning and invitation showcase site built with TypeScript. Currently not deployed live.",
    tags: ["TypeScript"],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/bling-wendding",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1200&q=80",
    category: "Wedding & Events",
    featured: false,
  },
  {
    id: 34,
    number: "34",
    title: "Al-Manara Mobile App",
    description:
      "iOS and Android companion to Al-Manara: the mushaf with tafsir, adhan and prayer notifications, qibla, offline audio downloads, home-screen widgets, khatma and memorization plans, and a children's section, sharing one Supabase backend with the website.",
    tags: [
      "Expo",
      "React Native",
      "TypeScript",
      "Supabase",
      "Reanimated",
      "Sentry",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/al-manara-mobile",
    image:
      "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1200&q=80",
    category: "Mobile App",
    featured: false,
  },
  {
    id: 35,
    number: "35",
    title: "Fatrina Marketplace App",
    description:
      "Arabic multi-store marketplace app (فاترينة) for customers and store owners: browsing, a separate cart per store, cash on delivery, order tracking and reviews, plus a full seller desk for products, orders, customers and analytics.",
    tags: [
      "Expo",
      "React Native",
      "NestJS",
      "MongoDB",
      "TanStack Query",
      "Zustand",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-app",
    backendUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-backend",
    image:
      "https://images.unsplash.com/photo-1556742111-a301076d9d18?w=1200&q=80",
    category: "Mobile App",
    featured: false,
  },
  {
    id: 36,
    number: "36",
    title: "Fatrina Website",
    description:
      "Public, SEO-focused website for the Fatrina marketplace, where visitors browse every store and product, then continue to the app through deep links to order. Server-rendered and built for Cloudflare Workers.",
    tags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "Cloudflare Workers",
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-website",
    backendUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-backend",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    category: "E-Commerce",
    featured: false,
  },
  {
    id: 37,
    number: "37",
    title: "Fatrina Admin Dashboard",
    description:
      "Operations desk for the Fatrina marketplace: payment-receipt review, store approvals, orders, returns, support tickets and buyer protection, ads, and commissions. Arabic-first, with tokens kept in httpOnly cookies behind a server proxy.",
    tags: [
      "Next.js 16",
      "TypeScript",
      "TanStack Table",
      "Radix UI",
      "React Hook Form",
      "Zod",
    ],
    liveUrl: "https://brandak-dashboard.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-dashboard",
    backendUrl: "https://github.com/Mohamed-Mubarak-142000/brandak-backend",
    image:
      "https://images.unsplash.com/photo-1543286386-713bdd548da4?w=1200&q=80",
    category: "Admin Dashboard",
    featured: false,
  },
  {
    id: 38,
    number: "38",
    title: "ArkanCo Operations Portal",
    description:
      "Employee and customer portal for a Saudi retail company covering orders, deliveries with live driver tracking, warranties and claims, purchasing, returns, approvals, KPIs and real-time chat, integrated with Salla, Daftra and SMSA. Private client project.",
    tags: [
      "React 19",
      "TypeScript",
      "NestJS",
      "MySQL",
      "Prisma",
      "Socket.IO",
      "MapLibre",
    ],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
    category: "Enterprise Software",
    featured: false,
  },
  {
    id: 39,
    number: "39",
    title: "ArkanCo Store App",
    description:
      "Arabic shopping app for ArkanCo on Android and iOS, with catalog and search, checkout, wallet, order tracking, warranties, returns, support tickets and live chat. Private client project.",
    tags: [
      "Expo",
      "React Native",
      "TypeScript",
      "TanStack Query",
      "Zustand",
      "Socket.IO",
    ],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1200&q=80",
    category: "Mobile App",
    featured: false,
  },
  {
    id: 40,
    number: "40",
    title: "Zefaaf Support Dashboard",
    description:
      "Support and member dashboard for Zefaaf's VIP matchmaking service — client profiles, nominations, introductions and edit requests — built from a Figma design system with an Arabic RTL interface.",
    tags: [
      "React 19",
      "Vite",
      "TypeScript",
      "TanStack Query",
      "Radix UI",
      "Tailwind CSS 4",
    ],
    liveUrl: "https://zefaaf-dashboard-vip.vercel.app",
    githubUrl: "https://github.com/Mohamed-Mubarak-142000/zefaaf-dashboard-vip",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80",
    category: "Admin Dashboard",
    featured: false,
  },
  {
    id: 41,
    number: "41",
    title: "Captain Tours Mobile App",
    description:
      "Customer app for the Captain Tours travel agency: browse Hajj, Umrah and leisure trips, book, and upload payment receipts, with offline-ready cached data and the same API as the website and dashboard.",
    tags: [
      "Expo",
      "React Native",
      "TypeScript",
      "TanStack Query",
      "React Hook Form",
      "Zod",
    ],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&q=80",
    category: "Mobile App",
    featured: false,
  },
  {
    id: 42,
    number: "42",
    title: "Nexora — AI Virtual Office",
    description:
      "A virtual software company staffed by AI agents: requests are planned, built, tested and reviewed by specialised agents in isolated git worktrees, with human approvals, a Telegram bot, and a live 3D office showing who is working on what.",
    tags: [
      "Claude Agent SDK",
      "TypeScript",
      "Fastify",
      "WebSocket",
      "React Three Fiber",
      "SQLite",
    ],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    category: "AI & Automation",
    featured: false,
  },
  {
    id: 43,
    number: "43",
    title: "Smart Async Validator",
    description:
      "Headless, typed async validation library with debounce, cancellation, stale-response protection, retries, timeouts and caching, plus React hooks, adapters, accessible UI and 17 locales. In development, not yet published.",
    tags: ["TypeScript", "React", "Monorepo", "Vitest", "Playwright", "i18n"],
    liveUrl: "#",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80",
    category: "Dev Tools",
    featured: false,
  },
];

export function getProject(id: number): Project | undefined {
  return projects.find((p) => p.id === id);
}
