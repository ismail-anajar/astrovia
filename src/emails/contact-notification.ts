import type { ContactFormValues } from "@/types/contact-dt";

type ContactEmail = {
    subject: string;
    html: string;
    text: string;
};

const escapeHtml = (value: string) =>
    value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

const detailRow = (label: string, value: string) => `
    <tr>
        <td style="padding: 8px 0; width: 140px; vertical-align: top; font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #777777;">
            ${escapeHtml(label)}
        </td>
        <td style="padding: 8px 0; vertical-align: top; font-size: 15px; line-height: 1.6; color: #111111;">
            ${value}
        </td>
    </tr>`;

const emailLink = (email: string) =>
    `<a href="mailto:${escapeHtml(email)}" style="color: #111111;">${escapeHtml(email)}</a>`;

const websiteLink = (website: string) => {
    if (/^https?:\/\//i.test(website)) {
        return `<a href="${escapeHtml(website)}" style="color: #111111;" target="_blank" rel="noopener noreferrer">${escapeHtml(website)}</a>`;
    }

    return escapeHtml(website);
};

export const buildContactEmail = (values: ContactFormValues): ContactEmail => {
    const submittedAt = new Date().toUTCString();
    const name = values.name.replace(/[\r\n]+/g, " ").slice(0, 80);
    const subject = `New project inquiry from ${name}`;

    const fields = [
        detailRow("Name", escapeHtml(values.name)),
        detailRow("Email", emailLink(values.email)),
        values.company ? detailRow("Company", escapeHtml(values.company)) : "",
        values.website ? detailRow("Website", websiteLink(values.website)) : "",
        values.interests.length
            ? detailRow("Interests", escapeHtml(values.interests.join(", ")))
            : "",
        detailRow("Budget", escapeHtml(values.budget)),
        values.exact ? detailRow("Exact budget", escapeHtml(values.exact)) : "",
        values.timeline ? detailRow("Timeline", escapeHtml(values.timeline)) : "",
    ].join("");

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f4f4;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f4f4f4; padding: 32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 600px; background-color: #ffffff; border-radius: 12px; overflow: hidden; font-family: Arial, Helvetica, sans-serif;">
                    <tr>
                        <td style="background-color: #111111; padding: 28px 32px;">
                            <p style="margin: 0 0 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #bbbbbb;">Astrovia Agency</p>
                            <h1 style="margin: 0; font-size: 26px; line-height: 1.3; color: #ffffff;">New project inquiry</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 32px;">
                            <p style="margin: 0 0 24px; font-size: 15px; line-height: 1.6; color: #444444;">You received a new message from the website contact form.</p>
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                ${fields}
                            </table>
                            <h2 style="margin: 28px 0 10px; font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #777777;">Message</h2>
                            <div style="padding: 18px 20px; border-left: 3px solid #111111; background-color: #f8f8f8; font-size: 15px; line-height: 1.7; color: #111111; white-space: pre-wrap;">${escapeHtml(values.message)}</div>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 20px 32px; border-top: 1px solid #eeeeee; background-color: #fafafa; font-size: 12px; line-height: 1.6; color: #888888;">
                            Sent from the Astrovia website contact form &middot; ${escapeHtml(submittedAt)}
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const textLines = [
        "New project inquiry",
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        ...(values.company ? [`Company: ${values.company}`] : []),
        ...(values.website ? [`Website: ${values.website}`] : []),
        ...(values.interests.length
            ? [`Interests: ${values.interests.join(", ")}`]
            : []),
        `Budget: ${values.budget}`,
        ...(values.exact ? [`Exact budget: ${values.exact}`] : []),
        ...(values.timeline ? [`Timeline: ${values.timeline}`] : []),
        "",
        "Message:",
        values.message,
        "",
        `Sent from the Astrovia website contact form on ${submittedAt}`,
    ];

    return {
        subject,
        html,
        text: textLines.join("\n"),
    };
};
