import { createHash, randomBytes } from "node:crypto";
import { existsSync } from "node:fs";

import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import sharp from "sharp";
import ws from "ws";

import { PrismaClient } from "../src/generated/prisma/client";

if (existsSync(".env.local")) {
  config({ path: ".env.local", override: false, quiet: true });
}
if (existsSync(".env")) {
  config({ path: ".env", override: false, quiet: true });
}

const BASE = process.env.SMOKE_BASE_URL ?? "http://localhost:3100";

if (typeof WebSocket === "undefined") {
  neonConfig.webSocketConstructor = ws;
}

const prisma = new PrismaClient({
  adapter: new PrismaNeon({ connectionString: process.env.DATABASE_URL! }),
});

const results: Array<{ name: string; ok: boolean; detail?: string }> = [];

function check(name: string, ok: boolean, detail?: string) {
  results.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

function decodeEntities(value: string): string {
  return value
    .replaceAll("&quot;", '"')
    .replaceAll("&#x27;", "'")
    .replaceAll("&amp;", "&")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function formContaining(html: string, marker: string): string | null {
  const forms = html.match(/<form[\s\S]*?<\/form>/g) ?? [];
  return forms.find((form) => form.includes(marker)) ?? null;
}

function hiddenInputs(form: string): Array<[string, string]> {
  const inputs: Array<[string, string]> = [];
  const re = /<input[^>]*type="hidden"[^>]*>/g;
  for (const match of form.match(re) ?? []) {
    const name = /name="([^"]+)"/.exec(match)?.[1];
    if (!name) continue;
    const value = /value="([^"]*)"/.exec(match)?.[1] ?? "";
    inputs.push([decodeEntities(name), decodeEntities(value)]);
  }
  return inputs;
}

function appendFields(formData: FormData, fields: Record<string, string | string[]>) {
  for (const [key, value] of Object.entries(fields)) {
    if (Array.isArray(value)) {
      value.forEach((item) => formData.append(key, item));
    } else {
      formData.append(key, value);
    }
  }
}

async function get(path: string, cookie?: string) {
  return fetch(`${BASE}${path}`, {
    headers: cookie ? { cookie } : undefined,
    redirect: "manual",
  });
}

async function postForm(path: string, formData: FormData, cookie?: string) {
  return fetch(`${BASE}${path}`, {
    method: "POST",
    body: formData,
    headers: cookie ? { cookie } : undefined,
    redirect: "manual",
  });
}

