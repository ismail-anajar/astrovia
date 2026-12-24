"use client";
import { causes_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { ButtonArrowIcon } from "@/svg/ArrowIcons";
import { Swiper, SwiperSlide } from "swiper/react";
import { HeroStarIcon } from "@/svg/StarIcons";
import { Fragment, useLayoutEffect, useRef, useState } from "react";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

import { socialLabel } from "@/lib/social";
import type { HeroGalleryItem, SocialLink } from "@/types/site-content";

type CreativeAgencyHeroProps = {
  title: string;
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  gallery: HeroGalleryItem[];
  socialLinks: SocialLink[];
};

const HERO_TITLE_MAX_FONT_SIZE = 175;

const CreativeAgencyHero = ({
  title,
  description,
  primaryCta,
  secondaryCta,
  gallery,
  socialLinks,
}: CreativeAgencyHeroProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const titleEl = titleRef.current;
    const wrapEl = titleWrapRef.current;
    if (!titleEl || !wrapEl) return;

    let cancelled = false;
    let lastWrapWidth = 0;

    const fitTitle = () => {
      if (cancelled) return;

      const availableWidth = wrapEl.getBoundingClientRect().width;
      const currentWidth = titleEl.getBoundingClientRect().width;
      const currentFontSize = parseFloat(getComputedStyle(titleEl).fontSize);

      if (!availableWidth || !currentWidth || !currentFontSize) return;

      const fittedFontSize = Math.min(
        HERO_TITLE_MAX_FONT_SIZE,
        (currentFontSize * Math.max(availableWidth - 2, 1)) / currentWidth
      );

      titleEl.style.fontSize = `${Math.max(fittedFontSize, 1)}px`;
    };

    const handleResize = () => {
      const width = wrapEl.getBoundingClientRect().width;
      if (Math.abs(width - lastWrapWidth) < 0.5) return;
      lastWrapWidth = width;
      fitTitle();
    };

    fitTitle();
    lastWrapWidth = wrapEl.getBoundingClientRect().width;

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(wrapEl);

    const mutationObserver = new MutationObserver(fitTitle);
    mutationObserver.observe(titleEl, {
      childList: true,
      characterData: true,
      subtree: true,
    });

    const handleFontsLoaded = () => fitTitle();
    document.fonts?.ready.then(handleFontsLoaded).catch(() => {});
    document.fonts?.addEventListener("loadingdone", handleFontsLoaded);

    return () => {
      cancelled = true;
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      document.fonts?.removeEventListener("loadingdone", handleFontsLoaded);
    };
  }, [title]);

  return (
    <div className="tp-hero-area tp-title-middle-wrap tp-hero-spacing p-relative">
      <div className="tp-hero-scale-background">
        {gallery.map((item, index) => (
          <div
            key={`${item.src}-${index}`}
            className="background-img"
            style={{
              opacity: activeIndex === index ? 1 : 0,
            }}
          >
            <Image
              src={item.src}
              alt={item.alt || title}
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
      <div className="container h-100">
        <div className="tp-hero-content-wrap tp-hero-scale-content">
          <div className="row">
            <div className="col-12">
              <div
                ref={titleWrapRef}
                className="tp-hero-title-wrap text-center mb-40 tp_fade_anim"
                data-delay=".4"
              >
                <h2
                  ref={titleRef}
                  className="tp-hero-title tp-title-middle-animetion tp-ff-sequel-bold-head"
                >
                  {title}
                </h2>
              </div>
            </div>
            <div className="col-lg-4 col-md-5">
              <div
                className="tp-hero-dec-wrap mb-30 tp_fade_anim"
                data-delay=".5"
              >
                <p className="tp-hero-dec">
                  <span className="tp-hero-shape">
                    <HeroStarIcon />
                  </span>
                  {description.split(/\r?\n/).map((line, index) => (
                    <Fragment key={index}>
                      {index > 0 ? <br /> : null}
                      {line}
                    </Fragment>
                  ))}
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-7 tp-hero-btn-col">
              <div className="tp-hero-btn mb-30 d-flex flex-wrap gap-2 justify-content-md-center">
                <div
                  className="tp_fade_anim tp-hero-w-responsive"
                  data-delay=".6"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  <Link className="tp-btn w-100" href={primaryCta.href}>
                    <span>
                      <span className="text-1">{primaryCta.label}</span>
                      <span className="text-2">{primaryCta.label}</span>
                    </span>
                    <i>
                      <ButtonArrowIcon />
                      <ButtonArrowIcon />
                    </i>
                  </Link>
                </div>
                <div
                  className="tp_fade_anim tp-hero-w-responsive"
                  data-delay=".7"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  <Link
                    className="tp-btn tp-btn-grey w-100"
                    href={secondaryCta.href}
                  >
                    <span>
                      <span className="text-1">{secondaryCta.label}</span>
                      <span className="text-2">{secondaryCta.label}</span>
                    </span>
                    <i>
                      <ButtonArrowIcon />
                      <ButtonArrowIcon />
                    </i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-2 text-end tp-hero-social-col">
              {socialLinks.length > 0 ? (
                <div
                  className="tp-hero-social ml-100 mb-30 tp_fade_anim"
                  data-delay=".8"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  {socialLinks.map((social) => (
                    <Link
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {socialLabel(social.platform)}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
      {gallery.length > 0 ? (
        <div className="container d-none d-xl-block">
          <div className="row">
            <div className="col-12 p-relative">
              <div className="tp-hero-scale-gallery">
                {gallery.map((item, index) => (
                  <Link
                    key={`${item.src}-${index}`}
                    data-index={index}
                    href={item.href}
                    className={`thumbs ${activeIndex === index ? "hovered" : ""}`}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseLeave={() => setActiveIndex(null)}
                  >
                    <Image
                      width={177}
                      height={150}
                      src={item.src}
                      alt={item.alt || title}
                      preload
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Media swiper slide */}
      {gallery.length > 0 ? (
        <div className="tp-hero-slider-active pt-50 d-xl-none tp-slider-transtion">
          <Swiper modules={[Autoplay, FreeMode]} {...causes_slider_params}>
            {[...gallery, ...gallery].map((item, index) => (
              <SwiperSlide key={`${item.src}-${index}`}>
                <div className="background-img">
                  <Link href={item.href}>
                    <Image
                      width={170}
                      height={170}
                      src={item.src}
                      alt={item.alt || title}
                    />
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      ) : null}
    </div>
  );
};

export default CreativeAgencyHero;
