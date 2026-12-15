import type { Metadata } from "next";
import { Inter, Jost } from "next/font/google";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

import SiteShell from "@/components/layout/SiteShell";
import PageAnimations from "@/components/shared/animation/PageAnimations";
import BrandingStudioFooter from "@/layouts/footers/BrandingStudioFooter";
import { pageMetadata } from "@/lib/seo";

import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: false,
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = pageMetadata({
  title: "Page Not Found",
  description: "The page you are looking for could not be found.",
  path: "/404",
  noIndex: true,
});

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jost.variable}`}>
        <SiteShell>
          <div className="tp-error-area pt-190 pb-120">
            <div className="container">
              <div className="row">
                <div className="col-xl-12">
                  <div className="tp-error-wrapper text-center">
                    <h1 className="tp-error-title">Oops!</h1>
                    <Image
                      className="img-fluid"
                      width={866}
                      height={340}
                      src="/assets/img/error/error.png"
                      alt="Page not found illustration"
                    />
                    <div className="tp-error-content">
                      <h2 className="tp-error-title-sm">
                        Something went wrong...
                      </h2>
                      <p>Sorry, we {`couldn't`} find your page.</p>
                      <Link className="tp-btn" href="/">
                        Back to Home
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <BrandingStudioFooter />
          <PageAnimations />
        </SiteShell>
      </body>
    </html>
  );
}
