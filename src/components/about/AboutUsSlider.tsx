"use client";
import { about_me_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "@/components/shared/AppImage";

type AboutUsSlide = {
    id: number;
    image: string;
};

const aboutUsSlides: AboutUsSlide[] = [
    { id: 1, image: "/assets/img/portfolio/BMD/Cover/BMD Cover-01.jpg" },
    { id: 2, image: "/assets/img/portfolio/Grandezza/Cover/Brandezza-Cover 1.jpg" },
    { id: 3, image: "/assets/img/portfolio/La balnche Traiteur/Cover/La Blanche Cover.jpg" },
    { id: 4, image: "/assets/img/portfolio/Ted X UIC/Cover/Ted X UIC Cover.jpg" },
    { id: 5, image: "/assets/img/portfolio/Xcopy/Cover/Xcopy Cover.jpg" },
    { id: 6, image: "/assets/img/portfolio/BMD/Cover/BMD Cover-01.jpg" },
];

const AboutUsSlider = () => {
    return (
        <section className="about-page-workstrip" aria-label="Selected Astrovia projects">
            <div className="about-me-slider-active">
                <Swiper
                    {...about_me_slider_params}
                    modules={[Autoplay, FreeMode]}
                    slidesPerView="auto"
                    speed={6500}
                    freeMode={{ enabled: true, momentum: false }}
                    autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
                    allowTouchMove={false}
                >
                    {aboutUsSlides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div className="about-me-slider-thumb about-page-project-card">
                                <Image
                                    style={{ width: "100%", height: "auto" }}
                                    width={938}
                                    height={561}
                                    className="w-100"
                                    src={slide.image}
                                    alt={`Selected Astrovia project ${slide.id}`}
                                />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default AboutUsSlider;
