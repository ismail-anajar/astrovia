import { ToastContainer } from "react-toastify";
import { Inter, Jost } from "next/font/google";

import "swiper/css/bundle";
import "../globals.scss";
import { Analytics } from "@vercel/analytics/next";

import { rootMetadata, rootViewport } from "@/lib/seo";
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jost.variable}`}>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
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
                <PageHeader />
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
      </body>
    </html>
  );
}
