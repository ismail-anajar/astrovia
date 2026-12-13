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

const emailLink = (email: string, subject?: string) => {
    const query = subject
        ? `?subject=${encodeURIComponent(subject)}`
        : "";

    return `<a href="mailto:${escapeHtml(email)}${query}" style="color: #1e1e1e; text-decoration: none; border-bottom: 1px solid #d8d5cf;">${escapeHtml(email)}</a>`;
};

const websiteLink = (website: string) => {
    if (/^https?:\/\//i.test(website)) {
        return `<a href="${escapeHtml(website)}" style="color: #1e1e1e; text-decoration: none; border-bottom: 1px solid #d8d5cf;" target="_blank" rel="noopener noreferrer">${escapeHtml(website)}</a>`;
    }

    return escapeHtml(website);
};

const mutedValue = (text: string) =>
    `<span style="color: #a3a09a; font-weight: 400;">${escapeHtml(text)}</span>`;

const detailCell = (
    label: string,
    value: string,
    side: "left" | "right",
    isLastRow: boolean
) => {
    const padding =
        side === "left"
            ? "18px 18px 18px 0"
            : "18px 0 18px 18px";
    const borderLeft =
        side === "right" ? "border-left: 1px solid #eceae5;" : "";
    const borderBottom = isLastRow ? "" : "border-bottom: 1px solid #eceae5;";
    const lastCellClass =
        side === "right" && isLastRow ? " detail-cell-last" : "";

    return `<td class="detail-cell${lastCellClass}" width="50%" valign="top" style="padding: ${padding}; ${borderLeft} ${borderBottom}">
        <p style="margin: 0 0 6px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9a968f;">${escapeHtml(label)}</p>
        <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #1e1e1e; word-break: break-word;">${value}</p>
    </td>`;
};

