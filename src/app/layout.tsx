import { ToastContainer } from "react-toastify";
import { Inter, Jost } from "next/font/google";
import type { Metadata } from "next";

import "swiper/css/bundle";
import "./globals.scss";
import { Analytics } from "@vercel/analytics/next";

import CursorAndBackgroundProvider from "@/provider/CustomCursorProvider";
import ScrollSmoothProvider from "@/provider/ScrollSmoothProvider";
import AnimationWrapper from "@/components/shared/animation/AnimationWrapper";
import CreativeAgencyFooter from "@/layouts/footers/CreativeAgencyFooter";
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

export const metadata: Metadata = {
  title: "Astrovia Agency - Creative Portfolio Agency",
  description:
    "Astrovia Agency builds bold brands, websites, and digital experiences.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jost.variable}`}>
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
                <HeaderSearch />
                <PageHeader />
                <div id="smooth-wrapper">
                  <div id="smooth-content">
                    {children}
                    <CreativeAgencyFooter />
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
