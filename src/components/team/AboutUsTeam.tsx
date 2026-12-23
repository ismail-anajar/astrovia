"use client";
import { about_us_team_slider_params } from "@/constant/swiper";
import SmartLink from "@/components/common/SmartLink";
import { Swiper, SwiperSlide } from "swiper/react";
import { ButtonArrowIcon } from "@/svg";
import Image from "@/components/shared/AppImage";
import type { AboutPageImage } from "@/types/site-content";

type AboutUsTeamProps = {
    teamEyebrow: string;
    teamTitle: string;
    teamCtaLabel: string;
    teamCtaHref: string;
    teamImages: AboutPageImage[];
    historyTitle: string;
    historyTitleMobile: string;
    historyCtaLabel: string;
    historyCtaHref: string;
    historyImages: AboutPageImage[];
};

const AboutUsTeam = ({
    teamEyebrow,
    teamTitle,
    teamCtaLabel,
    teamCtaHref,
    teamImages,
    historyTitle,
    historyTitleMobile,
    historyCtaLabel,
    historyCtaHref,
    historyImages,
}: AboutUsTeamProps) => {
    const historyLines = historyTitle
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
    const historyImage = (index: number) => historyImages[index];

    return (
        <section className="about-us-team-area about-page-team tp-section-bg">
            <div className="container">
                <div className="about-page-team-heading">
                    <div>
                        <span className="about-page-eyebrow">{teamEyebrow}</span>
                        <h2>{teamTitle}</h2>
                    </div>
                    <SmartLink className="tp-btn tp-ff-inter text-uppercase" href={teamCtaHref}>
                        <span>
                            <span className="text-1">{teamCtaLabel}</span>
                            <span className="text-2">{teamCtaLabel}</span>
                        </span>
                        <i>
                            <ButtonArrowIcon />
                            <ButtonArrowIcon />
                        </i>
                    </SmartLink>
                </div>
            </div>
            {teamImages.length > 0 ? (
                <div className="about-us-team-slider-wrap fix p-relative">
                    <div className="about-us-team-slider-active tp-item-anime-area-2">
                        <Swiper
                            {...about_us_team_slider_params}
                            loop={teamImages.length > 3}
                        >
                            {teamImages.map((image, index) => (
                                <SwiperSlide key={`${image.src}-${index}`}>
                                    <div className="about-us-team-slider-thumb tp-item-anime-2 marque">
                                        <Image
                                            style={{ width: "100%", height: "auto" }}
                                            width={615}
                                            height={654}
                                            className="w-100"
                                            src={image.src}
                                            alt={image.alt || `Team member ${index + 1}`}
                                        />
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    </div>
                </div>
            ) : null}
            <div className="about-us-history-wrap about-page-history">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-3 col-6">
                            {historyImage(0) ? (
                                <div data-speed="0.8" className="about-us-history-thumb about-us-history-col-1 d-inline-block mb-30">
                                    <Image style={{ width: "100%", height: "auto" }} width={352} height={289} src={historyImage(0)!.src} alt={historyImage(0)!.alt || "Project image 1"} />
                                </div>
                            ) : null}
                        </div>
                        <div className="col-lg-5 offset-lg-1 col-6">
                            {historyImage(1) ? (
                                <div data-speed="0.8" className="about-us-history-thumb about-us-history-col-2 d-inline-block mb-30 p-relative">
                                    <Image style={{ width: "100%", height: "auto" }} width={353} height={456} src={historyImage(1)!.src} alt={historyImage(1)!.alt || "Project image 2"} />
                                    {historyImage(2) ? (
                                        <div data-speed="0.8" className="about-us-history-thumb-sm d-none d-md-block">
                                            <Image width={178} height={175} src={historyImage(2)!.src} alt={historyImage(2)!.alt || "Project image 3"} />
                                        </div>
                                    ) : null}
                                </div>
                            ) : null}
                        </div>
                        <div className="col-lg-3 col-6">
                            {historyImage(3) ? (
                                <div className="about-us-history-thumb about-us-history-col-3 text-end mt-80 mb-30">
                                    <Image style={{ width: "100%", height: "auto" }} width={353} height={456} src={historyImage(3)!.src} alt={historyImage(3)!.alt || "Project image 4"} />
                                </div>
                            ) : null}
                        </div>
                        <div className="col-lg-3 col-6">
                            {historyImage(4) ? (
                                <div className="about-us-history-thumb about-us-history-col-4 mb-30">
                                    <Image style={{ width: "100%", height: "auto" }} width={353} height={456} src={historyImage(4)!.src} alt={historyImage(4)!.alt || "Project image 5"} />
                                </div>
                            ) : null}
                        </div>
                        <div className="col-lg-6">
                            <div className="about-us-history-title-wrap text-center mb-30">
                                <h2 className="about-us-history-title tp-ff-sequel-bold-head text-uppercase mb-50">
                                    <span className="about-page-history-title-full">
                                        {historyLines.map((line, index) => (
                                            <span key={`${line}-${index}`}>
                                                {index > 0 ? <br /> : null}
                                                {line}
                                            </span>
                                        ))}
                                    </span>
                                    <span className="about-page-history-title-mobile">{historyTitleMobile}</span>
                                </h2>
                                <SmartLink className="tp-btn tp-btn-white tp-ff-inter text-uppercase" href={historyCtaHref}>
                                    <span>
                                        <span className="text-1">{historyCtaLabel}</span>
                                        <span className="text-2">{historyCtaLabel}</span>
                                    </span>
                                    <i>
                                        <ButtonArrowIcon />
                                        <ButtonArrowIcon />
                                    </i>
                                </SmartLink>
                            </div>
                        </div>
                        <div className="col-lg-3 col-6">
                            {historyImage(5) ? (
                                <div data-speed="0.94" className="about-us-history-thumb about-us-history-col-5 pt-60 text-end mb-30">
                                    <Image style={{ width: "100%", height: "auto" }} width={353} height={456} src={historyImage(5)!.src} alt={historyImage(5)!.alt || "Project image 6"} />
                                </div>
                            ) : null}
                        </div>
                        <div className="col-xl-4 offset-xl-2 col-lg-6 col-6">
                            {historyImage(6) ? (
                                <div data-speed="0.9" className="about-us-history-thumb about-us-history-col-6 mb-30">
                                    <Image style={{ width: "100%", height: "auto" }} width={340} height={440} src={historyImage(6)!.src} alt={historyImage(6)!.alt || "Project image 7"} />
                                </div>
                            ) : null}
                        </div>
                        <div className="col-lg-6 col-6">
                            {historyImage(7) ? (
                                <div data-speed="0.9" className="about-us-history-thumb about-us-history-col-7 mb-30">
                                    <Image className="img-fluid" width={340} height={440} src={historyImage(7)!.src} alt={historyImage(7)!.alt || "Project image 8"} />
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsTeam;
