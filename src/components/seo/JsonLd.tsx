import type { SchemaNode } from "@/lib/schema";

type JsonLdProps = {
    data: SchemaNode | SchemaNode[];
};

/**
 * Renders schema.org JSON-LD. The payload is generated from local, static
 * content; escaping `<` keeps a string value from closing the script tag.
 */
export default function JsonLd({ data }: JsonLdProps) {
    const payload = Array.isArray(data)
        ? { "@context": "https://schema.org", "@graph": data }
        : { "@context": "https://schema.org", ...data };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(payload).replace(/</g, "\\u003c"),
            }}
        />
    );
}
