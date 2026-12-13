"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Resend } from "resend";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function inquiryId(formData: FormData): number | null {
  const id = Number.parseInt(String(formData.get("id") ?? ""), 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export type ReplyInquiryState =
  | { status: "idle"; message: "" }
  | { status: "error"; message: string }
  | { status: "success"; message: string };

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function replyToInquiry(
  _state: ReplyInquiryState,
  formData: FormData,
): Promise<ReplyInquiryState> {
  const admin = await requireAdmin();
  const id = inquiryId(formData);
  const message = String(formData.get("message") ?? "").trim();

  if (!id) {
    return { status: "error", message: "Inquiry not found." };
  }
  if (!message) {
    return { status: "error", message: "Write a reply before sending." };
  }
  if (message.length > 5000) {
    return { status: "error", message: "Reply must be 5000 characters or fewer." };
  }

  const inquiry = await prisma.inquiry.findUnique({
    where: { id },
    select: { name: true, email: true, status: true },
  });

  if (!inquiry) {
    return { status: "error", message: "Inquiry not found." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = inquiry.email;

  if (!apiKey || !from) {
    return {
      status: "error",
      message: "Email is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.",
    };
  }

  const subject = `Re: Your inquiry for Astrovia Agency`;
  const html = `<!doctype html>
<html>
  <body style="margin:0;background:#f5f5f3;padding:32px;font-family:Arial,sans-serif;color:#222">
    <div style="max-width:600px;margin:auto;background:#fff;border-radius:16px;padding:32px">
      <p style="margin:0 0 8px;color:#fa2837;font-weight:700">ASTROVIA AGENCY</p>
      <p style="margin:0 0 16px">Hello ${escapeHtml(inquiry.name)},</p>
      <div style="white-space:pre-wrap;line-height:1.7">${escapeHtml(message)}</div>
      <p style="margin:28px 0 0;line-height:1.7">Best regards,<br><strong>${escapeHtml(admin.name)}</strong><br>Astrovia Agency</p>
    </div>
  </body>
</html>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: admin.email,
      subject,
      html,
      text: `Hello ${inquiry.name},\n\n${message}\n\nBest regards,\n${admin.name}\nAstrovia Agency`,
      tags: [{ name: "source", value: "admin-inquiry-reply" }],
    });

    if (error) {
      return { status: "error", message: `Email could not be sent: ${error.message}` };
    }
  } catch (error) {
    console.error("[inquiry] Could not send reply:", error);
    return { status: "error", message: "Email could not be sent. Try again." };
  }

  await prisma.inquiry.update({
    where: { id },
    data: { status: inquiry.status === "ARCHIVED" ? "ARCHIVED" : "READ" },
  });

  revalidatePath("/admin/inquiries");
  revalidatePath(`/admin/inquiries/${id}`);
  revalidatePath("/admin");
  return { status: "success", message: "Reply sent successfully." };
}

export async function setInquiryStatus(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = inquiryId(formData);
  const status = String(formData.get("status") ?? "");

  if (id && ["NEW", "READ", "ARCHIVED"].includes(status)) {
    await prisma.inquiry.update({
      where: { id },
      data: { status: status as "NEW" | "READ" | "ARCHIVED" },
    });
  }

  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  redirect("/admin/inquiries");
}

export async function deleteInquiry(formData: FormData): Promise<void> {
  await requireAdmin();

  const id = inquiryId(formData);
  if (id) {
    await prisma.inquiry.delete({ where: { id } }).catch(() => {});
  }

  revalidatePath("/admin/inquiries");
  revalidatePath("/admin");
  redirect("/admin/inquiries?deleted=1");
}
