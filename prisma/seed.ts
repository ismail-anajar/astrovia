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
    image: "/assets/img/service/service.webp",
    description:
      "Creating a unique brand identity that stands out and connects with your audience.",
    sortOrder: 1,
  },
  {
    slug: "infodesign",
    title: "Infodesign",
    image: "/assets/img/service/service-2.webp",
    description:
      "Designing clear and engaging visual information for easy understanding and impact.",
    sortOrder: 2,
  },
  {
    slug: "digital",
    title: "Digital",
    image: "/assets/img/service/service-3.webp",
    description:
      "Delivering innovative digital solutions to grow your online presence effectively.",
    sortOrder: 3,
  },
  {
    slug: "editorial",
    title: "Editorial",
    image: "/assets/img/service/service-4.webp",
    description:
      "Crafting compelling editorial layouts that communicate your story visually.",
    sortOrder: 4,
  },
  {
    slug: "raum",
    title: "Raum",
    image: "/assets/img/service/service-4.webp",
    description:
      "Designing immersive spatial experiences that blend aesthetics and functionality.",
    sortOrder: 5,
  },
  {
    slug: "champagne",
    title: "Champagne",
    image: "/assets/img/service/service-4.webp",
    description:
      "Providing premium, elegant designs that reflect sophistication and style.",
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
    slug: "mirela-vienna-home",
    title: "Mirela Vienna",
    subtitle: "Branding 2019",
    image: "/assets/img/portfolio/portfolio.webp",
    tags: [],
    filterCategory: [],
    homeOrder: 1,
    gridOrder: null,
  },
  {
    slug: "dorma-tokyo-home",
    title: "Dorma Tokyo",
    subtitle: "Branding 2019",
    image: "/assets/img/portfolio/portfolio-2.webp",
    tags: [],
    filterCategory: [],
    homeOrder: 2,
    gridOrder: null,
  },
  {
    slug: "dorma-tokyo-home-2",
    title: "Dorma Tokyo",
    subtitle: "Branding 2019",
    image: "/assets/img/portfolio/portfolio-3.webp",
    tags: [],
    filterCategory: [],
    homeOrder: 3,
    gridOrder: null,
  },
  {
    slug: "luneth-prague-home",
    title: "Luneth Prague",
    subtitle: "Branding 2019",
    image: "/assets/img/portfolio/portfolio-4.webp",
    tags: [],
    filterCategory: [],
    homeOrder: 4,
    gridOrder: null,
  },
  {
    slug: "times-one-hundred",
    title: "Times One Hundred",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["design", "web"],
    homeOrder: null,
    gridOrder: 1,
  },
  {
    slug: "built-for-success",
    title: "Built For Success",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio-2.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["motion", "ai"],
    homeOrder: null,
    gridOrder: 2,
  },
  {
    slug: "trust-in-time",
    title: "Trust In Time",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio-3.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["design", "ai"],
    homeOrder: null,
    gridOrder: 3,
  },
  {
    slug: "future-in-focus",
    title: "Future In Focus",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio-4.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["motion", "web"],
    homeOrder: null,
    gridOrder: 4,
  },
  {
    slug: "light-the-way",
    title: "Light The Way",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio-5.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["ai", "web"],
    homeOrder: null,
    gridOrder: 5,
  },
  {
    slug: "path-to-victory",
    title: "Path To Victory",
    image: "/assets/img/portfolio/portfolio-col-2/portfolio-6.webp",
    tags: ["Branding", "Web Design", "Web development"],
    filterCategory: ["design", "motion"],
    homeOrder: null,
    gridOrder: 6,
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
}

async function seedTeam() {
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
    "Seed complete: 1 admin, 6 services, 8 team members, 10 projects, 5 FAQs.",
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
