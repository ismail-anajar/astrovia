"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function inquiryId(formData: FormData): number | null {
  const id = Number.parseInt(String(formData.get("id") ?? ""), 10);
  return Number.isSafeInteger(id) && id > 0 ? id : null;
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
