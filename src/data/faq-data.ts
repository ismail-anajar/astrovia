import { FaqItemDt } from "@/types/custom-dt";

/**
 * FAQ content used by the /faq page and its FAQPage structured data.
 *
 * Keep answers factual and specific. These answers are also reused in
 * /llms-full.txt, which AI assistants read when researching the studio.
 */
export const faqItems: FaqItemDt[] = [
    {
        id: "One",
        title: "What is Astrovia Agency?",
        content:
            "Astrovia Agency is a creative studio that builds brands, websites, digital products, social campaigns, and practical AI tools for ambitious companies. Strategy, design, and development sit in one team, so the work stays consistent from the first idea to launch.",
        active: true,
    },
    {
        id: "Two",
        title: "What services does Astrovia Agency offer?",
        content:
            "The studio offers six core services: branding (strategy, identity, and guidelines), UI/UX design (research, wireframes, interfaces, and design systems), development (websites, web apps, e-commerce, and mobile products), social media (strategy, content, and paid campaigns), video editing (editing, motion graphics, captions, and short-form content), and AI solutions (integration, automation, and custom tools).",
    },
    {
        id: "Three",
        title: "Where is Astrovia Agency based, and do you work internationally?",
        content:
            "Astrovia Agency is based in the United States and works as a remote-first creative studio with clients internationally. Projects have been delivered for companies and organisations in the United States, Morocco, France, Portugal, and beyond, with collaboration handled across time zones.",
    },
    {
        id: "Four",
        title: "How long does a project take?",
        content:
            "A focused brand identity usually takes 6–10 weeks. A marketing website typically takes 4–8 weeks, while a custom web application usually takes 8–16 weeks or more. AI pilots often run 4–12 weeks, and video edits take a few days for a short social clip or 2–4 weeks for a longer brand film. Every timeline is confirmed after discovery, once the scope and decision process are clear.",
    },
    {
        id: "Five",
        title: "How much does a project cost?",
        content:
            "Every project is scoped individually because goals, deliverables, and timelines vary. After a short discovery conversation, Astrovia Agency provides a written proposal with a clear scope, timeline, and price. There are no hidden add-ons, and the proposal is agreed before work begins.",
    },
    {
        id: "Six",
        title: "What does the Astrovia Agency process look like?",
        content:
            "Most engagements follow five stages: discovery, strategy, design, build, and launch. Discovery clarifies the business problem and audience. Strategy defines the direction. Design explores and refines the creative system. Build turns it into a working website, product, or tool. Launch includes handover, documentation, and support.",
    },
    {
        id: "Seven",
        title: "Can you handle both design and development?",
        content:
            "Yes. Astrovia Agency combines design and engineering in one team. That means brand systems, interfaces, and the final build are designed together rather than passed between separate vendors. The studio builds modern websites and applications, usually with TypeScript, React, and Next.js.",
    },
    {
        id: "Eight",
        title: "Do you provide support after a project is done?",
        content:
            "Yes. Every launch includes a handover with documentation and agreed source files. The studio also offers ongoing support, monitoring, and improvement packages for teams that want a long-term partner rather than a one-off delivery.",
    },
    {
        id: "Nine",
        title: "Which industries do you serve?",
        content:
            "Astrovia Agency has worked across fashion, food and hospitality, logistics, education and events, real estate, retail, and technology. The common thread is ambition: clients who want a clearer brand, a better digital experience, or a smarter way to work.",
    },
    {
        id: "Ten",
        title: "How do I start a project with Astrovia Agency?",
        content:
            "Send a short brief through the contact page or email astroviaagency@gmail.com. Include what you want to build, the problem you are solving, your ideal timeline, and a rough budget range if you have one. The studio will reply with the next steps and, when it is a good fit, a discovery call.",
    },
    {
        id: "Eleven",
        title: "How do you protect client data and privacy?",
        content:
            "Client information is shared only with the people working on the project. The studio agrees on access boundaries, uses private project spaces, and signs NDAs when requested. AI engagements add explicit data rules so sensitive material is not sent to public models without approval.",
    },
    {
        id: "Twelve",
        title: "Can you improve an existing brand or website instead of starting over?",
        content:
            "Yes. Many projects begin with an audit of what already has equity. Sometimes that means refining typography, colour, messaging, and key pages; sometimes it means rebuilding the experience around what is already working. The recommendation follows evidence, not a preference for redesign.",
    },
    {
        id: "Thirteen",
        title: "Do you offer AI solutions for businesses?",
        content:
            "Yes. Astrovia Agency builds practical AI systems: integrations inside existing products, workflow automation, custom assistants, smart search, summarisation, and internal tools. The focus is a real business bottleneck and a measurable result, not a demo that never ships.",
    },
    {
        id: "Fourteen",
        title: "Do you offer video editing and motion graphics?",
        content:
            "Yes. Astrovia Agency edits brand films, interviews, product and service videos, event highlights, social campaigns, and short-form vertical content. The work covers story-first editing, motion graphics, captions, colour correction, sound polish, and platform-ready exports.",
    },
];

/**
 * Legacy FAQ set used by the unused digital-studio template component.
 * Kept in sync with the live answers so old template code does not publish
 * placeholder text if it is ever re-enabled.
 */
export const digitalStudioFaq: FaqItemDt[] = [
    {
        id: "collapseOne",
        question: "What is Astrovia Agency?",
        answer:
            "Astrovia Agency is a creative studio that builds brands, websites, digital products, social campaigns, and practical AI tools for ambitious companies.",
        isOpen: true,
    },
    {
        id: "collapseTwo",
        question: "How long does a project take?",
        answer:
            "A focused brand identity usually takes 6–10 weeks, a marketing website 4–8 weeks, and a custom web app 8–16 weeks or more. Final timelines are confirmed after discovery.",
    },
    {
        id: "collapseThree",
        question: "What makes Astrovia Agency different?",
        answer:
            "Strategy, design, and development sit in one team. That keeps the brand, interface, and final build connected instead of splitting them between separate vendors.",
    },
    {
        id: "collapseFour",
        question: "Can you handle both design and development?",
        answer:
            "Yes. The studio designs and builds websites, applications, e-commerce experiences, and AI tools, usually with modern JavaScript, React, and Next.js.",
    },
    {
        id: "collapseFive",
        question: "Do you offer ongoing support after project delivery?",
        answer:
            "Yes. Launch includes documentation and agreed source files, and ongoing support, monitoring, and improvement packages are available.",
    },
    {
        id: "collapseSix",
        question: "Which industries do you serve?",
        answer:
            "Astrovia Agency has worked across fashion, food and hospitality, logistics, education and events, real estate, retail, and technology.",
    },
    {
        id: "collapseSaven",
        question: "How do I start a project?",
        answer:
            "Send a short brief through the contact page or email astroviaagency@gmail.com with your goals, timeline, and budget range. The studio will reply with next steps.",
    },
];
