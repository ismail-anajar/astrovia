"use client";

import {
  fadeAnimation,
  imgZoomInAnimation,
  projectTitleAnimation,
  revealTextAnim,
  scrollScaleImgAnimation,
} from "@/hooks/useGsapAnimation";
import { animationConfig } from "@/config/animationConfig";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Runs the site animations from inside the page tree so they only start once
 * the real page content is mounted/hydrated (after any `loading.tsx` skeleton
 * has been swapped out). Running them from the root layout mutated the DOM
 * before React hydrated streamed pages, which caused hydration mismatches and
 * wiped the animations.
 */
const PageAnimations = () => {
  const pathname = usePathname();

  useGSAP(
    () => {
      if (!pathname) return;

      // Same animation for all pages
      fadeAnimation();
      revealTextAnim();
      projectTitleAnimation();
      imgZoomInAnimation();
      scrollScaleImgAnimation();

      // Route-based animations
      Object.entries(animationConfig).forEach(([route, animations]) => {
        if (pathname === route || pathname.startsWith(`${route}/`)) {
          animations.forEach((fn) => fn());
        }
      });

      // Re-measure after the new page content and wrapped images are in place.
      const frame = requestAnimationFrame(() => {
        const smoother = ScrollSmoother.get();

        if (smoother) {
          smoother.effects().forEach((effect) => effect.kill());
          smoother.effects("[data-speed], [data-lag]");
        }

        ScrollTrigger.refresh();
      });

      return () => cancelAnimationFrame(frame);
    },
    { dependencies: [pathname] }
  );

  return null;
};

export default PageAnimations;
