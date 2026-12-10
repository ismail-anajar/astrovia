// Create a central animation configuration object
// Each key represents a route (page path)
// Each value is an array of animation functions to run on that route
import {
  AboutThumbAnimation,
  AwardAnimation,
  charAnimation,
  heroMagneticAnimation,
  jumpTextAnimation,
  portfolioTextZoomAnim,
  servicePanelPinAnim,
  textPerspectiveAnim,
  textScaleHoverAnim,
  titleMiddleAnimetion,
  tpHoverWebGL,
  panelPinAnimation,
  productPinAnimation,
  initPrimaryMarqueeAnimation,
  initSecondaryMarqueeAnimation,
  careerPinAnimation,
  milScaleAnimation,
  heroScaleGallery,
} from "@/hooks/useGsapAnimation";

export const animationConfig: Record<string, (() => void)[]> = {
  //Light page animation
  "/": [
    titleMiddleAnimetion,
    textPerspectiveAnim,
    servicePanelPinAnim,
    textScaleHoverAnim,
    heroScaleGallery,
  ],
  "/digital-studio": [
    tpHoverWebGL,
    portfolioTextZoomAnim,
    textScaleHoverAnim,
    milScaleAnimation,
  ],
  "/modern-agency": [
    charAnimation,
    heroMagneticAnimation,
    jumpTextAnimation,
    AboutThumbAnimation,
    AwardAnimation,
    tpHoverWebGL,
    textScaleHoverAnim,
  ],
  "/personal-portfolio": [tpHoverWebGL, textScaleHoverAnim, charAnimation],
  "/branding-studio": [textPerspectiveAnim, AwardAnimation],
  "/motion-graphic": [
    textPerspectiveAnim,
    panelPinAnimation,
    jumpTextAnimation,
  ],
  "/agency-shop": [jumpTextAnimation, productPinAnimation],
  "/about-me": [charAnimation, initPrimaryMarqueeAnimation],
  "/about-us": [
    textPerspectiveAnim,
    initPrimaryMarqueeAnimation,
    initSecondaryMarqueeAnimation,
    AwardAnimation,
  ],
  "/services": [servicePanelPinAnim],
  "/team": [tpHoverWebGL],
  "/career-details": [careerPinAnimation],
  "/portfolio-details-gallery": [initPrimaryMarqueeAnimation],
};
