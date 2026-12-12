import "server-only";

import { Resend } from "resend";

export async function sendAdminLoginCode({
  email,
  code,
}: {
  email: string;
  code: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    throw new Error(
      "Admin login email is not configured. Set RESEND_API_KEY and CONTACT_FROM_EMAIL.",
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: [email],
    subject: "Your Astrovia admin sign-in code",
    text: [
      "Your Astrovia admin sign-in code is:",
      "",
      code,
      "",
      "This code expires in 10 minutes and can only be used once.",
      "If you did not request it, you can ignore this email.",
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
        <p style="margin: 0 0 16px; color: #3f3f46;">Your Astrovia admin sign-in code is:</p>
        <p style="margin: 0 0 20px; font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #1e1b4b;">
          ${code}
        </p>
        <p style="margin: 0 0 8px; color: #52525b; font-size: 14px;">
          This code expires in 10 minutes and can only be used once.
        </p>
        <p style="margin: 0; color: #71717a; font-size: 13px;">
          If you did not request it, you can ignore this email.
        </p>
      </div>
    `,
    tags: [{ name: "source", value: "admin-login" }],
  });

  if (error) {
    throw new Error(`Resend rejected the admin login email: ${error.message}`);
  }
}
