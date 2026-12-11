import { PortfolioProject, PortfolioProjectImage } from "@/types/portfolio-project-dt";

const image = (
    src: string,
    width: number,
    height: number,
    alt: string,
    caption?: string
): PortfolioProjectImage => ({ src, width, height, alt, caption });

const portfolioProjects: PortfolioProject[] = [
    {
        slug: "bmd",
        title: "BMD",
        client: "BMD (Black Man Delivery)",
        category: "Brand Identity + Naming",
        filters: ["branding"],
        year: "2024",
        location: "United States",
        accent: "#ff3b3b",
        summary:
            "A bold identity for Black Man Delivery, a US logistics company built on speed, reliability, and a human touch.",
        description: [
            "BMD came to the studio with a clear operational promise: quick service, assured trust. The brand needed to express that promise before a single parcel was opened.",
            "We developed the name, strategy, and visual identity around three values: boldness, modernity, and dependability. A cube mark with speed lines became the centre of the system, turning the delivery box into a memorable brand asset.",
            "Signal red, black, and grey carry the identity across vans, uniforms, packaging, stationery, social templates, and out-of-home media. Manrope keeps the tone precise and contemporary, while the repeated mark gives every surface a recognisable rhythm.",
        ],
        services: ["Brand Strategy", "Naming", "Visual Identity", "Art Direction", "Brand Guidelines"],
        deliverables: [
            "Logo suite",
            "Colour & typography",
            "Vehicle livery",
            "Packaging",
            "Stationery",
            "Social templates",
            "Out-of-home campaign",
        ],
        cover: image(
            "/assets/img/portfolio/BMD/Cover/BMD Cover-01.jpg",
            5450,
            3200,
            "BMD branded delivery van in motion"
        ),
        gallery: [
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-01.jpg",
                8000,
                4500,
                "BMD delivery van wrapped in the new identity",
                "Fleet livery in motion"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-02.jpg",
                8000,
                4500,
                "The BMD brand project overview",
                "The brief: boldness, modernity, dependability"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-03.jpg",
                8000,
                4500,
                "BMD brand values presented with a courier portrait",
                "Brand strategy and values"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-04.jpg",
                8000,
                4500,
                "BMD primary logo lockup",
                "Primary logo lockup"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-05.jpg",
                8000,
                4500,
                "BMD logo in white on signal red",
                "Logo suite in signal red"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-06.jpg",
                8000,
                4500,
                "BMD logo variations on a dark background",
                "Light and dark logo variations"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-07.jpg",
                8000,
                4500,
                "Hand-drawn BMD logo sketch on grid paper",
                "Logo sketch and construction"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-08.jpg",
                8000,
                4500,
                "The BMD mark built from a fast box and the letters B, M, and D",
                "Mark construction: fast box + BMD"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-10.jpg",
                8000,
                4500,
                "Manrope typography specimen used by BMD",
                "Typography: Manrope"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-11.jpg",
                8000,
                4500,
                "BMD logo lockups for red, white, and dark backgrounds",
                "Flexible logo lockups"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-12.jpg",
                8000,
                4500,
                "BMD stationery system with cards, folders, and letterheads",
                "Stationery system"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-13.jpg",
                8000,
                4500,
                "BMD vehicle graphics and business cards",
                "Vehicle graphics and print"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-14.jpg",
                8000,
                4500,
                "BMD branded drinkware for the delivery team",
                "Team drinkware"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-15.jpg",
                8000,
                4500,
                "BMD social media announcement templates",
                "Social announcement templates"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-16.jpg",
                8000,
                4500,
                "BMD desktop browser and mobile app icon",
                "Digital touchpoints"
            ),
            image(
                "/assets/img/portfolio/BMD/Project/BMD-Brand-17.jpg",
                8000,
                4500,
                "BMD out-of-home campaign billboard",
                "Out-of-home campaign"
            ),
        ],
    },
    {
        slug: "grandezza",
        title: "Grandezza",
        client: "Grandezza",
        category: "Brand Identity",
        filters: ["branding"],
        year: "2025",
        location: "Morocco",
        accent: "#31458f",
        summary:
            "A contemporary menswear identity for Grandezza, pairing old-world tailoring cues with a clean, confident digital presence.",
        description: [
            "Grandezza is a fashion label built around one idea: khlik unique — stay unique. The identity needed to feel premium without becoming distant, rooted in Moroccan retail yet ready for a wider audience.",
            "A crowned G monogram, Black Rock serif, and a palette of Royal Horizon blue, Silver Mist, and Midnight Void create a wardrobe of brand elements. The system moves from storefront and product tags to social campaigns and the online store.",
            "The result is a coherent fashion world where every touchpoint — from a label inside a shirt to a launch post — feels unmistakably Grandezza.",
        ],
        services: ["Brand Identity", "Art Direction", "Packaging", "Retail Design", "Social Media Design"],
        deliverables: [
            "Logo & monogram",
            "Typography system",
            "Colour palette",
            "Store signage",
            "Garment tags",
            "Social templates",
            "E-commerce art direction",
        ],
        cover: image(
            "/assets/img/portfolio/Grandezza/Cover/Brandezza-Cover 1.jpg",
            5460,
            3652,
            "Grandezza shirt label on a blue shirt"
        ),
        gallery: [
            image(
                "/assets/img/portfolio/Grandezza/Project/Artboard 1.jpg",
                2080,
                1640,
                "Grandezza storefront with illuminated signage",
                "Retail identity and storefront"
            ),
            image(
                "/assets/img/portfolio/Grandezza/Project/Artboard 2.jpg",
                2080,
                3586,
                "Grandezza brand board with typography, tags, and colour palette",
                "Brand system: monogram, type, tags, palette"
            ),
            image(
                "/assets/img/portfolio/Grandezza/Project/Artboard 3.jpg",
                2080,
                3583,
                "Grandezza billboard, cap, business card, and website applications",
                "Retail and digital touchpoints"
            ),
            image(
                "/assets/img/portfolio/Grandezza/Project/Artboard 4.jpg",
                2080,
                4379,
                "Grandezza social media campaign templates",
                "Social campaign templates"
            ),
        ],
    },
    {
        slug: "la-blanche-traiteur",
        title: "La Blanche",
        client: "La Blanche Traiteur",
        category: "Brand Identity / Packaging",
        filters: ["branding"],
        year: "2025",
        location: "France",
        accent: "#c9a24a",
        summary:
            "A refined identity for La Blanche Traiteur, a luxury catering house where French culinary tradition meets contemporary elegance.",
        description: [
            "La Blanche translates as “the white one” — a name that suggests purity, refinement, and a blank canvas for culinary artistry. The identity had to feel equally at home on a plated dinner, a takeaway bag, and an invitation.",
            "We designed a bespoke LB monogram framed by a delicate oval, with a hand-drawn rose nodding to the brand's floral, celebratory spirit. Deep navy and warm gold create an instant sense of occasion, while serif typography adds a timeless, editorial voice.",
            "The system was rolled out across packaging, event stationery, menus, branded tape, and a full suite of printed collateral — each piece designed to make the moment feel considered.",
        ],
        services: ["Brand Identity", "Packaging Design", "Print & Editorial", "Event Collateral", "Art Direction"],
        deliverables: [
            "Monogram & wordmark",
            "Colour palette",
            "Packaging suite",
            "Invitations",
            "Menus",
            "Correspondence",
            "Brand guidelines",
        ],
        cover: image(
            "/assets/img/portfolio/La balnche Traiteur/Cover/La Blanche Cover.jpg",
            4000,
            3000,
            "La Blanche place setting with branded napkin and plate"
        ),
        gallery: [
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-01.jpg",
                5692,
                3201,
                "La Blanche primary logo on deep navy",
                "Primary logo"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-02.jpg",
                5692,
                3201,
                "La Blanche light logo lockup",
                "Light logo lockup"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-03.jpg",
                5692,
                3201,
                "La Blanche brand overview page",
                "Brand overview"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-06.jpg",
                5692,
                3201,
                "La Blanche monogram construction and meaning",
                "Monogram construction: L, B, rose, frame"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-07.jpg",
                5692,
                3201,
                "La Blanche wordmark spacing study",
                "Wordmark study"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-11.jpg",
                5692,
                3201,
                "La Blanche invitation card on a plate",
                "Invitation to Elegance"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-12.jpg",
                5692,
                3201,
                "La Blanche coffee cup and takeaway bag",
                "Coffee cup and takeaway bag"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-13.jpg",
                5692,
                3201,
                "La Blanche rigid gift box with patterned interior",
                "Rigid gift box"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-14.jpg",
                5692,
                3201,
                "La Blanche branded tape, stickers, and wrapping paper",
                "Branded tape, stickers, and wrap"
            ),
            image(
                "/assets/img/portfolio/La balnche Traiteur/Project/La blanche Traiteur-Brand Identity-15.jpg",
                5692,
                3201,
                "La Blanche correspondence suite and compliment slip",
                "Correspondence suite"
            ),
        ],
    },
    {
        slug: "tedx-uic-2024",
        title: "TEDx UIC",
        client: "TEDxUIC",
        category: "Event Identity",
        filters: ["social-media", "video-editing"],
        year: "2024",
        location: "Casablanca, Morocco",
        accent: "#ed1c24",
        summary:
            "A high-energy event identity and campaign system for TEDxUIC 2024, built around the theme Inspiring Growth & Achievement.",
        description: [
            "TEDxUIC needed a visual language that could work at stage scale and in the palm of a hand. The 2024 edition, themed Inspiring Growth & Achievement, brought together speakers, students, and the wider Casablanca community.",
            "We combined the TEDxUIC mark with a bold red-and-black palette, a fragmented X pattern, and a grid system that could flex from social posts to printed tickets, lanyards, and the stage backdrop.",
            "Speaker portraits became the campaign's most human asset, framed by the X motif and paired with clear, type-led layouts. The result was a recognisable event world that felt as energetic online as it did in the room.",
        ],
        services: ["Event Identity", "Art Direction", "Campaign Design", "Environmental Design", "Print & Merchandise"],
        deliverables: [
            "Logo system",
            "Campaign key visuals",
            "Speaker cards",
            "Stage graphics",
            "Tickets & lanyards",
            "Social templates",
            "Roll-up banners",
        ],
        cover: image(
            "/assets/img/portfolio/Ted X UIC/Cover/Ted X UIC Cover.jpg",
            6120,
            4590,
            "TEDxUIC 2024 stage and speaker wall"
        ),
        gallery: [
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-02.jpg",
                4140,
                4693,
                "TEDxUIC logo system and visual language",
                "Logo system and visual language"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-03.jpg",
                4140,
                6986,
                "TEDxUIC logo in venue, merchandise, and stage contexts",
                "Identity in context"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-05.jpg",
                4141,
                2329,
                "TEDxUIC speaker announcement cards",
                "Speaker announcement cards"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-06.jpg",
                4141,
                2329,
                "TEDxUIC social campaign and ticket promotion",
                "Social campaign and ticket promotion"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-04.jpg",
                4140,
                9314,
                "TEDxUIC tickets, lanyards, cups, and roll-up banners",
                "Event collateral and merchandise"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+-07.jpg",
                4141,
                2329,
                "TEDxUIC stage design for Inspiring Growth & Achievement",
                "Stage design"
            ),
            image(
                "/assets/img/portfolio/Ted X UIC/Project/Ted X UIC-Behance+_Artboard 0.jpg",
                4140,
                2330,
                "TEDxUIC identity on the main venue screen",
                "Venue screen"
            ),
        ],
    },
    {
        slug: "xcopy",
        title: "Xcopy",
        client: "Xcopy",
        category: "Web Design & E-commerce",
        filters: ["ui-ux-design", "development"],
        year: "2022",
        location: "Morocco",
        accent: "#0d4fbf",
        summary:
            "A product-first e-commerce experience for Xcopy, Morocco's largest photocopier retailer — clear, fast, and built to convert.",
        description: [
            "Xcopy sells, rents, and services photocopiers and printers from brands such as Xerox. The brief was simple: make the catalogue easy to browse and make it effortless for a customer to take the next step.",
            "We designed a clean, blue-and-white interface that puts product discovery first. Category and colour-capacity filters, a structured product grid, clear specification blocks, and visible calls to action guide visitors through the range without friction.",
            "The site also tells Xcopy's story through an about page, service overview, customer testimonials, and company credentials — turning a large product catalogue into a credible, approachable brand experience in French.",
        ],
        services: ["UX Design", "UI Design", "Web Design", "E-commerce", "Front-end Development"],
        deliverables: [
            "Sitemap & user flows",
            "Responsive UI",
            "Product catalogue",
            "Filtering system",
            "About & service pages",
            "Contact flow",
        ],
        cover: image(
            "/assets/img/portfolio/Xcopy/Cover/Xcopy Cover.jpg",
            7386,
            4590,
            "Xcopy website shown on a laptop"
        ),
        gallery: [
            image(
                "/assets/img/portfolio/Xcopy/Project/Xcopy-Website behance-01.jpg",
                8000,
                4500,
                "Xcopy homepage on a laptop",
                "Homepage on desktop"
            ),
            image(
                "/assets/img/portfolio/Xcopy/Project/Xcopy-Website behance-02.jpg",
                8000,
                4500,
                "Xcopy homepage, about page, and product sections",
                "Homepage, about, and products"
            ),
            image(
                "/assets/img/portfolio/Xcopy/Project/Xcopy-Website behance-03.jpg",
                8000,
                26546,
                "Xcopy website long-form desktop layout",
                "Product catalogue with category filters"
            ),
            image(
                "/assets/img/portfolio/Xcopy/Project/Xcopy-Website behance-04.jpg",
                8000,
                14505,
                "Xcopy product listing and filtering interface",
                "Product listing and responsive UI"
            ),
        ],
    },
];

export const getPortfolioProject = (slug: string) =>
    portfolioProjects.find((project) => project.slug === slug);

export const getNextPortfolioProject = (slug: string) => {
    const index = portfolioProjects.findIndex((project) => project.slug === slug);
    return portfolioProjects[(index + 1) % portfolioProjects.length];
};

export default portfolioProjects;
