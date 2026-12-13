import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { isAbsolute, relative, resolve } from "node:path";

import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import sharp from "sharp";
import { UTApi, UTFile } from "uploadthing/server";
import ws from "ws";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";
import portfolioDetails from "../src/data/portfolio-projects";
import { serviceDetailsData } from "../src/data/service-details-data";
import { parseServiceDetailContent } from "../src/lib/service-detail-content";

if (existsSync(".env.local")) {
  config({ path: ".env.local", override: false, quiet: true });
}
if (existsSync(".env")) {
  config({ path: ".env", override: false, quiet: true });
}

const connectionString = process.env.DATABASE_URL;
const seedEmail = process.env.SEED_ADMIN_EMAIL;
const seedPassword = process.env.SEED_ADMIN_PASSWORD;
const portfolioOnly = process.argv.includes("--portfolio-only");
const servicesOnly = process.argv.includes("--services-only");

if (!connectionString) {
  throw new Error("DATABASE_URL is not set.");
}
if (portfolioOnly && servicesOnly) {
  throw new Error("Choose either --portfolio-only or --services-only.");
}
if (!portfolioOnly && !servicesOnly && (!seedEmail || !seedPassword)) {
  throw new Error("SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set.");
}
if (!portfolioOnly && !servicesOnly && seedPassword && seedPassword.length < 12) {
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

const PORTFOLIO_UPLOAD_PREFIX = "astrovia-portfolio-";
const SERVICE_UPLOAD_PREFIX = "astrovia-service-";
const SEED_IMAGE_MAX_BYTES = 4 * 1024 * 1024;
const SEED_IMAGE_QUALITIES = [82, 75, 65, 55];

type UploadedSeedImage = {
  key: string;
  url: string;
};

type SeedImageInput = {
  role: string;
  src: string;
  customIdPrefix: string;
  fileName: string;
  key?: string | null;
};

type SeedImageResult = {
  key: string | null;
  url: string;
};

async function getExistingUploads(
  utapi: UTApi,
  prefix: string,
): Promise<Map<string, UploadedSeedImage>> {
  const files: Array<{ customId: string; key: string }> = [];
  let offset = 0;

  while (true) {
    const page = await utapi.listFiles({ limit: 100, offset });
    files.push(
      ...page.files.flatMap((file) =>
        file.customId?.startsWith(prefix)
          ? [{ customId: file.customId, key: file.key }]
          : [],
      ),
    );

    if (!page.hasMore) break;
    if (page.files.length === 0) {
      throw new Error("UploadThing returned an incomplete file listing.");
    }
    offset += page.files.length;
  }

  const uploaded = new Map<string, UploadedSeedImage>();
  const urls = files.length
    ? await utapi.getFileUrls(files.map((file) => file.key))
    : { data: [] };
  const urlsByKey = new Map(urls.data.map((file) => [file.key, file.url]));

  for (const file of files) {
    const url = urlsByKey.get(file.key);
    if (!url) {
      throw new Error(`Could not resolve the uploaded file ${file.key}.`);
    }
    uploaded.set(file.customId, { key: file.key, url });
  }

  return uploaded;
}

async function encodeSeedImage(source: Buffer, label: string) {
  let maxDimension = 12000;

  while (maxDimension >= 1600) {
    for (const quality of SEED_IMAGE_QUALITIES) {
      const buffer = await sharp(source)
        .rotate()
        .resize({
          width: maxDimension,
          height: maxDimension,
          fit: "inside",
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 4 })
        .toBuffer();

      if (buffer.length <= SEED_IMAGE_MAX_BYTES) return buffer;
    }

    maxDimension = Math.floor(maxDimension * 0.8);
  }

  throw new Error(`Could not compress image "${label}" below 4 MB.`);
}

function isUploadThingUrl(src: string): boolean {
  try {
    const url = new URL(src);
    return (
      url.protocol === "https:" &&
      (url.hostname === "ufs.sh" ||
        url.hostname.endsWith(".ufs.sh") ||
        url.hostname === "utfs.io")
    );
  } catch {
    return false;
  }
}

function publicAssetPath(src: string): string {
  if (!src.startsWith("/assets/")) {
    throw new Error(
      `Seed image must be an UploadThing URL or public asset: ${src}`,
    );
  }

  const publicRoot = resolve(process.cwd(), "public");
  const sourcePath = resolve(publicRoot, src.slice(1));
  const pathFromPublic = relative(publicRoot, sourcePath);
  if (pathFromPublic.startsWith("..") || isAbsolute(pathFromPublic)) {
    throw new Error(`Seed image path escapes the public directory: ${src}`);
  }

  return sourcePath;
}

async function uploadSeedImages(
  images: SeedImageInput[],
  utapi: UTApi,
  existingUploads: Map<string, UploadedSeedImage>,
): Promise<SeedImageResult[]> {
  const pending = new Map<
    string,
    { customId: string; roles: string[]; file: UTFile }
  >();
  const resolved = new Map<string, SeedImageResult>();

  for (const image of images) {
    if (!image.src) {
      throw new Error(`Missing source for seed image "${image.role}".`);
    }

    if (isUploadThingUrl(image.src)) {
      resolved.set(image.role, { key: image.key ?? null, url: image.src });
      continue;
    }
    if (/^https?:\/\//i.test(image.src) || image.src.startsWith("//")) {
      throw new Error(
        `Service image must be hosted by UploadThing before seeding: ${image.src}`,
      );
    }

    const sourcePath = publicAssetPath(image.src);
    const source = await readFile(sourcePath);
    const digest = createHash("sha256")
      .update(source)
      .digest("hex")
      .slice(0, 16);
    const customId = `${image.customIdPrefix}${digest}`;
    const existing = existingUploads.get(customId);

    if (existing) {
      resolved.set(image.role, existing);
      continue;
    }

    const queued = pending.get(customId);
    if (queued) {
      queued.roles.push(image.role);
      continue;
    }

    const buffer = await encodeSeedImage(source, image.src);
    pending.set(customId, {
      customId,
      roles: [image.role],
      file: new UTFile(
        [buffer],
        image.fileName,
        { type: "image/webp", customId },
      ),
    });
  }

  const pendingImages = Array.from(pending.values());
  if (pendingImages.length > 0) {
    const results = await utapi.uploadFiles(
      pendingImages.map((item) => item.file),
      { concurrency: 3 },
    );

    for (const [index, result] of results.entries()) {
      if (!result.data) {
        throw new Error(
          `UploadThing could not upload ${pendingImages[index].customId}: ${result.error.message}`,
        );
      }

      const uploaded = {
        key: result.data.key,
        url: result.data.ufsUrl,
      };
      existingUploads.set(pendingImages[index].customId, uploaded);
      for (const role of pendingImages[index].roles) {
        resolved.set(role, uploaded);
      }
    }
  }

  return images.map(({ role }) => {
    const image = resolved.get(role);
    if (!image) {
      throw new Error(`Missing uploaded image for ${role}.`);
    }
    return image;
  });
}

async function uploadPortfolioImages(
  projectSlug: string,
  images: Array<{ role: string; image: (typeof portfolioDetails)[number]["cover"] }>,
  utapi: UTApi,
  existingUploads: Map<string, UploadedSeedImage>,
) {
  return uploadSeedImages(
    images.map(({ role, image }) => ({
      role,
      src: image.src,
      customIdPrefix: `${PORTFOLIO_UPLOAD_PREFIX}${projectSlug}-${role}-`,
      fileName: `${projectSlug}-${role}.webp`,
    })),
    utapi,
    existingUploads,
  );
}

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
  if (!process.env.UPLOADTHING_TOKEN) {
    throw new Error("UPLOADTHING_TOKEN is not set.");
  }

  const utapi = new UTApi();
  const existingUploads = new Map<string, UploadedSeedImage>();
  const existingServices = await prisma.service.findMany({
    where: { slug: { in: services.map(({ slug }) => slug) } },
    select: {
      slug: true,
      image: true,
      imageKey: true,
      detailContent: true,
    },
  });
  const existingBySlug = new Map(
    existingServices.map((service) => [service.slug, service]),
  );
  const detailsBySlug = new Map(
    serviceDetailsData.map((detail) => [detail.slug, detail]),
  );

  for (const service of services) {
    const seedDetail = detailsBySlug.get(service.slug);
    if (!seedDetail) {
      throw new Error(`Missing service details for "${service.slug}".`);
    }

    const existing = existingBySlug.get(service.slug);
    const detail =
      parseServiceDetailContent(existing?.detailContent) ??
      parseServiceDetailContent(seedDetail);
    if (!detail) {
      throw new Error(`Invalid service details for "${service.slug}".`);
    }

    const uploadedImages = await uploadSeedImages(
      [
        {
          role: "cover",
          src: existing?.image || service.image,
          customIdPrefix: SERVICE_UPLOAD_PREFIX,
          fileName: `${service.slug}-cover.webp`,
          key: existing?.imageKey,
        },
        {
          role: "hero",
          src: detail.hero.image.src || seedDetail.hero.image.src,
          customIdPrefix: SERVICE_UPLOAD_PREFIX,
          fileName: `${service.slug}-hero.webp`,
          key: detail.hero.image.key,
        },
        {
          role: "banner",
          src: detail.banner.src || seedDetail.banner.src,
          customIdPrefix: SERVICE_UPLOAD_PREFIX,
          fileName: `${service.slug}-banner.webp`,
          key: detail.banner.key,
        },
        {
          role: "message",
          src: detail.message.image.src || seedDetail.message.image.src,
          customIdPrefix: SERVICE_UPLOAD_PREFIX,
          fileName: `${service.slug}-message.webp`,
          key: detail.message.image.key,
        },
      ],
      utapi,
      existingUploads,
    );
    const [coverImage, heroImage, bannerImage, messageImage] = uploadedImages;
    const detailContent = {
      ...detail,
      hero: {
        ...detail.hero,
        image: {
          ...detail.hero.image,
          src: heroImage.url,
          ...(heroImage.key ? { key: heroImage.key } : {}),
        },
      },
      banner: {
        ...detail.banner,
        src: bannerImage.url,
        ...(bannerImage.key ? { key: bannerImage.key } : {}),
      },
      message: {
        ...detail.message,
        image: {
          ...detail.message.image,
          src: messageImage.url,
          ...(messageImage.key ? { key: messageImage.key } : {}),
        },
      },
    };

    await prisma.service.upsert({
      where: { slug: service.slug },
      create: {
        ...service,
        image: coverImage.url,
        imageKey: coverImage.key,
        detailContent: detailContent as unknown as Prisma.InputJsonValue,
        published: true,
      },
      update: {
        ...service,
        image: coverImage.url,
        imageKey: coverImage.key,
        detailContent: detailContent as unknown as Prisma.InputJsonValue,
        published: true,
      },
    });
    console.log(`Seeded service details: ${service.title}`);
  }

  const existingPageContent = await prisma.servicesPageContent.findUnique({
    where: { id: 1 },
    select: { bannerImage: true, bannerImageKey: true },
  });
  const [servicesBanner] = await uploadSeedImages(
    [
      {
        role: "services-page-banner",
        src:
          existingPageContent?.bannerImage ||
          "/assets/img/banner/services-banner.png",
        customIdPrefix: SERVICE_UPLOAD_PREFIX,
        fileName: "services-page-banner.webp",
        key: existingPageContent?.bannerImageKey,
      },
    ],
    utapi,
    existingUploads,
  );

  await prisma.servicesPageContent.upsert({
    where: { id: 1 },
    create: {
      id: 1,
      introTitle:
        "We bring ideas to life through design, technology, and content",
      scrollLabel: "scroll to explore",
      bannerImage: servicesBanner.url,
      bannerImageKey: servicesBanner.key,
      bannerAlt: "BMD branded delivery van wrapped in the new identity",
      sectionTitle:
        "Not just websites. Not just campaigns.\nAt Astrovia, we craft digital journeys\nwith purpose in every pixel.",
      galleryTitle: "Explore\nThe Portfolio",
      galleryLink: "/portfolio",
      galleryLinkLabel: "Discover Now",
      galleryImages: [],
    },
    update: {
      bannerImage: servicesBanner.url,
      bannerImageKey: servicesBanner.key,
    },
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
  if (!process.env.UPLOADTHING_TOKEN) {
    throw new Error("UPLOADTHING_TOKEN is not set.");
  }

  const utapi = new UTApi();
  const existingUploads = await getExistingUploads(
    utapi,
    PORTFOLIO_UPLOAD_PREFIX,
  );

  for (const project of portfolio) {
    const detail = portfolioDetails.find(
      (item) => item.slug === project.slug,
    );
    if (!detail) {
      throw new Error(`Missing case-study details for "${project.slug}".`);
    }

    const images = [
      { role: "cover", image: detail.cover },
      ...detail.gallery.map((image, index) => ({
        role: `gallery-${String(index + 1).padStart(2, "0")}`,
        image,
      })),
    ];
    const uploadedImages = await uploadPortfolioImages(
      project.slug,
      images,
      utapi,
      existingUploads,
    );
    const [coverUpload, ...galleryUploads] = uploadedImages;
    const detailContent = {
      ...detail,
      cover: { ...detail.cover, src: coverUpload.url },
      gallery: detail.gallery.map((image, index) => ({
        ...image,
        src: galleryUploads[index].url,
      })),
    };

    await prisma.portfolioProject.upsert({
      where: { slug: project.slug },
      create: {
        ...project,
        image: coverUpload.url,
        imageKey: coverUpload.key,
        detailContent: detailContent as unknown as Prisma.InputJsonValue,
        published: true,
      },
      update: {
        ...project,
        image: coverUpload.url,
        imageKey: coverUpload.key,
        detailContent: detailContent as unknown as Prisma.InputJsonValue,
        published: true,
      },
    });
    console.log(`Seeded case study: ${project.title}`);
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
  if (portfolioOnly) {
    await seedPortfolio();
    console.log(
      `Portfolio seed complete: ${portfolio.length} projects with uploaded case-study images.`,
    );
    return;
  }

  if (servicesOnly) {
    await seedServices();
    console.log(
      `Service seed complete: ${services.length} service details with uploaded images.`,
    );
    return;
  }

  await seedAdmin();
  await seedServices();
  await seedTeam();
  await seedPortfolio();
  await seedFaqs();

  console.log(
    "Seed complete: 1 admin, 6 services, 1 team member (Ismail Anajar), 5 projects, 5 FAQs.",
  );
}

function safeSeedErrorMessage(error: unknown): string {
  const message =
    error instanceof Error ? error.message : "Unknown seed failure.";
  const secrets = [
    process.env.DATABASE_URL,
    process.env.UPLOADTHING_TOKEN,
    process.env.SEED_ADMIN_EMAIL,
    process.env.SEED_ADMIN_PASSWORD,
  ].filter((secret): secret is string => Boolean(secret));

  return secrets.reduce(
    (safeMessage, secret) => safeMessage.split(secret).join("<REDACTED>"),
    message,
  );
}

main()
  .catch((error) => {
    console.error(`Seed failed: ${safeSeedErrorMessage(error)}`);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
