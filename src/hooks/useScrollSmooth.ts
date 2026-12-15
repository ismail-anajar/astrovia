"use client";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { useGSAP } from "@gsap/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { gsap } from "gsap";

export default function useScrollSmooth() {
  const [isScrollSmooth] = useState<boolean>(true);
  const pathname = usePathname();

  useGSAP(() => {
    // Register plugins properly
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    const smoothWrapper = document.getElementById("smooth-wrapper");
    const smoothContent = document.getElementById("smooth-content");

    if (smoothWrapper && smoothContent && isScrollSmooth) {
      gsap.config({
        nullTargetWarn: false,
      });

      // create the smooth scroller FIRST
      // Parallax effects (`data-speed` / `data-lag`) are attached later from
      // PageAnimations once the streamed page content has hydrated. Scanning
      // them here would mutate unhydrated DOM (transform + data-lag) and cause
      // React hydration mismatches.
      ScrollSmoother.create({
        wrapper: smoothWrapper,
        content: smoothContent,
        smooth: 2,
        smoothTouch: 0.1,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });

      // example ScrollTrigger (you can remove if not needed)
      ScrollTrigger.create({
        trigger: ".shape",
        pin: true,
        start: "center center",
        end: "+=300",
        markers: false,
      });
    }
  }, [isScrollSmooth]);

  // Client-side navigation replaces the page content without re-creating the
  // smoother. Reset the scroll position here; PageAnimations re-scans the
  // parallax effects once the new page content is mounted/hydrated.
  useEffect(() => {
    const smoother = ScrollSmoother.get();
    if (smoother) {
      smoother.scrollTo(0, false);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
}
