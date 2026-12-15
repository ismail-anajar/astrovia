import LegalPage from "@/components/legal/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { PRIVACY_POLICY, getRelatedLegalDocuments } from "@/data/legal-data";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Privacy Policy",
    description: PRIVACY_POLICY.description,
    path: PRIVACY_POLICY.path,
});

const structuredData = [
    webPageSchema({
        name: "Astrovia Agency Privacy Policy",
        description: PRIVACY_POLICY.description,
        path: PRIVACY_POLICY.path,
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: PRIVACY_POLICY.path },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <LegalPage
                document={PRIVACY_POLICY}
                related={getRelatedLegalDocuments(PRIVACY_POLICY.path)}
            />
            <PageAnimations />
        </main>
    );
};

export default page;
