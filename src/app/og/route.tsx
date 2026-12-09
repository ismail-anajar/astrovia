import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

const services = [
    "Branding",
    "UI/UX",
    "Development",
    "Social Media",
    "Video Editing",
    "AI Solutions",
];

export function GET() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "#0b0b0b",
                    color: "#f6f4ef",
                    padding: "64px 72px",
                    fontFamily: "sans-serif",
                }}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: 24,
                        letterSpacing: 4,
                        textTransform: "uppercase",
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                        }}
                    >
                        <div
                            style={{
                                width: 18,
                                height: 18,
                                borderRadius: 999,
                                background: "#ff3b3b",
                            }}
                        />
                        {siteConfig.name}
                    </div>
                    <div style={{ display: "flex", color: "#9a9a9a" }}>
                        {siteConfig.url.replace(/^https?:\/\//, "")}
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 26,
                    }}
                >
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            fontSize: 104,
                            lineHeight: 0.92,
                            letterSpacing: -5,
                            fontWeight: 700,
                        }}
                    >
                        <span style={{ display: "flex" }}>Brands that</span>
                        <span style={{ display: "flex" }}>move.</span>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 32,
                            lineHeight: 1.3,
                            color: "#c9c6bf",
                            maxWidth: 900,
                        }}
                    >
                        Branding, web design, development, social, video, and AI
                        systems built to be remembered.
                    </div>
                </div>

                <div
                    style={{
                        display: "flex",
                        gap: 12,
                        flexWrap: "wrap",
                        fontSize: 20,
                        color: "#dad6ce",
                    }}
                >
                    {services.map((service) => (
                        <div
                            key={service}
                            style={{
                                display: "flex",
                                border: "1px solid #343434",
                                borderRadius: 999,
                                padding: "10px 20px",
                            }}
                        >
                            {service}
                        </div>
                    ))}
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
            headers: {
                "Cache-Control":
                    "public, max-age=31536000, s-maxage=31536000, immutable",
            },
        }
    );
}
