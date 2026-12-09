import { ArrowIconTwelve, ButtonArrowIcon } from "@/svg/ArrowIcons";
import { ServiceDetail } from "@/types/service-detail-dt";
import SmartLink from "@/components/common/SmartLink";
import Link from "next/link";

interface ServiceFinalCtaProps {
    cta: ServiceDetail["cta"];
    currentSlug: ServiceDetail["slug"];
    services: Array<Pick<ServiceDetail, "slug" | "name">>;
}

const ServiceFinalCta = ({ cta, currentSlug, services }: ServiceFinalCtaProps) => {
    return (
        <section className="tp-service-cta">
            <div className="container">
                <div className="row">
                    <div className="col-xl-8 col-lg-8">
                        <span className="tp-service-cta-eyebrow tp_fade_anim">
                            {cta.eyebrow}
                        </span>
                        <h2 className="tp-service-cta-title tp_fade_anim" data-delay=".15">
                            {cta.title}
                        </h2>
                        <p className="tp-service-cta-desc tp_fade_anim" data-delay=".3">
                            {cta.description}
                        </p>

                        <div
                            className="tp-service-cta-action tp_fade_anim"
                            data-delay=".45"
                            data-fade-from="bottom"
                            data-ease="bounce"
                        >
                            <SmartLink className="tp-btn tp-btn-white tp-ff-inter" href="/contact">
                                <span>
                                    <span className="text-1">{cta.buttonLabel}</span>
                                    <span className="text-2">{cta.buttonLabel}</span>
                                </span>
                                <i>
                                    <ButtonArrowIcon />
                                    <ButtonArrowIcon />
                                </i>
                            </SmartLink>
                        </div>
                    </div>

                    <div className="col-xl-4 col-lg-4">
                        <nav className="tp-service-cta-nav" aria-label="Explore services">
                            <span className="tp-service-cta-nav-title">Explore services</span>
                            <ul>
                                {services.map((service) => {
                                    const isCurrent = service.slug === currentSlug;

                                    return (
                                        <li key={service.slug}>
                                            <Link
                                                href={`/services/${service.slug}`}
                                                className={isCurrent ? "is-current" : ""}
                                                aria-current={isCurrent ? "page" : undefined}
                                            >
                                                {service.name}
                                                <ArrowIconTwelve />
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>
                        </nav>
                    </div>
                </div>

                <div className="tp-service-cta-bottom">
                    <span>Branding / UI/UX / Development / Social / Video / AI</span>
                    <Link href="/services">
                        All services
                        <ArrowIconTwelve />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ServiceFinalCta;
