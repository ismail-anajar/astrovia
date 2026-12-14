import { siteConfig } from "@/config/site";

export const LEGAL_UPDATED = "December 14, 2026";

export type LegalSection = {
    title: string;
    paragraphs?: string[];
    bullets?: string[];
};

export type LegalDocument = {
    path: string;
    title: string;
    description: string;
    intro: string;
    updated: string;
    sections: LegalSection[];
};

const { email, telephone, location, name, url } = siteConfig;
const host = url.replace(/^https?:\/\//, "");

export const PRIVACY_POLICY: LegalDocument = {
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
        "How Astrovia Agency collects, uses, stores, and protects personal information when you visit our website or contact us about a project.",
    intro:
        `This Privacy Policy explains how ${name} ("Astrovia", "we", "us", or "our") collects, uses, and protects personal information when you visit ${host}, submit an inquiry, or work with us.`,
    updated: LEGAL_UPDATED,
    sections: [
        {
            title: "1. Information you provide to us",
            paragraphs: [
                "When you use our contact form, send us an email, call us, or discuss a project with us, we may collect:",
            ],
            bullets: [
                "Contact details such as your name, email address, company name, and website.",
                "Project details such as the services you are interested in, your budget range, timeline, and your message.",
                "Any other information you choose to share with us during our conversations or in project documents.",
            ],
        },
        {
            title: "2. Information collected automatically",
            paragraphs: [
                "When you browse the website, our hosting infrastructure may record basic technical information such as your IP address, browser type, device type, referring page, and the pages you visit. We use this information in aggregate to keep the site secure, prevent abuse, and understand which pages are useful.",
                "Our contact form also stores a one-way hash of your IP address for rate limiting and spam prevention. We do not use advertising trackers or sell data to third parties.",
            ],
        },
        {
            title: "3. How we use your information",
            bullets: [
                "To respond to your inquiry and prepare proposals or estimates.",
                "To deliver, manage, and support the services you engage us for.",
                "To send project updates, invoices, and service-related messages.",
                "To protect the website, prevent spam and fraud, and maintain security.",
                "To understand website usage and improve our content and services.",
                "To comply with legal, tax, and accounting obligations.",
            ],
        },
        {
            title: "4. Legal bases for processing",
            paragraphs: [
                "If you are located in the European Economic Area, the United Kingdom, or Switzerland, we process personal information on the following legal bases: performing a contract or taking steps at your request before entering a contract; our legitimate interests in running and improving our business and securing our website; your consent where required; and compliance with legal obligations.",
            ],
        },
        {
            title: "5. How we share information",
            paragraphs: [
                "We share personal information only with service providers that help us operate the website and deliver our services, and only as needed for them to perform their tasks. These include hosting and analytics providers, our database provider, our email delivery provider, and our file storage provider. They are required to protect the information they process on our behalf.",
                "We may also disclose information when required by law, to protect our rights or safety, or as part of a merger, acquisition, or sale of assets. We do not sell personal information.",
            ],
        },
        {
            title: "6. International transfers",
            paragraphs: [
                "We are based in the United States and work with clients and service providers in other countries. Your information may be processed in countries other than your own. Where required, we use appropriate safeguards such as standard contractual clauses to protect transferred data.",
            ],
        },
        {
            title: "7. Data retention",
            paragraphs: [
                "We keep inquiry information for as long as needed to respond, evaluate a potential project, and maintain business records. If we start working together, we retain project and billing records for the duration of the relationship and for as long as required by law. After that, we delete or anonymize the information.",
            ],
        },
        {
            title: "8. Security",
            paragraphs: [
                "We use reasonable technical and organizational measures to protect personal information, including encrypted connections, access controls, and restricted admin access. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
            ],
        },
        {
            title: "9. Your rights",
            paragraphs: [
                "Depending on where you live, you may have the right to:",
            ],
            bullets: [
                "Access the personal information we hold about you and request a copy.",
                "Correct inaccurate or incomplete information.",
                "Request deletion of your information or restriction of processing.",
                "Object to processing based on legitimate interests.",
                "Request portability of information you provided to us.",
                "Withdraw consent at any time where processing is based on consent.",
                "Lodge a complaint with your local data protection authority.",
            ],
        },
        {
            title: "10. Cookies and similar technologies",
            paragraphs: [
                "We use only a small number of essential cookies for the admin area of the website, and we use privacy-friendly, cookieless analytics. For details, see our Cookie Policy.",
            ],
        },
        {
            title: "11. Children's privacy",
            paragraphs: [
                "Our website and services are intended for businesses and are not directed to children under 16. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it.",
            ],
        },
        {
            title: "12. Third-party links",
            paragraphs: [
                "Our website may link to third-party sites and tools. We are not responsible for their privacy practices, and we encourage you to review their policies before sharing information with them.",
            ],
        },
        {
            title: "13. Changes to this policy",
            paragraphs: [
                "We may update this Privacy Policy from time to time. When we do, we will revise the date at the top of this page. If the changes are significant, we may also notify you by other appropriate means.",
            ],
        },
        {
            title: "14. Contact us",
            paragraphs: [
                `If you have questions about this Privacy Policy or want to exercise your rights, contact us at ${email}${telephone ? ` or ${telephone}` : ""}. ${name} is based in ${location}.`,
            ],
        },
    ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
    path: "/terms-of-service",
    title: "Terms of Service",
    description:
        "The terms that govern your use of the Astrovia Agency website and the services we provide to clients.",
    intro:
        `These Terms of Service ("Terms") govern your use of ${host} and the services provided by ${name} ("Astrovia", "we", "us", or "our"). By using this website or engaging our services, you agree to these Terms.`,
    updated: LEGAL_UPDATED,
    sections: [
        {
            title: "1. Scope",
            paragraphs: [
                "These Terms apply to your use of the website and to general information about our services. When we work together on a project, the proposal, statement of work, or written agreement we sign with you will set out the specific deliverables, fees, and timeline. If there is a conflict, the signed project agreement prevails over these Terms.",
            ],
        },
        {
            title: "2. Use of the website",
            paragraphs: [
                "We aim to keep the website accurate and available, but we provide it on an \"as is\" and \"as available\" basis. Content is for general information and may change without notice. You agree not to misuse the website, attempt to access restricted areas, interfere with its operation, or use it for unlawful purposes.",
            ],
        },
        {
            title: "3. Proposals and agreements",
            paragraphs: [
                "Proposals and estimates are based on the information you provide and are valid for 30 days unless stated otherwise. Work begins once you accept the proposal in writing and pay any deposit it requires. Changes to scope, deliverables, or deadlines are documented in writing before the work is carried out.",
            ],
        },
        {
            title: "4. Fees and payment",
            paragraphs: [
                "Fees, payment schedule, and any deposit are set out in your proposal. Unless stated otherwise, invoices are due within the period shown on the invoice, and work may be paused if payment is overdue. Fees do not include applicable taxes or third-party costs such as hosting, licenses, stock assets, or fonts, which are billed separately or paid directly by you.",
            ],
        },
        {
            title: "5. Client responsibilities",
            bullets: [
                "Provide accurate project information, feedback, and approvals in a timely manner.",
                "Supply content, brand assets, access credentials, and materials needed for the project.",
                "Confirm that any materials you provide are owned by you or properly licensed for the intended use.",
                "Designate a decision-maker who can approve deliverables on your behalf.",
            ],
        },
        {
            title: "6. Revisions and scope changes",
            paragraphs: [
                "Each proposal includes a set number of revision rounds. Additional revisions or new requests outside the agreed scope may be billed at our standard rates or covered by a new agreement. We will confirm any extra cost with you before proceeding.",
            ],
        },
        {
            title: "7. Timelines",
            paragraphs: [
                "Timelines in proposals are estimates based on the agreed scope and on timely feedback from you. Delays caused by late feedback, missing materials, or third-party dependencies may shift delivery dates.",
            ],
        },
        {
            title: "8. Intellectual property",
            paragraphs: [
                "Once the agreed fees for a project are paid in full, you own the final deliverables created specifically for you, as described in your proposal. We retain ownership of our pre-existing tools, processes, templates, and know-how, and we may reuse general design and development techniques that do not contain your confidential information.",
                "Third-party assets such as fonts, stock imagery, plugins, or software remain subject to their own licenses. Materials you provide remain yours.",
            ],
        },
        {
            title: "9. Portfolio and marketing use",
            paragraphs: [
                "Unless your proposal or a signed agreement says otherwise, we may showcase the work we created for you in our portfolio, website, and social media, and describe our role in the project. If you need confidentiality, let us know and we will agree on appropriate limits in writing.",
            ],
        },
        {
            title: "10. Third-party services",
            paragraphs: [
                "Projects often rely on third-party services such as hosting providers, domain registrars, content management tools, analytics, and software subscriptions. We are not responsible for outages, price changes, policy changes, or data practices of third-party providers, and their terms apply to your use of those services.",
            ],
        },
        {
            title: "11. Confidentiality",
            paragraphs: [
                "Each party may receive confidential information from the other. Both parties agree to use it only for the project, protect it with reasonable care, and not disclose it to others except as needed to perform the project or as required by law. This obligation continues after the project ends.",
            ],
        },
        {
            title: "12. Warranties and disclaimers",
            paragraphs: [
                "We will perform our services with reasonable skill and care. Except as expressly stated in a project agreement, the website and our deliverables are provided without warranties of any kind, whether express or implied, including warranties of merchantability, fitness for a particular purpose, and non-infringement. We do not guarantee specific business results, traffic, rankings, or revenue.",
            ],
        },
        {
            title: "13. Limitation of liability",
            paragraphs: [
                "To the fullest extent permitted by law, neither party is liable for indirect, incidental, special, consequential, or punitive damages, or for lost profits, revenue, data, or goodwill. Our total liability for any claim relating to a project is limited to the fees you paid us for the services that gave rise to the claim.",
            ],
        },
        {
            title: "14. Termination",
            paragraphs: [
                "Either party may end a project by giving written notice. You agree to pay for work completed and expenses incurred up to the termination date. Sections that by their nature should continue, including intellectual property, confidentiality, and limitation of liability, survive termination.",
            ],
        },
        {
            title: "15. Governing law and disputes",
            paragraphs: [
                "These Terms are governed by the laws of the United States, without regard to conflict-of-law rules. Before starting formal proceedings, both parties agree to try to resolve any dispute in good faith through direct discussion. Any unresolved dispute will be brought in the competent courts where Astrovia is established.",
            ],
        },
        {
            title: "16. Changes to these Terms",
            paragraphs: [
                "We may update these Terms from time to time. The revised version will be posted on this page with a new date. Continued use of the website after changes are posted means you accept the updated Terms.",
            ],
        },
        {
            title: "17. Contact us",
            paragraphs: [
                `If you have questions about these Terms, contact us at ${email}${telephone ? ` or ${telephone}` : ""}. ${name} is based in ${location}.`,
            ],
        },
    ],
};

export const COOKIE_POLICY: LegalDocument = {
    path: "/cookie-policy",
    title: "Cookie Policy",
    description:
        "Which cookies the Astrovia Agency website uses, why they are needed, and how you can control them.",
    intro:
        `This Cookie Policy explains how ${name} uses cookies and similar technologies on ${host} and how you can control them.`,
    updated: LEGAL_UPDATED,
    sections: [
        {
            title: "1. What are cookies?",
            paragraphs: [
                "Cookies are small text files stored on your device by a website. They help websites remember information between page loads, such as whether an administrator is signed in. Similar technologies, such as local storage, work in a comparable way.",
            ],
        },
        {
            title: "2. Cookies we use",
            paragraphs: [
                "The public website does not use advertising or tracking cookies. We only set a small number of essential cookies when someone uses the admin area:",
            ],
            bullets: [
                "astrovia_admin_session — essential cookie used to keep an administrator signed in. It is httpOnly and expires after 7 days or when you sign out.",
                "astrovia_admin_login — essential temporary cookie used during the two-step admin sign-in process while a login code is being verified.",
                "sidebar_state — functional cookie that remembers whether the admin sidebar is open or collapsed, for up to 7 days.",
            ],
        },
        {
            title: "3. Analytics",
            paragraphs: [
                "We use Vercel Analytics to understand aggregate website traffic, such as page views and referring sources. It is designed to be privacy-friendly and cookieless, and it does not build a profile of you across websites.",
            ],
        },
        {
            title: "4. Third-party and advertising cookies",
            paragraphs: [
                "We do not use third-party advertising cookies, social media pixels, or remarketing tags on this website. If we embed third-party content such as video or maps in the future, those providers may set their own cookies under their policies.",
            ],
        },
        {
            title: "5. Managing cookies",
            paragraphs: [
                "You can block or delete cookies through your browser settings. Most browsers let you view stored cookies, delete them individually, or block them for specific sites. Blocking essential cookies will prevent the admin login from working, and clearing cookies will sign you out of the admin area.",
            ],
        },
        {
            title: "6. Changes to this policy",
            paragraphs: [
                "We may update this Cookie Policy when our use of cookies changes. The date at the top of this page shows when it was last revised.",
            ],
        },
        {
            title: "7. Contact us",
            paragraphs: [
                `If you have questions about how we use cookies, contact us at ${email}${telephone ? ` or ${telephone}` : ""}. ${name} is based in ${location}.`,
            ],
        },
    ],
};

export const LEGAL_DOCUMENTS = [
    PRIVACY_POLICY,
    TERMS_OF_SERVICE,
    COOKIE_POLICY,
];

export function getRelatedLegalDocuments(path: string): LegalDocument[] {
    return LEGAL_DOCUMENTS.filter((document) => document.path !== path);
}