export const buildContactEmail = (values: ContactFormValues): ContactEmail => {
    const submittedAt = new Date().toUTCString();
    const cleanName = values.name.replace(/[\r\n]+/g, " ").slice(0, 80);
    const subject = `New project inquiry from ${cleanName}`;
    const firstName = values.name.split(/\s+/).filter(Boolean)[0] || "them";
    const initials =
        values.name
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => Array.from(part)[0]?.toUpperCase() ?? "")
            .join("") || "A";

    const details = [
        { label: "Email", value: emailLink(values.email, `Re: ${subject}`) },
        {
            label: "Budget",
            value: `<span style="display: inline-block; padding: 5px 10px; border-radius: 999px; background-color: #fbe9eb; color: #c41624; font-size: 12px; font-weight: 700; letter-spacing: 0.02em;">${escapeHtml(values.budget)}</span>`,
        },
        {
            label: "Company",
            value: values.company
                ? escapeHtml(values.company)
                : mutedValue("Not provided"),
        },
        {
            label: "Timeline",
            value: values.timeline
                ? escapeHtml(values.timeline)
                : mutedValue("Not provided"),
        },
        {
            label: "Website",
            value: values.website
                ? websiteLink(values.website)
                : mutedValue("Not provided"),
        },
        {
            label: "Exact budget",
            value: values.exact
                ? escapeHtml(values.exact)
                : mutedValue("Not provided"),
        },
    ];

    const detailRows = [];
    for (let index = 0; index < details.length; index += 2) {
        const left = details[index];
        const right = details[index + 1];
        const isLastRow = index + 2 >= details.length;

        detailRows.push(`<tr>
            ${detailCell(left.label, left.value, "left", isLastRow)}
            ${detailCell(right.label, right.value, "right", isLastRow)}
        </tr>`);
    }

    const phoneRow = values.phone
        ? `<tr>
            <td colspan="2" style="padding: 18px 0; border-top: 1px solid #eceae5;">
                <p style="margin: 0 0 6px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9a968f;">Phone</p>
                <p style="margin: 0; font-size: 14px; line-height: 1.5; color: #1e1e1e; word-break: break-word;">${escapeHtml(values.phone)}</p>
            </td>
        </tr>`
        : "";

    const interestChips = values.interests
        .map(
            (interest) =>
                `<span style="display: inline-block; margin: 0 6px 6px 0; padding: 5px 10px; border-radius: 999px; background-color: #f2f1ed; color: #4b4844; font-size: 12px; font-weight: 600;">${escapeHtml(interest)}</span>`
        )
        .join("");

    const interestsRow = interestChips
        ? `<tr>
            <td colspan="2" style="padding: 20px 0 0;">
                <p style="margin: 0 0 8px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9a968f;">Interests</p>
                <div>${interestChips}</div>
            </td>
        </tr>`
        : "";

    const websiteButton = /^https?:\/\//i.test(values.website ?? "")
        ? `<td class="cta-cell" style="padding-left: 18px;">
                <a href="${escapeHtml(values.website ?? "")}" style="display: inline-block; padding: 13px 0; font-size: 14px; font-weight: 700; color: #1e1e1e; text-decoration: none; border-bottom: 1px solid #1e1e1e;" target="_blank" rel="noopener noreferrer">View website&nbsp;&rarr;</a>
            </td>`
        : "";

    const preheader = `${values.name} · ${values.budget} budget · ${values.interests.join(", ")}`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="light only" />
    <meta name="supported-color-schemes" content="light only" />
    <title>${escapeHtml(subject)}</title>
    <style>
        @media only screen and (max-width: 620px) {
            .email-shell { width: 100% !important; }
            .email-px { padding-left: 22px !important; padding-right: 22px !important; }
            .hero-title { font-size: 27px !important; line-height: 1.2 !important; }
            .detail-cell { display: block !important; width: 100% !important; padding: 16px 0 !important; border-left: 0 !important; border-bottom: 1px solid #eceae5 !important; }
            .detail-cell-last { border-bottom: 0 !important; }
            .cta-cell { display: block !important; width: 100% !important; padding: 0 0 14px 0 !important; }
            .cta-cell a { display: block !important; text-align: center !important; }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f2f1ed;">
    <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden; mso-hide: all; color: #f2f1ed;">
        ${escapeHtml(preheader)}
    </div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f2f1ed; padding: 40px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" class="email-shell" width="100%" cellpadding="0" cellspacing="0" style="width: 100%; max-width: 600px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;">
                    <tr>
                        <td style="padding: 0 4px 16px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="font-size: 19px; font-weight: 800; letter-spacing: -0.02em; color: #1e1e1e;">
                                        ASTROVIA<span style="color: #fa2837;">.</span>
                                    </td>
                                    <td align="right" style="font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #9a968f;">
                                        Website inquiry
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="background-color: #ffffff; border: 1px solid #e7e4dd; border-radius: 16px; overflow: hidden;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td class="email-px" style="background-color: #1e1e1e; padding: 36px 36px 32px;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td valign="top">
                                                    <p style="margin: 0 0 16px; font-size: 10px; font-weight: 700; letter-spacing: 0.2em; text-transform: uppercase; color: #fa2837;">New project inquiry</p>
                                                    <h1 class="hero-title" style="margin: 0; font-size: 32px; line-height: 1.15; letter-spacing: -0.02em; color: #ffffff;">Let's make something bold.</h1>
                                                </td>
                                                <td width="60" valign="top" align="right">
                                                    <div style="width: 52px; height: 52px; border-radius: 50%; background-color: #fa2837; color: #ffffff; font-size: 18px; font-weight: 700; line-height: 52px; text-align: center;">${escapeHtml(initials)}</div>
                                                </td>
                                            </tr>
                                        </table>
                                        <p style="margin: 22px 0 0; font-size: 14px; line-height: 1.7; color: #bdbab4;">${escapeHtml(values.name)} just reached out through the Astrovia website. Their project details are below.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="email-px" style="padding: 28px 36px 0;">
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top: 1px solid #eceae5;">
                                            ${detailRows.join("")}
                                            ${phoneRow}
                                            ${interestsRow}
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="email-px" style="padding: 28px 36px 0;">
                                        <p style="margin: 0 0 10px; font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #9a968f;">Message</p>
                                        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td style="padding: 20px 22px; background-color: #f8f7f4; border-left: 3px solid #fa2837; border-radius: 0 10px 10px 0; font-size: 15px; line-height: 1.8; color: #34312d; white-space: pre-wrap;">${escapeHtml(values.message)}</td>
                                            </tr>
                                        </table>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="email-px" style="padding: 30px 36px 34px;">
                                        <table role="presentation" cellpadding="0" cellspacing="0">
                                            <tr>
                                                <td class="cta-cell" bgcolor="#fa2837" style="border-radius: 8px;">
                                                    <a href="mailto:${escapeHtml(values.email)}?subject=${encodeURIComponent(`Re: ${subject}`)}" style="display: inline-block; padding: 13px 22px; font-size: 14px; font-weight: 700; color: #ffffff; text-decoration: none;">Reply to ${escapeHtml(firstName)}&nbsp;&rarr;</a>
                                                </td>
                                                ${websiteButton}
                                            </tr>
                                        </table>
                                        <p style="margin: 16px 0 0; font-size: 12px; line-height: 1.6; color: #9a968f;">Replying to this email goes straight to ${escapeHtml(firstName)}.</p>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding: 22px 8px 0; text-align: center;">
                            <p style="margin: 0; font-size: 10px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #8f8b84;">Astrovia Agency</p>
                            <p style="margin: 8px 0 0; font-size: 12px; line-height: 1.7; color: #a3a09a;">
                                <a href="https://astrovia.agency" style="color: #6f6b65; text-decoration: none;" target="_blank" rel="noopener noreferrer">astrovia.agency</a>
                                &nbsp;&middot;&nbsp; Sent from the contact form
                                <br />
                                ${escapeHtml(submittedAt)}
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>`;

    const textLines = [
        "NEW PROJECT INQUIRY",
        "===================",
        "",
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        ...(values.phone ? [`Phone: ${values.phone}`] : []),
        ...(values.company ? [`Company: ${values.company}`] : []),
        ...(values.website ? [`Website: ${values.website}`] : []),
        ...(values.interests.length
            ? [`Interests: ${values.interests.join(", ")}`]
            : []),
        `Budget: ${values.budget}`,
        ...(values.exact ? [`Exact budget: ${values.exact}`] : []),
        ...(values.timeline ? [`Timeline: ${values.timeline}`] : []),
        "",
        "MESSAGE",
        "-------",
        values.message,
        "",
        `Reply directly to this email to reach ${values.name}.`,
        "",
        `Sent from the Astrovia website contact form on ${submittedAt}`,
        "https://astrovia.agency",
    ];

    return {
        subject,
        html,
        text: textLines.join("\n"),
    };
};
