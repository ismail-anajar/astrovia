import { ToastContainer } from "react-toastify";
import { Inter, Jost } from "next/font/google";

import "swiper/css/bundle";
import "../globals.scss";
import { Analytics } from "@vercel/analytics/next";

import { rootMetadata, rootViewport } from "@/lib/seo";
import { getSiteSettings } from "@/lib/content";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import CursorAndBackgroundProvider from "@/provider/CustomCursorProvider";
import ScrollSmoothProvider from "@/provider/ScrollSmoothProvider";
import AnimationWrapper from "@/components/shared/animation/AnimationWrapper";
import BrandingStudioFooter from "@/layouts/footers/BrandingStudioFooter";
import HeaderSearch from "@/layouts/headers/subComponents/HeaderSearch";
import BackToTop from "@/components/shared/BackToTop/BackToTop";
import PageHeader from "@/layouts/headers/PageHeader";
import AppProvider from "@/provider/AppProvider";
import Script from "next/script";

// Inter font
const inter = Inter({
  subsets: ["latin"],

  variable: "--font-inter",
  display: "swap",
  preload: false,
});

// Jost font
const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
  preload: false,
});

export const metadata = rootMetadata;
export const viewport = rootViewport;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jost.variable}`}>
        <JsonLd
          data={[
            organizationSchema(
              settings.socialLinks.map((social) => social.url),
            ),
            websiteSchema(),
          ]}
        />
        <Analytics />
        <CursorAndBackgroundProvider>
          <ScrollSmoothProvider>
            <AnimationWrapper>
              <AppProvider>
                {/* -- global component -- */}
                <div id="magic-cursor" className="cursor-black-bg">
                  <div id="ball"></div>
                </div>
                <BackToTop />
                {/* <HeaderSearch /> */}
                <PageHeader
                  socialLinks={settings.socialLinks}
                  contactEmail={settings.footerEmail}
                />
                <div id="smooth-wrapper">
                  <div id="smooth-content">
                    {children}
                    <BrandingStudioFooter />
                  </div>
                </div>
              </AppProvider>
            </AnimationWrapper>
          </ScrollSmoothProvider>
        </CursorAndBackgroundProvider>
        <ToastContainer />
        <link
          rel="stylesheet"
          href="https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.css"
        />
        <Script
          src="https://vdk-viber-runtime-prod.bot.botpress.host/edge/webchat.js"
          strategy="afterInteractive"
        />

        <Script id="botpress-init" strategy="lazyOnload">
          {`
      fetch("https://vdk-viber-runtime-prod.bot.botpress.host/edge/bots/dfd54031-e497-4440-9947-c06d27e339b7/config")
        .then((res) => res.json())
        .then(({ webchat }) =>
          window.VdkEdgeWebchat.mount({
            ...webchat,
            mode: "bubble",
            baseUrl: "https://vdk-viber-runtime-prod.bot.botpress.host",
            botId: "dfd54031-e497-4440-9947-c06d27e339b7"
          })
        );
    `}
        </Script>
      </body>
    </html>
  );
}
