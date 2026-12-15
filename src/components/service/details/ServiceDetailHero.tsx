import { ArrowIconEleven, ButtonArrowIcon } from "@/svg/ArrowIcons";
import { ServiceDetail } from "@/types/service-detail-dt";
import SmartLink from "@/components/common/SmartLink";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

interface ServiceDetailHeroProps {
    service: ServiceDetail;
    total: string;
}

const ServiceDetailHero = ({ service, total }: ServiceDetailHeroProps) => {
    return (
        <section className="tp-service-hero about-us-spacing pb-90">
            <div className="container">
                <div className="row align-items-start">
                    <div className="col-xl-2 col-lg-4">
                        <div
                            className="tp-service-details-hero-subtitle mb-20 tp_fade_anim"
                            data-delay=".2"
                        >
                            <span className="text-uppercase fw-500">
                                <Link href="/services">Services</Link> / {service.name}{" "}
                                <ArrowIconEleven />
                            </span>
                        </div>

                        <div
                            className="tp-service-hero-index d-none d-xl-flex tp_fade_anim"
                            data-delay=".3"
                            aria-hidden="true"
                        >
                            <span>{service.index}</span>
                            <span>/ {total}</span>
                        </div>
                    </div>

                    <div className="col-xl-6 col-lg-8">
                        <div
                            className="tp-service-details-hero-title tp-service-hero-title mb-30 tp_fade_anim"
                            data-delay=".4"
                        >
                            <h1 className="tp-ff-sequel-bold-head reveal-text">
                                {service.hero.title}
                            </h1>
                        </div>

                        <div className="tp-service-hero-copy">
                            <p className="tp-service-hero-intro mb-30 tp_fade_anim" data-delay=".5">
                                {service.hero.intro}
                            </p>

                            <ul className="tp-service-hero-tags tp_fade_anim" data-delay=".6">
                                {service.hero.highlights.map((highlight) => (
                                    <li key={highlight}>{highlight}</li>
                                ))}
                            </ul>

                            <div
                                className="tp-service-hero-cta tp_fade_anim"
                                data-delay=".7"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <SmartLink className="tp-btn" href="/contact">
                                    <span>
                                        <span className="text-1">{service.hero.ctaLabel}</span>
                                        <span className="text-2">{service.hero.ctaLabel}</span>
                                    </span>
                                    <i>
                                        <ButtonArrowIcon />
                                        <ButtonArrowIcon />
                                    </i>
                                </SmartLink>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-4">
                        <div
                            className="tp-service-hero-media tp_fade_anim"
                            data-delay=".5"
                            data-fade-from="right"
                        >
                            <Image
                                src={service.hero.image.src}
                                alt={service.hero.image.alt}
                                fill
                                priority
                                sizes="(max-width: 1199px) 100vw, 33vw"
                            />

                            <div className="tp-service-hero-media-badge">
                                <span>{service.index}</span>
                                <span>{service.name}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceDetailHero;
