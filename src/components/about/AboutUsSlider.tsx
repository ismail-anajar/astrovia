"use client";
import { about_me_slider_params } from "@/constant/swiper";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import Image from "@/components/shared/AppImage";
import type { AboutPageImage } from "@/types/site-content";

const AboutUsSlider = ({ images }: { images: AboutPageImage[] }) => {
    if (images.length === 0) return null;

    return (
        <section className="about-page-workstrip" aria-label="Selected Astrovia projects">
            <div className="about-me-slider-active">
                <Swiper
                    {...about_me_slider_params}
                    modules={[Autoplay, FreeMode]}
                    loop={images.length > 3}
                    slidesPerView="auto"
                    speed={6500}
                    freeMode={{ enabled: true, momentum: false }}
                    autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
                    allowTouchMove={false}
                >
                    {images.map((slide, index) => (
                        <SwiperSlide key={`${slide.src}-${index}`}>
                            <div className="about-me-slider-thumb about-page-project-card">
                                <Image
                                    style={{ width: "100%", height: "auto" }}
                                    width={938}
                                    height={561}
                                    className="w-100"
                                    src={slide.src}
                                    alt={slide.alt || `Selected Astrovia project ${index + 1}`}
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
