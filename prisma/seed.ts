import { existsSync } from "node:fs";

import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import ws from "ws";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";

if (existsSync(".env.local")) {
  config({ path: ".env.local", override: false, quiet: true });
}
if (existsSync(".env")) {
  config({ path: ".env", override: false, quiet: true });
}

const connectionString = process.env.DATABASE_URL;
const seedEmail = process.env.SEED_ADMIN_EMAIL;
const seedPassword = process.env.SEED_ADMIN_PASSWORD;

if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}
if (!seedEmail || !seedPassword) {
  throw new Error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set.");
}
if (seedPassword.length < 12) {
  throw new Error("SEED_ADMIN_PASSWORD must be at least 12 characters.");
}

if (typeof WebSocket === "undefined") {
  neonConfig.webSocketConstructor = ws;
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString }),
});

type DetailItem = { label: string; value: string };
type SkillItem = { title: string; value: number };

const services = [
  {
    slug: "branding",
    title: "Branding",
    image: "/assets/img/service/branding.jpg",
    description:
      "We build distinctive brand identities that communicate your vision, reflect your values, and make your business stand out.",
    sortOrder: 1,
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    image: "/assets/img/service/ux-ui-design.jpg",
    description:
      "We create intuitive and engaging digital experiences that combine beautiful interfaces with seamless functionality.",
    sortOrder: 2,
  },
  {
    slug: "development",
    title: "Development",
    image: "/assets/img/service/digital-solutions.jpg",
    description:
      "We transform ideas into powerful, scalable digital solutions built for performance, reliability, and growth.",
    sortOrder: 3,
  },
  {
    slug: "social-media",
    title: "Social Media",
    image: "/assets/img/service/social-media.jpg",
    description:
      "We craft compelling social media content and strategies that strengthen your brand presence and connect with your audience.",
    sortOrder: 4,
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    image: "/assets/img/service/ai-solutions.jpg",
    description:
      "We leverage artificial intelligence to build smarter solutions, automate workflows, and unlock new possibilities for your business.",
    sortOrder: 5,
  },
  {
    slug: "video-editing",
    title: "Video Editing",
    image: "/assets/img/service/video-editing.jpeg",
    description:
      "We transform raw footage into compelling visual stories through professional editing, seamless transitions, dynamic motion graphics, and engaging effects that capture attention and bring your brand's message to life.",
    sortOrder: 6,
  },
];

