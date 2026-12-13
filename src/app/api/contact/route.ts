import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { Resend } from "resend";

import { buildContactEmail } from "@/emails/contact-notification";
import { prisma } from "@/lib/prisma";
import { hashIp } from "@/lib/security";
import type {
    ContactApiResponse,
    ContactFieldErrors,
    ContactFormValues,
} from "@/types/contact-dt";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

const asString = (value: unknown) =>
    typeof value === "string" ? value.trim() : "";

async function getRequestIpHash(): Promise<string | null> {
    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const ip =
        forwardedFor?.split(",")[0]?.trim() ||
        headerList.get("x-real-ip")?.trim() ||
        null;

    return ip ? hashIp(ip) : null;
}

async function isRateLimited(ipHash: string): Promise<boolean> {
    const count = await prisma.inquiry.count({
        where: {
            ipHash,
            createdAt: {
                gte: new Date(Date.now() - RATE_LIMIT_WINDOW_MS),
            },
        },
    });

    return count >= RATE_LIMIT_MAX;
}

function buildConfirmationEmail(contact: ContactFormValues) {
    const subject = "We received your inquiry — Astrovia Agency";
    const safeName = contact.name.replace(/[&<>"']/g, "");
    const html = `<!doctype html>
<html>
  <body style="margin:0;background:#f5f5f3;padding:32px;font-family:Arial,sans-serif;color:#222">
    <div style="max-width:600px;margin:auto;background:#fff;border-radius:16px;padding:32px">
      <p style="margin:0 0 8px;color:#fa2837;font-weight:700">ASTROVIA AGENCY</p>
      <h1 style="margin:0 0 16px;font-size:28px">Thanks, ${safeName}.</h1>
      <p style="line-height:1.7">We received your project inquiry and our team will review it shortly.</p>
      <p style="line-height:1.7"><strong>Message summary:</strong><br>${contact.interests.join(", ") || "Project inquiry"} · ${contact.budget}</p>
      <p style="margin:28px 0 0;line-height:1.7">Best regards,<br><strong>Astrovia Agency</strong></p>
    </div>
  </body>
</html>`;
    const text = `Thanks, ${contact.name}.\n\nWe received your project inquiry and our team will review it shortly.\n\nInterests: ${contact.interests.join(", ") || "Project inquiry"}\nBudget: ${contact.budget}\n\nBest regards,\nAstrovia Agency`;
    return { subject, html, text };
}

const errorResponse = (
    message: string,
    status: number,
    fieldErrors?: ContactFieldErrors
) => {
    const payload: ContactApiResponse = fieldErrors
        ? { success: false, message, fieldErrors }
        : { success: false, message };

    return NextResponse.json(payload, { status });
};

export async function POST(request: Request) {
    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return errorResponse("Invalid request body.", 400);
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return errorResponse("Invalid request body.", 400);
    }

    const values = body as Record<string, unknown>;

    // Simple honeypot for bots that fill every input they find.
    if (asString(values.honeypot)) {
        return NextResponse.json({ success: true, id: "ignored" });
    }

    const name = asString(values.name);
    const email = asString(values.email).toLowerCase();
    const phone = asString(values.phone);
    const company = asString(values.company);
    const website = asString(values.website);
    const budget = asString(values.budget);
    const exact = asString(values.exact);
    const timeline = asString(values.timeline);
    const message = asString(values.message);

    const interests = Array.isArray(values.interests)
        ? values.interests
              .filter((item): item is string => typeof item === "string")
              .map((item) => item.trim())
              .filter(Boolean)
        : [];

    const fieldErrors: ContactFieldErrors = {};

    if (!name) {
        fieldErrors.name = "Please enter your name.";
    } else if (name.length > 100) {
        fieldErrors.name = "Name must be 100 characters or fewer.";
    }

    if (!email) {
        fieldErrors.email = "Please enter your email address.";
    } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
        fieldErrors.email = "Please enter a valid email address.";
    }

    if (phone.length > 40) {
        fieldErrors.phone = "Phone number must be 40 characters or fewer.";
    }

    if (company.length > 120) {
        fieldErrors.company = "Company name must be 120 characters or fewer.";
    }

    if (website.length > 300) {
        fieldErrors.website = "Website must be 300 characters or fewer.";
    }

    if (interests.length === 0) {
        fieldErrors.interests = "Select at least one interest.";
    } else if (
        interests.length > 10 ||
        interests.some((item) => item.length > 60)
    ) {
        fieldErrors.interests = "Please select up to 10 valid interests.";
    }

    if (!budget) {
        fieldErrors.budget = "Please select a budget.";
    } else if (budget.length > 40) {
        fieldErrors.budget = "Budget must be 40 characters or fewer.";
    }

    if (exact.length > 100) {
        fieldErrors.exact = "Exact budget must be 100 characters or fewer.";
    }

    if (timeline.length > 100) {
        fieldErrors.timeline = "Timeline must be 100 characters or fewer.";
    }

    if (!message) {
        fieldErrors.message = "Please enter a message.";
    } else if (message.length < 10) {
        fieldErrors.message = "Message must be at least 10 characters.";
    } else if (message.length > 5000) {
        fieldErrors.message = "Message must be 5000 characters or fewer.";
    }

    if (Object.keys(fieldErrors).length > 0) {
        return errorResponse(
            "Please fix the highlighted fields and try again.",
            422,
            fieldErrors
        );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_TO_EMAIL;
    const from = process.env.CONTACT_FROM_EMAIL;
    const isDevelopment = process.env.NODE_ENV !== "production";

    if (!apiKey || !to || !from) {
        console.error(
            "[contact] Missing email configuration. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL."
        );

        return errorResponse(
            isDevelopment
                ? "Email is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL in .env."
                : "We could not send your message right now. Please try again later.",
            500
        );
    }

    const contact: ContactFormValues = {
        name,
        email,
        phone: phone || undefined,
        company,
        website,
        interests,
        budget,
        exact,
        timeline,
        message,
    };

    try {
        const ipHash = await getRequestIpHash();

        if (ipHash && (await isRateLimited(ipHash))) {
            return errorResponse(
                "Too many messages. Please try again in a few minutes.",
                429
            );
        }

        await prisma.inquiry.create({
            data: {
                name,
                email,
                phone: phone || null,
                company: company || null,
                website: website || null,
                interests,
                budget,
                exact: exact || null,
                timeline: timeline || null,
                message,
                ipHash,
            },
        });
    } catch (error) {
        console.error("[contact] Could not save the inquiry:", error);
        return errorResponse(
            "We could not receive your message right now. Please try again later.",
            500
        );
    }

    const { subject, html, text } = buildContactEmail(contact);

    try {
        const resend = new Resend(apiKey);
        const { data, error } = await resend.emails.send({
            from,
            to: [to],
            replyTo: email,
            subject,
            html,
            text,
            tags: [{ name: "source", value: "contact-form" }],
        });

        if (error) {
            console.error("[contact] Resend rejected the email:", error);
            return errorResponse(
                isDevelopment
                    ? `Resend could not send the email: ${error.message}`
                    : "We could not send your message right now. Please try again later.",
                502
            );
        }

        const confirmation = buildConfirmationEmail(contact);
        const confirmationResult = await resend.emails.send({
            from,
            to: [email],
            replyTo: to,
            subject: confirmation.subject,
            html: confirmation.html,
            text: confirmation.text,
            tags: [{ name: "source", value: "contact-confirmation" }],
        });

        if (confirmationResult.error) {
            console.error(
                "[contact] Admin notification sent, but confirmation email failed:",
                confirmationResult.error
            );
        }

        return NextResponse.json({ success: true, id: data.id });
    } catch (error) {
        // Network-level failure (DNS, timeout, connection reset).
        console.error("[contact] Could not reach Resend:", error);

        return errorResponse(
            "We could not send your message right now. Please try again later.",
            502
        );
    }
}
