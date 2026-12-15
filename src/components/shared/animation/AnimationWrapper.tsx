"use client";

import React from "react";

/**
 * Layout wrapper for public pages.
 *
 * GSAP animations intentionally live in `PageAnimations`, rendered from inside
 * each page, so they wait for streamed/Suspense page content to hydrate instead
 * of mutating server HTML before React hydrates it.
 */
const AnimationWrapper = ({ children }: { children: React.ReactNode }) => {
  return <div>{children}</div>;
};

export default AnimationWrapper;
