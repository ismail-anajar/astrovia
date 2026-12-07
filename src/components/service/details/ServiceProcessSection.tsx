import { ServiceDetail } from "@/types/service-detail-dt";

interface ServiceProcessSectionProps {
    process: ServiceDetail["process"];
}

const ServiceProcessSection = ({ process }: ServiceProcessSectionProps) => {
    return (
        <section id="process" className="tp-service-process pt-120 pb-130">
            <div className="container">
                <div className="tp-service-process-head">
                    <div>
                        <span className="tp-service-label tp-ff-sequel-roman text-uppercase d-inline-block mb-15">
                            {process.eyebrow}
                        </span>
                        <h2 className="tp-section-title reveal-text fs-72">
                            {process.title}
                        </h2>
                    </div>

                    <p className="tp-service-process-intro">{process.description}</p>
                </div>

                <div className="tp-service-process-track">
                    {process.steps.map((step, index) => (
                        <article
                            key={step.title}
                            className="tp-service-process-step tp_fade_anim"
                            data-delay={`.${2 + index}`}
                            data-fade-from="bottom"
                        >
                            <span
                                className="tp-service-process-number"
                                aria-hidden="true"
                            >
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <div className="tp-service-process-body">
                                <span
                                    className="tp-service-process-dot"
                                    aria-hidden="true"
                                />
                                <h3 className="tp-service-process-title">
                                    {step.title}
                                </h3>
                                <p className="tp-service-process-desc">
                                    {step.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServiceProcessSection;
