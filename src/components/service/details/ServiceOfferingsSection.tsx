import { ArrowIconTwelve } from "@/svg/ArrowIcons";
import { ServiceDetail } from "@/types/service-detail-dt";
import Link from "next/link";

interface ServiceOfferingsSectionProps {
    offerings: ServiceDetail["offerings"];
}

const ServiceOfferingsSection = ({ offerings }: ServiceOfferingsSectionProps) => {
    return (
        <section id="offerings" className="tp-service-offerings-area pt-120 pb-120">
            <div className="container">
                <div className="row align-items-end mb-55">
                    <div className="col-xl-7 col-lg-7">
                        <span className="tp-service-label tp-ff-sequel-roman text-uppercase d-inline-block mb-15">
                            {offerings.eyebrow}
                        </span>
                        <h2 className="tp-section-title reveal-text fs-72">
                            {offerings.title}
                        </h2>
                    </div>

                    <div className="col-xl-4 offset-xl-1 col-lg-5">
                        <p className="tp-service-section-copy mb-10">{offerings.intro}</p>
                    </div>
                </div>

                <div className="tp-service-offerings-grid">
                    {offerings.items.map((item, index) => (
                        <article
                            key={item.title}
                            className="tp-service-offering tp_fade_anim"
                            data-delay={`.${2 + index}`}
                            data-fade-from="bottom"
                        >
                            <div className="tp-service-offering-top">
                                <span className="tp-service-offering-count">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="tp-service-offering-mark" aria-hidden="true">
                                    +
                                </span>
                            </div>

                            <h3 className="tp-service-offering-title tp-ff-sequel-roman">
                                {item.title}
                            </h3>
                            <p className="tp-service-offering-desc">{item.description}</p>
                        </article>
                    ))}

                    {offerings.items.length % 3 !== 0 && (
                        <article className="tp-service-offering tp-service-offering-cta tp_fade_anim" data-delay=".6">
                            <span>Not sure where to begin? We can help you scope it.</span>
                            <Link href="/contact">
                                Talk to us
                                <ArrowIconTwelve />
                            </Link>
                        </article>
                    )}
                </div>
            </div>
        </section>
    );
};

export default ServiceOfferingsSection;
