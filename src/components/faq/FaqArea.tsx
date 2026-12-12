"use client";

import { useState } from "react";

import FaqSingleItem from "./subComponents/FaqSingleItem";
import { faqItems } from "@/data/faq-data";

const FaqArea = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <div id="faq" className="tp-faq-area pb-130">
            <div className="container">
                <div className="row">
                    <div className="col-xxl-4 col-xl-3">
                        <div className="tp-faq-subtitle mb-30 pt-10">
                            <span className="text-uppercase fw-500">
                                Common questions
                            </span>
                        </div>
                    </div>
                    <div className="col-xxl-8 col-xl-9">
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

export default FaqArea;
