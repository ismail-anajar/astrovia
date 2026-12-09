"use client";
import { causes_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { ButtonArrowIcon } from "@/svg/ArrowIcons";
import { Swiper, SwiperSlide } from "swiper/react";
import { HeroStarIcon } from "@/svg/StarIcons";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const heroGalleryItems = [
  {
    id: 0,
    img: "/assets/img/hero/Xcopy-Cover.jpeg",
    alt: "Xcopy",
    href: "/portfolio/xcopy",
  },
  {
    id: 1,
    img: "/assets/img/hero/BMD-Cover-01.jpeg",
    alt: "BMD",
    href: "/portfolio/bmd",
  },
  {
    id: 2,
    img: "/assets/img/hero/Eolane-Mockup 1.jpeg",
    alt: "Eolane-Mockup",
    href: "/portfolio",
  },
  {
    id: 3,
    img: "/assets/img/hero/Brandezza-Cover 1.jpeg",
    alt: "Grandezza",
    href: "/portfolio/grandezza",
  },
  {
    id: 4,
    img: "/assets/img/hero/La-Blanche Cover.jpeg",
    alt: "La Blanche",
    href: "/portfolio/la-blanche-traiteur",
  },
  {
    id: 5,
    img: "/assets/img/hero/Ted-X-UIC Cover.jpeg",
    alt: "TedX UIC",
    href: "/portfolio/tedx-uic-2024",
  },
  {
    id: 6,
    img: "/assets/img/hero/French-cafe-Cover.jpeg",
    alt: "French-cafe",
    href: "/portfolio",
  },
  {
    id: 7,
    img: "/assets/img/hero/Provini-immobilier-Cover.jpeg",
    alt: "Provini Immobilier",
    href: "/portfolio",
  },
  {
    id: 8,
    img: "/assets/img/hero/awnup-web-app.png",
    alt: "Awnup",
    href: "/portfolio",
  },
];

const CreativeAgencyHero = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="tp-hero-area tp-title-middle-wrap tp-hero-spacing p-relative">
      <div className="tp-hero-scale-background">
        {heroGalleryItems.map((item) => (
          <div
            key={item.id}
            className="background-img"
            style={{
              opacity: activeIndex === item.id ? 1 : 0,
            }}
          >
            <Image
              src={item.img}
              alt={item.alt}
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
                className="tp-hero-title-wrap text-center mb-40 tp_fade_anim"
                data-delay=".4"
              >
                <h1 className="tp-hero-title tp-title-middle-animetion tp-ff-sequel-bold-head">
                  Astrovia Agency
                  <span className="visually-hidden">
                    {" "}
                    — We bring creativity, technology & strategy together to
                    build brands and digital experiences that move businesses
                    forward
                  </span>
                </h1>
              </div>
            </div>
            <div className="col-lg-3 col-md-5">
              <div
                className="tp-hero-dec-wrap mb-30 tp_fade_anim"
                data-delay=".5"
              >
                <p className="tp-hero-dec">
                  <span className="tp-hero-shape">
                    <HeroStarIcon />
                  </span>
                  We bring creativity, technology
                  <br /> & strategy together to build brands and digital
                  experiences
                  <br />
                  that move businesses forward
                </p>
              </div>
            </div>
            <div className="col-lg-6 col-md-7">
              <div className="tp-hero-btn mb-30 d-flex flex-wrap gap-2 justify-content-md-center">
                <div
                  className="tp_fade_anim tp-hero-w-responsive"
                  data-delay=".6"
                  data-fade-from="bottom"
                  data-ease="bounce"
                >
                  <Link className="tp-btn w-100" href="/portfolio">
                    <span>
                      <span className="text-1">Explore Our Work</span>
                      <span className="text-2">Explore Our Work</span>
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
                  <Link className="tp-btn tp-btn-grey w-100" href="/contact">
                    <span>
                      <span className="text-1">Start A Project</span>
                      <span className="text-2">Start A Project</span>
                    </span>
                    <i>
                      <ButtonArrowIcon />
                      <ButtonArrowIcon />
                    </i>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-3 text-end">
              <div
                className="tp-hero-social ml-100 mb-30 tp_fade_anim"
                data-delay=".8"
                data-fade-from="bottom"
                data-ease="bounce"
              >
                <Link href="#">Facebook</Link>
                <Link href="#">LinkedIn</Link>
                <Link href="#">Twitter</Link>
                <Link href="#">Instagram</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container d-none d-xl-block">
        <div className="row">
          <div className="col-12 p-relative">
            <div className="tp-hero-scale-gallery">
              {heroGalleryItems.map((item) => (
                <Link
                  key={item.id}
                  data-index={item.id}
                  href={item.href}
                  className={`thumbs ${activeIndex === item.id ? "hovered" : ""}`}
                  onMouseEnter={() => setActiveIndex(item.id)}
                  onMouseLeave={() => setActiveIndex(null)}
                >
                  <Image
                    width={177}
                    height={150}
                    src={item.img}
                    alt={item.alt}
                    preload
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Media swiper slide */}
      <div className="tp-hero-slider-active pt-50 d-xl-none tp-slider-transtion">
        <Swiper modules={[Autoplay, FreeMode]} {...causes_slider_params}>
          {[...heroGalleryItems, ...heroGalleryItems].map((item, index) => (
            <SwiperSlide key={`${item.id}-${index}`}>
              <div className="background-img">
                <Link href={item.href}>
                  <Image
                    width={170}
                    height={170}
                    src={item.img}
                    alt={item.alt}
                  />
                </Link>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default CreativeAgencyHero;
