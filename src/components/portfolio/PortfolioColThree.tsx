"use client";
import PortfolioProjectCard from "./subComponents/PortfolioProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { PortfolioProject } from "@/types/portfolio-project-dt";

type PortfolioFilterOption = {
    key: string;
    label: string;
};

type PortfolioColThreeProps = {
    projects: PortfolioProject[];
    filterOptions: PortfolioFilterOption[];
};

const PortfolioColThree = ({
    projects,
    filterOptions,
}: PortfolioColThreeProps) => {
    const [activeTab, setActiveTab] = useState("all");
    const tabs = [
        { key: "all", label: "All" },
        ...filterOptions.filter((option) =>
            projects.some((project) => project.filters.includes(option.key)),
        ),
    ];

    // Filter projects by the real service they were made for
    const filteredPortfolio =
        activeTab === "all"
            ? projects
            : projects.filter((project) =>
                  project.filters.includes(activeTab)
              );

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, y: -50, transition: { duration: 0.3 } },
    };
    return (
        <div className="tp-portfolio-inner-ptb tp-animate-tab pb-100">
            <div className="container">
                <div className="tp-portfolio-tab-content-wrap">
                    <div className="tp-portfolio-inner-tab-wrap mb-55 tp_fade_anim" data-delay=".7">
                        <nav>
                            <div className="nav nav-tabs justify-content-center" role="tablist">
                                {tabs.map((tab) => (
                                    <button
                                        key={tab.key}
                                        className={`nav-link ${activeTab === tab.key ? "active" : ""}`}
                                        type="button"
                                        aria-pressed={activeTab === tab.key}
                                        onClick={() => setActiveTab(tab.key)}
                                    >
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </nav>
                    </div>
                    {/* Portfolio Items */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab} // triggers re-animation on tab change
                            className="tab-content p-relative"
                            variants={containerVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit">
                            <div className="row gx-40">
                                {filteredPortfolio.map((project) => (
                                    <div className="col-xl-4 col-lg-6" key={project.slug}>
                                        <PortfolioProjectCard
                                            project={project}
                                            sizes="(max-width: 991px) 100vw, (max-width: 1199px) 50vw, 33vw"
                                        />
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default PortfolioColThree;
