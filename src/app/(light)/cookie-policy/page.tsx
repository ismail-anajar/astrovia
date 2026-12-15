import LegalPage from "@/components/legal/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { COOKIE_POLICY, getRelatedLegalDocuments } from "@/data/legal-data";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Cookie Policy",
    description: COOKIE_POLICY.description,
    path: COOKIE_POLICY.path,
});

const structuredData = [
    webPageSchema({
        name: "Astrovia Agency Cookie Policy",
        description: COOKIE_POLICY.description,
        path: COOKIE_POLICY.path,
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Cookie Policy", path: COOKIE_POLICY.path },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <LegalPage
                document={COOKIE_POLICY}
                related={getRelatedLegalDocuments(COOKIE_POLICY.path)}
            />
            <PageAnimations />
        </main>
    );
};

export default page;