const team: Array<{
  slug: string;
  name: string;
  role: string;
  image: string;
  phone: string;
  email: string;
  description: string;
  details: DetailItem[];
  experience: string[];
  skills: SkillItem[];
  sortOrder: number;
}> = [
  {
    slug: "halvam-alvida",
    name: "Halvam Alvida",
    role: "Co-Ordinator",
    image: "/assets/img/team/membar.webp",
    phone: "+(302) 555-0107",
    email: "hello@astrovia.agency",
    description:
      "As a creative coordinator, Halvam focuses on managing cross-functional teams and delivering high-quality outcomes for global clients.",
    details: [
      { label: "Location", value: "Germany" },
      { label: "Position", value: "Founder & CEO" },
      { label: "Email", value: "info@example.com" },
      { label: "Age", value: "34" },
      { label: "Qualification", value: "Master Degree" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "Creative Director at Artify Studio (2020-2024)",
      "Senior Designer at Pixel Lab (2017-2020)",
      "Visual Arts & Design (2013-2017)",
    ],
    skills: [
      { title: "UX Design", value: 75 },
      { title: "API Development", value: 82 },
    ],
    sortOrder: 1,
  },
  {
    slug: "rosalina-willaim",
    name: "Rosalina Willaim",
    role: "Economy Manager",
    image: "/assets/img/team/membar-2.webp",
    phone: "+(415) 555-0142",
    email: "rosalina@studio.com",
    description:
      "Rosalina oversees financial planning, budgeting, and long-term economic strategies for sustainable growth.",
    details: [
      { label: "Location", value: "United States" },
      { label: "Position", value: "Economy Manager" },
      { label: "Email", value: "rosalina@studio.com" },
      { label: "Age", value: "36" },
      { label: "Qualification", value: "MBA in Finance" },
      { label: "Gender", value: "Female" },
    ],
    experience: [
      "Finance Manager at CoreFinance (2019-2024)",
      "Senior Accountant at FinEdge (2016-2019)",
      "Economics & Finance (2012-2016)",
    ],
    skills: [
      { title: "Financial Analysis", value: 88 },
      { title: "Budget Planning", value: 80 },
    ],
    sortOrder: 2,
  },
  {
    slug: "jerome-bell",
    name: "Jerome Bell",
    role: "Legal Officer",
    image: "/assets/img/team/membar-3.webp",
    phone: "+(212) 555-0189",
    email: "jerome@studio.com",
    description:
      "Jerome handles corporate legal matters, compliance, and risk management across all projects.",
    details: [
      { label: "Location", value: "Canada" },
      { label: "Position", value: "Legal Officer" },
      { label: "Email", value: "jerome@studio.com" },
      { label: "Age", value: "39" },
      { label: "Qualification", value: "LL.M" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "Corporate Lawyer at LawBridge (2018-2024)",
      "Legal Advisor at North Firm (2015-2018)",
      "Law & Legal Studies (2010-2014)",
    ],
    skills: [
      { title: "Corporate Law", value: 90 },
      { title: "Compliance", value: 85 },
    ],
    sortOrder: 3,
  },
  {
    slug: "guy-hawkins",
    name: "Guy Hawkins",
    role: "CEO Astrovia Agency",
    image: "/assets/img/team/membar-4.webp",
    phone: "+(646) 555-0111",
    email: "guy@astrovia.agency",
    description:
      "Guy leads the company vision, strategy, and global partnerships with a focus on innovation.",
    details: [
      { label: "Location", value: "United Kingdom" },
      { label: "Position", value: "Chief Executive Officer" },
      { label: "Email", value: "guy@astrovia.agency" },
      { label: "Age", value: "42" },
      { label: "Qualification", value: "MBA" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "CEO at Astrovia Agency (2019-Present)",
      "Product Director at UIHub (2014-2019)",
      "Business Administration (2009-2013)",
    ],
    skills: [
      { title: "Leadership", value: 92 },
      { title: "Business Strategy", value: 88 },
    ],
    sortOrder: 4,
  },
  {
    slug: "halvam-alvida-2",
    name: "Halvam Alvida",
    role: "Co-Ordinator",
    image: "/assets/img/team/membar-5.webp",
    phone: "+(302) 555-0199",
    email: "halvam2@studio.com",
    description:
      "Halvam coordinates internal teams and ensures smooth execution of creative workflows.",
    details: [
      { label: "Location", value: "France" },
      { label: "Position", value: "Project Co-Ordinator" },
      { label: "Email", value: "halvam2@studio.com" },
      { label: "Age", value: "32" },
      { label: "Qualification", value: "Bachelor Degree" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "Project Coordinator at Creatix (2020-2024)",
      "Assistant Manager at DesignPro (2017-2020)",
    ],
    skills: [
      { title: "Team Coordination", value: 78 },
      { title: "Project Planning", value: 72 },
    ],
    sortOrder: 5,
  },
  {
    slug: "rosalina-willaim-2",
    name: "Rosalina Willaim",
    role: "Economy Manager",
    image: "/assets/img/team/membar-6.webp",
    phone: "+(415) 555-0177",
    email: "rosalina2@studio.com",
    description:
      "Focused on cost optimization and financial forecasting for long-term projects.",
    details: [
      { label: "Location", value: "Australia" },
      { label: "Position", value: "Senior Economy Manager" },
      { label: "Email", value: "rosalina2@studio.com" },
      { label: "Age", value: "38" },
      { label: "Qualification", value: "MBA in Economics" },
      { label: "Gender", value: "Female" },
    ],
    experience: [
      "Senior Finance Manager (2020-2024)",
      "Economics Consultant (2016-2020)",
    ],
    skills: [
      { title: "Forecasting", value: 85 },
      { title: "Risk Analysis", value: 79 },
    ],
    sortOrder: 6,
  },
  {
    slug: "jerome-bell-2",
    name: "Jerome Bell",
    role: "Legal Officer",
    image: "/assets/img/team/membar-7.webp",
    phone: "+(212) 555-0166",
    email: "jerome2@studio.com",
    description:
      "Specialized in international law and corporate compliance management.",
    details: [
      { label: "Location", value: "Netherlands" },
      { label: "Position", value: "Senior Legal Officer" },
      { label: "Email", value: "jerome2@studio.com" },
      { label: "Age", value: "41" },
      { label: "Qualification", value: "LL.B" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "Senior Legal Advisor (2019-2024)",
      "Legal Consultant (2014-2019)",
    ],
    skills: [
      { title: "International Law", value: 87 },
      { title: "Contract Review", value: 83 },
    ],
    sortOrder: 7,
  },
  {
    slug: "guy-hawkins-2",
    name: "Guy Hawkins",
    role: "CEO Astrovia Agency",
    image: "/assets/img/team/membar-8.webp",
    phone: "+(646) 555-0133",
    email: "guy2@astrovia.agency",
    description:
      "Drives innovation, partnerships, and long-term business expansion strategies.",
    details: [
      { label: "Location", value: "Singapore" },
      { label: "Position", value: "CEO & Founder" },
      { label: "Email", value: "guy2@astrovia.agency" },
      { label: "Age", value: "45" },
      { label: "Qualification", value: "Executive MBA" },
      { label: "Gender", value: "Male" },
    ],
    experience: [
      "Founder & CEO at Astrovia Agency (2018-Present)",
      "Business Consultant (2012-2018)",
    ],
    skills: [
      { title: "Company Growth", value: 91 },
      { title: "Strategic Planning", value: 89 },
    ],
    sortOrder: 8,
  },
];

const portfolio = [
  {
    slug: "bmd",
    title: "BMD",
    subtitle: "Brand Identity + Naming 2024",
    year: "2024",
    image: "/assets/img/portfolio/BMD/Cover/BMD Cover-01.jpg",
    tags: [
      "Brand Strategy",
      "Naming",
      "Visual Identity",
      "Art Direction",
      "Brand Guidelines",
    ],
    filterCategory: ["design"],
    category: "Brand Identity + Naming",
    homeOrder: 1,
    gridOrder: 1,
  },
  {
    slug: "grandezza",
    title: "Grandezza",
    subtitle: "Brand Identity 2025",
    year: "2025",
    image: "/assets/img/portfolio/Grandezza/Cover/Brandezza-Cover 1.jpg",
    tags: [
      "Brand Identity",
      "Art Direction",
      "Packaging",
      "Retail Design",
      "Social Media Design",
    ],
    filterCategory: ["design"],
    category: "Brand Identity",
    homeOrder: 2,
    gridOrder: 2,
  },
  {
    slug: "la-blanche-traiteur",
    title: "La Blanche",
    subtitle: "Brand Identity / Packaging 2025",
    year: "2025",
    image: "/assets/img/portfolio/La balnche Traiteur/Cover/La Blanche Cover.jpg",
    tags: [
      "Brand Identity",
      "Packaging Design",
      "Print & Editorial",
      "Event Collateral",
      "Art Direction",
    ],
    filterCategory: ["design"],
    category: "Brand Identity / Packaging",
    homeOrder: 3,
    gridOrder: 3,
  },
  {
    slug: "tedx-uic-2024",
    title: "TEDx UIC",
    subtitle: "Event Identity 2024",
    year: "2024",
    image: "/assets/img/portfolio/Ted X UIC/Cover/Ted X UIC Cover.jpg",
    tags: [
      "Event Identity",
      "Art Direction",
      "Campaign Design",
      "Environmental Design",
      "Print & Merchandise",
    ],
    filterCategory: ["motion"],
    category: "Event Identity",
    homeOrder: 4,
    gridOrder: 4,
  },
  {
    slug: "xcopy",
    title: "Xcopy",
    subtitle: "Web Design & E-commerce 2022",
    year: "2022",
    image: "/assets/img/portfolio/Xcopy/Cover/Xcopy Cover.jpg",
    tags: [
      "UX Design",
      "UI Design",
      "Web Design",
      "E-commerce",
      "Front-end Development",
    ],
    filterCategory: ["design", "web"],
    category: "Web Design & E-commerce",
    homeOrder: null,
    gridOrder: 5,
  },
];

const faqs = [
  {
    slug: "what-industries-do-you-serve",
    question: "What industries do you serve?",
    answer:
      "Track Your Income and Expenses: With our app, you can easily track your income and expenses, so you always know where your money is going.",
    sortOrder: 1,
  },
  {
    slug: "how-do-you-protect-client-data-and-privacy",
    question: "How do you protect client data and privacy?",
    answer:
      "Track Your Income and Expenses: With our app, you can easily track your income and expenses, so you always know where your money is going.",
    sortOrder: 2,
  },
  {
    slug: "support-after-the-project",
    question: "Do you provide support after the project is done?",
    answer:
      "Track Your Income and Expenses: With our app, you can easily track your income and expenses, so you always know where your money is going.",
    sortOrder: 3,
  },
  {
    slug: "average-ai-project-timeline",
    question: "How long does an average AI project take?",
    answer:
      "Track Your Income and Expenses: With our app, you can easily track your income and expenses, so you always know where your money is going.",
    sortOrder: 4,
  },
  {
    slug: "is-my-data-safe-and-secure",
    question: "Is my data safe and secure?",
    answer:
      "Track Your Income and Expenses: With our app, you can easily track your income and expenses, so you always know where your money is going.",
    sortOrder: 5,
  },
];

async function seedAdmin() {
  const passwordHash = await bcrypt.hash(seedPassword!, 12);

  await prisma.adminUser.upsert({
    where: { email: seedEmail! },
    create: {
      email: seedEmail!,
      name: "Astrovia Admin",
      passwordHash,
    },
    update: {
      name: "Astrovia Admin",
    },
  });
}

async function seedServices() {
  for (const service of services) {
    await prisma.service.upsert({
      where: { slug: service.slug },
      create: { ...service, published: true },
      update: { ...service, published: true },
    });
  }

  await prisma.servicesPageContent.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      introTitle:
        "We bring ideas to life through design, technology, and content",
      scrollLabel: "scroll to explore",
      bannerImage: "/assets/img/banner/services-banner.png",
      bannerAlt: "BMD branded delivery van wrapped in the new identity",
      sectionTitle:
        "Not just websites. Not just campaigns.\nAt Astrovia, we craft digital journeys\nwith purpose in every pixel.",
      galleryTitle: "Explore\nThe Portfolio",
      galleryLink: "/portfolio",
      galleryLinkLabel: "Discover Now",
      galleryImages: [],
    },
    update: {},
  });
}

async function seedTeam() {
  await prisma.teamMember.deleteMany();
  await prisma.teamMember.upsert({
    where: { slug: "ismail-anajar" },
    create: {
      slug: "ismail-anajar",
      name: "Ismail Anajar",
      role: "Full-Stack Developer",
      image: "/assets/img/team/ismail-anajar.jpg",
      phone: "+212 601107231",
      email: "ismailanajar52@gmail.com",
      description:
        "Full-Stack Developer building high-performance, responsive, and maintainable web applications. Specializes in frontend development with React and Next.js, with backend experience in Node.js and NestJS across the full product lifecycle.",
      details: [
        { label: "Location", value: "Casablanca, Morocco" },
        { label: "Position", value: "Full-Stack Developer" },
        { label: "Email", value: "ismailanajar52@gmail.com" },
        { label: "Experience", value: "9+ years" },
        {
          label: "Qualification",
          value: "Bachelor of Physics Science, Ibn Zohr University",
        },
        {
          label: "Languages",
          value: "Arabic (Native), English (Conversational)",
        },
      ],
      experience: [
        "Full-Stack Developer at Awnup — built and owned a service marketplace and administration dashboard end to end.",
        "Frontend Developer at Astrovia — developed web applications for e-commerce, loyalty, marketing, and internal business tools.",
        "Freelance Full-Stack / Frontend Developer — delivered web projects across multiple industries.",
      ],
      skills: [
        { title: "Frontend Development", value: 92 },
        { title: "Full-Stack Applications", value: 88 },
        { title: "Backend & API Integration", value: 84 },
      ],
      sortOrder: 1,
      published: true,
    },
    update: {
      name: "Ismail Anajar",
      role: "Full-Stack Developer",
      image: "/assets/img/team/ismail-anajar.jpg",
      phone: "+212 601107231",
      email: "ismailanajar52@gmail.com",
      description:
        "Full-Stack Developer building high-performance, responsive, and maintainable web applications. Specializes in frontend development with React and Next.js, with backend experience in Node.js and NestJS across the full product lifecycle.",
      details: [
        { label: "Location", value: "Casablanca, Morocco" },
        { label: "Position", value: "Full-Stack Developer" },
        { label: "Email", value: "ismailanajar52@gmail.com" },
        { label: "Experience", value: "9+ years" },
        {
          label: "Qualification",
          value: "Bachelor of Physics Science, Ibn Zohr University",
        },
        {
          label: "Languages",
          value: "Arabic (Native), English (Conversational)",
        },
      ],
      experience: [
        "Full-Stack Developer at Awnup — built and owned a service marketplace and administration dashboard end to end.",
        "Frontend Developer at Astrovia — developed web applications for e-commerce, loyalty, marketing, and internal business tools.",
        "Freelance Full-Stack / Frontend Developer — delivered web projects across multiple industries.",
      ],
      skills: [
        { title: "Frontend Development", value: 92 },
        { title: "Full-Stack Applications", value: 88 },
        { title: "Backend & API Integration", value: 84 },
      ],
      sortOrder: 1,
      published: true,
    },
  });
  return;

  for (const member of team) {
    const details = member.details as unknown as Prisma.InputJsonValue;
    const experience = member.experience as unknown as Prisma.InputJsonValue;
    const skills = member.skills as unknown as Prisma.InputJsonValue;

    await prisma.teamMember.upsert({
      where: { slug: member.slug },
      create: {
        ...member,
        details,
        experience,
        skills,
        published: true,
      },
      update: {
        ...member,
        details,
        experience,
        skills,
        published: true,
      },
    });
  }
}

async function seedPortfolio() {
  for (const project of portfolio) {
    await prisma.portfolioProject.upsert({
      where: { slug: project.slug },
      create: { ...project, published: true },
      update: { ...project, published: true },
    });
  }
}

async function seedFaqs() {
  for (const faq of faqs) {
    await prisma.faq.upsert({
      where: { slug: faq.slug },
      create: { ...faq, published: true },
      update: { ...faq, published: true },
    });
  }
}

async function main() {
  await seedAdmin();
  await seedServices();
  await seedTeam();
  await seedPortfolio();
  await seedFaqs();

  console.log(
    "Seed complete: 1 admin, 6 services, 1 team member (Ismail Anajar), 5 projects, 5 FAQs.",
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
