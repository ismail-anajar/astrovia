import type { ReactNode } from "react";

import CreativeAgencyFooter from "@/layouts/footers/CreativeAgencyFooter";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CreativeAgencyFooter />
    </>
  );
}
