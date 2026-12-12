import type { ReactNode } from "react";

import BrandingStudioFooter from "@/layouts/footers/BrandingStudioFooter";

export default function InnerLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <BrandingStudioFooter />
    </>
  );
}