async function main() {
  const faqQuestion = `Smoke test FAQ ${Date.now()}`;
  const inquiryEmail = `smoke-test-${Date.now()}@astrovia.agency`;
  let adminCookie = "";
  let adminSessionHash = "";
  let adminUserId = "";
  let createdFaqId: number | null = null;
  let createdInquiryId: number | null = null;

  try {
    // Public pages
    for (const path of ["/", "/about-us", "/services", "/portfolio", "/team", "/faq", "/contact"]) {
      const response = await get(path);
      check(`GET ${path}`, response.status === 200, `status ${response.status}`);
    }

    const services = await prisma.service.findMany({
      where: { published: true },
      orderBy: { sortOrder: "asc" },
      select: { id: true, title: true },
    });
    const team = await prisma.teamMember.findFirst({
      where: { published: true },
      select: { id: true, name: true },
    });
    const project = await prisma.portfolioProject.findFirst({
      where: { published: true, gridOrder: { not: null } },
      orderBy: { gridOrder: "asc" },
      select: { id: true, title: true },
    });

    const service = services[0];
    const serviceResponse = await get(`/services`);
    check(
      "Services page renders DB titles",
      service ? (await serviceResponse.text()).includes(service.title) : false,
      service?.title,
    );

    if (team) {
      const response = await get(`/team-details/${team.id}`);
      const html = await response.text();
      check(
        `GET /team-details/${team.id} (DB id)`,
        response.status === 200 && html.includes(team.name),
        team.name,
      );
    }

    if (project) {
      const response = await get(`/portfolio-details/${project.id}`);
      const html = await response.text();
      check(
        `GET /portfolio-details/${project.id} (DB id)`,
        response.status === 200 && html.includes(project.title),
        project.title,
      );
    }

    if (service) {
      const response = await get(`/service-details/${service.id}`);
      const html = await response.text();
      check(
        `GET /service-details/${service.id} (DB id)`,
        response.status === 200 && html.includes(service.title),
        service.title,
      );
    }

    const missing = await get("/service-details/999999");
    check("Unknown service detail returns 404", missing.status === 404, `status ${missing.status}`);

    // Admin protection
    const adminUnauth = await get("/admin");
    check(
      "Unauthenticated /admin is hidden (404)",
      adminUnauth.status === 404,
      `status ${adminUnauth.status}`,
    );

    const legacyLogin = await get("/admin/login");
    check(
      "Legacy /admin/login is hidden (404)",
      legacyLogin.status === 404,
      `status ${legacyLogin.status}`,
    );

    // Admin sign-in: password first, then a one-time email code.
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;

    if (!email || !password) {
      check("Admin credentials available in env", false);
    } else {
      const admin = await prisma.adminUser.findUnique({
        where: { email: email.trim().toLowerCase() },
        select: { id: true },
      });

      if (!admin) {
        check("Admin user exists in DB", false);
      } else {
        adminUserId = admin.id;

        // Clear stale codes so the password step is not rate-limited.
        await prisma.adminLoginCode.deleteMany({ where: { userId: admin.id } });

        const accessPage = await get("/admin-access");
        const accessHtml = await accessPage.text();
        const loginForm = formContaining(accessHtml, 'name="password"');

        if (!loginForm) {
          check("Admin access form rendered", false);
        } else {
          const body = new FormData();
          for (const [name, value] of hiddenInputs(loginForm)) {
            body.append(name, value);
          }
          appendFields(body, { email, password });

          const loginResponse = await postForm("/admin-access", body);
          const loginSetCookie = loginResponse.headers.get("set-cookie") ?? "";

          check(
            "Password step redirects to code verification",
            loginResponse.status >= 300 && loginResponse.status < 400 &&
              (loginResponse.headers.get("location") ?? "").includes("/admin-access/verify"),
            `status ${loginResponse.status}, location ${loginResponse.headers.get("location")}`,
          );
          check(
            "Password step sets challenge cookie",
            /astrovia_admin_login=[^;]+/.test(loginSetCookie),
          );

          // The emailed code cannot be read programmatically, so replace the
          // real challenge with a known one for the verification step.
          await prisma.adminLoginCode.deleteMany({ where: { userId: admin.id } });

          const challengeToken = randomBytes(32).toString("base64url");
          const challengeCode = "123456";
          await prisma.adminLoginCode.create({
            data: {
              tokenHash: createHash("sha256").update(challengeToken).digest("hex"),
              codeHash: await bcrypt.hash(challengeCode, 10),
              userId: admin.id,
              expiresAt: new Date(Date.now() + 10 * 60 * 1000),
            },
          });

          const challengeCookie = `astrovia_admin_login=${challengeToken}`;
          const verifyPage = await get("/admin-access/verify", challengeCookie);
          const verifyHtml = await verifyPage.text();
          const verifyForm = formContaining(verifyHtml, 'name="code"');

          check(
            "Code verification page renders",
            verifyPage.status === 200 && Boolean(verifyForm),
            `status ${verifyPage.status}`,
          );

          if (verifyForm) {
            const verifyBody = new FormData();
            for (const [name, value] of hiddenInputs(verifyForm)) {
              verifyBody.append(name, value);
            }
            appendFields(verifyBody, { code: challengeCode });

            const verifyResponse = await postForm(
              "/admin-access/verify",
              verifyBody,
              challengeCookie,
            );
            const verifySetCookie = verifyResponse.headers.get("set-cookie") ?? "";
            const sessionMatch = /astrovia_admin_session=([^;]+)/.exec(verifySetCookie);
            adminCookie = sessionMatch ? `astrovia_admin_session=${sessionMatch[1]}` : "";
            adminSessionHash = sessionMatch
              ? createHash("sha256").update(sessionMatch[1]).digest("hex")
              : "";

            check(
              "Code step redirects to /admin with a session cookie",
              verifyResponse.status >= 300 && verifyResponse.status < 400 &&
                (verifyResponse.headers.get("location") ?? "").endsWith("/admin") &&
                Boolean(adminCookie),
              `status ${verifyResponse.status}, location ${verifyResponse.headers.get("location")}`,
            );
          }

          await prisma.adminLoginCode.deleteMany({ where: { userId: admin.id } });
        }
      }
    }

    if (adminCookie) {
      const dashboard = await get("/admin", adminCookie);
      const dashboardHtml = await dashboard.text();
      check(
        "Authenticated /admin dashboard renders",
        dashboard.status === 200 && dashboardHtml.includes("Dashboard"),
        `status ${dashboard.status}`,
      );

      for (const path of ["/admin/services", "/admin/team", "/admin/portfolio", "/admin/faqs", "/admin/inquiries"]) {
        const response = await get(path, adminCookie);
        check(`GET ${path}`, response.status === 200, `status ${response.status}`);
      }

      // FAQ create -> public render -> delete
      const newFaqPage = await get("/admin/faqs/new", adminCookie);
      const newFaqHtml = await newFaqPage.text();
      const faqForm = formContaining(newFaqHtml, 'name="question"');

      if (!faqForm) {
        check("New FAQ form rendered", false);
      } else {
        const body = new FormData();
        for (const [name, value] of hiddenInputs(faqForm)) {
          body.append(name, value);
        }
        appendFields(body, {
          question: faqQuestion,
          answer: "This row is created by the smoke test and deleted immediately afterwards.",
          slug: "",
          sortOrder: "999",
          published: "on",
        });

        const createResponse = await postForm("/admin/faqs/new", body, adminCookie);
        check(
          "Create FAQ server action redirects to list",
          createResponse.status >= 300 && createResponse.status < 400 &&
            (createResponse.headers.get("location") ?? "").includes("/admin/faqs"),
          `status ${createResponse.status}, location ${createResponse.headers.get("location")}`,
        );

        const created = await prisma.faq.findFirst({
          where: { question: faqQuestion },
          select: { id: true, published: true },
        });
        createdFaqId = created?.id ?? null;
        check("FAQ row created with DB-generated id", Boolean(created?.id), `id ${created?.id}`);

        const listResponse = await get("/admin/faqs", adminCookie);
        check(
          "Created FAQ appears in admin list",
          (await listResponse.text()).includes(faqQuestion),
        );

        const publicFaq = await get("/faq");
        check(
          "Created FAQ appears on public /faq (tag revalidation)",
          (await publicFaq.text()).includes(faqQuestion),
        );

        if (createdFaqId) {
          const listHtml = await (await get("/admin/faqs", adminCookie)).text();
          const deleteForm = formContaining(listHtml, `name="id" value="${createdFaqId}"`);

          if (!deleteForm) {
            check("Delete form rendered for created FAQ", false);
          } else {
            const deleteBody = new FormData();
            for (const [name, value] of hiddenInputs(deleteForm)) {
              deleteBody.append(name, value);
            }
            appendFields(deleteBody, { id: String(createdFaqId) });

            const deleteResponse = await postForm("/admin/faqs", deleteBody, adminCookie);
            check(
              "Delete FAQ server action redirects to list",
              deleteResponse.status >= 300 && deleteResponse.status < 400,
              `status ${deleteResponse.status}, location ${deleteResponse.headers.get("location")}`,
            );

            const remaining = await prisma.faq.count({ where: { id: createdFaqId } });
            createdFaqId = null;
            check("FAQ row deleted", remaining === 0);

            const publicAfter = await get("/faq");
            check(
              "Deleted FAQ disappears from public /faq",
              !(await publicAfter.text()).includes(faqQuestion),
            );
          }
        }
      }
    }

    // Contact form via progressive enhancement
    const contactPage = await get("/contact");
    const contactHtml = await contactPage.text();
    const contactForm = formContaining(contactHtml, 'name="message"');

    if (!contactForm) {
      check("Contact form rendered", false);
    } else {
      const body = new FormData();
      for (const [name, value] of hiddenInputs(contactForm)) {
        body.append(name, value);
      }
      appendFields(body, {
        name: "Smoke Test",
        email: inquiryEmail,
        company: "Astrovia QA",
        website: "https://astrovia.agency",
        interests: ["Branding", "Web Design"],
        budget: "5-10k",
        exact: "8k",
        timeline: "4 weeks",
        message: "Automated smoke test submission; this row is deleted immediately afterward.",
        honeypot: "",
      });

      const contactResponse = await postForm("/contact", body);
      const contactResult = await contactResponse.text();
      check(
        "Contact form submission succeeds",
        contactResponse.status === 200 && contactResult.includes("Message sent successfully!"),
        `status ${contactResponse.status}`,
      );

      const inquiry = await prisma.inquiry.findFirst({
        where: { email: inquiryEmail },
        select: { id: true, interests: true, budget: true },
      });
      createdInquiryId = inquiry?.id ?? null;
      check(
        "Inquiry stored in DB",
        Boolean(inquiry?.id) && inquiry?.budget === "5-10k" && inquiry?.interests.length === 2,
        `id ${inquiry?.id}`,
      );

      if (adminCookie && createdInquiryId) {
        const detail = await get(`/admin/inquiries/${createdInquiryId}`, adminCookie);
        check(
          "Inquiry visible in admin",
          detail.status === 200 && (await detail.text()).includes(inquiryEmail),
        );
      }
    }

    // UploadThing route + credentials
    const utRoute = await get("/api/uploadthing");
    check("UploadThing route handler responds", utRoute.status === 200, `status ${utRoute.status}`);

    if (process.env.UPLOADTHING_TOKEN) {
      try {
        const { UTApi } = await import("uploadthing/server");
        const utapi = new UTApi();
        const image = await sharp({
          create: {
            width: 2,
            height: 2,
            channels: 3,
            background: { r: 232, g: 68, b: 46 },
          },
        })
          .webp()
          .toBuffer();
        const upload = await utapi.uploadFiles(
          new File([new Uint8Array(image)], `smoke-test-${Date.now()}.webp`, {
            type: "image/webp",
          }),
        );

        check(
          "UploadThing token can upload a WebP",
          Boolean(upload.data?.key),
          upload.data?.key,
        );

        if (upload.data?.key) {
          const removed = await utapi.deleteFiles(upload.data.key);
          check("UploadThing test file deleted", removed.success);
        }
      } catch (error) {
        check(
          "UploadThing token can upload a WebP",
          false,
          error instanceof Error ? error.message : String(error),
        );
      }
    } else {
      check("UPLOADTHING_TOKEN present", false);
    }
  } finally {
    if (createdFaqId) {
      await prisma.faq.delete({ where: { id: createdFaqId } }).catch(() => {});
    }
    await prisma.faq.deleteMany({ where: { question: faqQuestion } }).catch(() => {});
    if (createdInquiryId) {
      await prisma.inquiry.delete({ where: { id: createdInquiryId } }).catch(() => {});
    }
    await prisma.inquiry.deleteMany({ where: { email: inquiryEmail } }).catch(() => {});
    if (adminSessionHash) {
      await prisma.adminSession.deleteMany({ where: { tokenHash: adminSessionHash } }).catch(() => {});
    }
    if (adminUserId) {
      await prisma.adminLoginCode.deleteMany({ where: { userId: adminUserId } }).catch(() => {});
    }
    await prisma.$disconnect();
  }

  const failed = results.filter((result) => !result.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);

  if (failed.length > 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
