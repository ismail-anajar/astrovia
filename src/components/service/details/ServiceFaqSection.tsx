"use client";

import { ServiceDetail } from "@/types/service-detail-dt";
import { useState } from "react";
import Link from "next/link";

interface ServiceFaqSectionProps {
    slug: string;
    faq: ServiceDetail["faq"];
}

const ServiceFaqSection = ({ slug, faq }: ServiceFaqSectionProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="tp-faq-area pb-130">
            <div className="container">
                <div className="row">
                    <div className="col-xxl-5 col-xl-3">
                        <div className="mb-30">
                            <span className="tp-service-label tp-ff-sequel-roman text-uppercase d-inline-block">
                                {faq.eyebrow}
                            </span>
                        </div>

                        <p className="tp-service-faq-aside d-none d-xl-block">
                            Still curious?{" "}
                            <Link href="/contact">Ask us directly.</Link>
                        </p>
                    </div>

                    <div className="col-xxl-7 col-xl-9">
                        <div className="tp-faq tp-service-details-faq tp-service-details-faq-two mb-30">
                            <h2 className="tp-section-title reveal-text fs-72 mb-40">
                                {faq.title}
                            </h2>

                            <div className="accordion">
                                {faq.items.map((item, index) => {
                                    const isOpen = openIndex === index;
                                    const buttonId = `${slug}-faq-button-${index}`;
                                    const panelId = `${slug}-faq-panel-${index}`;

                                    return (
                                        <div
                                            key={item.question}
                                            className="tp-faq-item tp_fade_anim"
                                            data-delay=".2"
                                        >
                                            <h3 className="accordion-header" id={`${buttonId}-heading`}>
                                                <button
                                                    className={`tp-faq-button ${isOpen ? "" : "collapsed"}`}
                                                    type="button"
                                                    aria-expanded={isOpen}
                                                    aria-controls={panelId}
                                                    id={buttonId}
                                                    onClick={() =>
                                                        setOpenIndex(isOpen ? null : index)
                                                    }
                                                >
                                                    <span>{String(index + 1).padStart(2, "0")}</span>
                                                    {item.question}
                                                </button>
                                            </h3>

                                            <div
                                                id={panelId}
                                                className={`tp-faq-collapse collapse ${isOpen ? "show" : ""}`}
                                                role="region"
                                                aria-labelledby={buttonId}
                                            >
                                                <div className="tp-faq-body">
                                                    <p>{item.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceFaqSection;
