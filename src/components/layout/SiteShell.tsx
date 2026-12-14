import type { ReactNode } from "react";

import AnimationWrapper from "@/components/shared/animation/AnimationWrapper";
import BackToTop from "@/components/shared/BackToTop/BackToTop";
import BootstrapLoader from "@/layouts/BootstrapLoader";
import HeaderSearch from "@/layouts/headers/subComponents/HeaderSearch";
import PageHeader from "@/layouts/headers/PageHeader";
import { getSiteSettings } from "@/lib/content";
import AppProvider from "@/provider/AppProvider";
import CursorAndBackgroundProvider from "@/provider/CustomCursorProvider";
import ScrollSmoothProvider from "@/provider/ScrollSmoothProvider";

export default async function SiteShell({
  children,
}: {
  children: ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <CursorAndBackgroundProvider>
      <ScrollSmoothProvider>
        <AnimationWrapper>
          <AppProvider>
            <BootstrapLoader>
              <div id="magic-cursor" className="cursor-black-bg">
                <div id="ball"></div>
              </div>
              <BackToTop />
              <HeaderSearch />
              <PageHeader
                socialLinks={settings.socialLinks}
                contactEmail={settings.footerEmail}
              />
              <div id="smooth-wrapper">
                <div id="smooth-content">{children}</div>
              </div>
            </BootstrapLoader>
          </AppProvider>
        </AnimationWrapper>
      </ScrollSmoothProvider>
    </CursorAndBackgroundProvider>
  );
}
