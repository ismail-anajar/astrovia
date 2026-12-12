"use client";

import { useState } from "react";

import FaqSingleItem from "./subComponents/FaqSingleItem";
import { faqItems } from "@/data/faq-data";

const ServiceDetailsFaqTwo = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div className="tp-faq-area pb-130 pt-145">
            <div className="container">
                <div className="row">
                    {/* Subtitle */}
                    <div className="col-xxl-5 col-xl-3">
                        <div className="tp-faq-subtitle mb-30">
                            <span className="text-uppercase fw-500">
                                Common questions
                            </span>
                        </div>
                    </div>

                    {/* FAQ */}
                    <div className="col-xxl-7 col-xl-9">
                        <div className="tp-faq tp-service-details-faq-two tp-service-details-faq mb-30">
                            <h2 className="tp-section-title reveal-text fs-72 mb-40">
                                Straight answers to
                                <br />
                                common questions
                            </h2>

                            <div className="accordion" id="accordionExample2">
                                {faqItems.map((item, index) => (
                                    <FaqSingleItem
                                        key={item.id}
                                        item={item}
                                        index={index}
                                        isOpen={openIndex === index}
                                        onToggle={() =>
                                            setOpenIndex(
                                                openIndex === index
                                                    ? null
                                                    : index
                                            )
                                        }
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetailsFaqTwo;
