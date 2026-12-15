import LegalPage from "@/components/legal/LegalPage";
import JsonLd from "@/components/seo/JsonLd";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import { TERMS_OF_SERVICE, getRelatedLegalDocuments } from "@/data/legal-data";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
    title: "Terms of Service",
    description: TERMS_OF_SERVICE.description,
    path: TERMS_OF_SERVICE.path,
});

const structuredData = [
    webPageSchema({
        name: "Astrovia Agency Terms of Service",
        description: TERMS_OF_SERVICE.description,
        path: TERMS_OF_SERVICE.path,
    }),
    breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Terms of Service", path: TERMS_OF_SERVICE.path },
    ]),
];

const page = () => {
    return (
        <main>
            <JsonLd data={structuredData} />
            <LegalPage
                document={TERMS_OF_SERVICE}
                related={getRelatedLegalDocuments(TERMS_OF_SERVICE.path)}
            />
            <PageAnimations />
        </main>
    );
};

export default page;
