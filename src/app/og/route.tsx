/* eslint-disable @next/next/no-img-element -- ImageResponse only renders plain <img>. */
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { ImageResponse } from "next/og";

export const dynamic = "force-static";

function readPublicAsset(...segments: string[]): Buffer | null {
    try {
        return readFileSync(join(process.cwd(), "public", ...segments));
    } catch {
        return null;
    }
}

function toDataUrl(file: Buffer | null, mime: string): string | null {
    return file ? `data:${mime};base64,${file.toString("base64")}` : null;
}

const backdropSrc = toDataUrl(
    readPublicAsset("assets", "img", "og", "astrovia-digital-studio.jpg"),
    "image/jpeg",
);
const logoSrc = toDataUrl(
    readPublicAsset("assets", "img", "logo", "astrovia-logo.png"),
    "image/png",
);

export function GET() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    position: "relative",
                    overflow: "hidden",
                    background: "#08060f",
                }}
            >
                {backdropSrc ? (
                    <img
                        src={backdropSrc}
                        width={1200}
                        height={630}
                        alt=""
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                ) : null}

                {logoSrc ? (
                    <div
                        style={{
                            position: "absolute",
                            top: 56,
                            left: 64,
                            display: "flex",
                            alignItems: "center",
                            background: "#f6f4ef",
                            borderRadius: 20,
                            padding: "14px 24px",
                            boxShadow: "0 18px 44px rgba(0, 0, 0, 0.4)",
                        }}
                    >
                        <img src={logoSrc} width={160} height={47} alt="" />
                    </div>
                ) : null}
            </div>
        ),
        {
            width: 1200,
            height: 630,
            headers: {
                "Cache-Control":
                    "public, max-age=31536000, s-maxage=31536000, immutable",
            },
        },
    );
}
