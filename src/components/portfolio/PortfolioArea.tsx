"use client";
import PortfolioProjectCard from "./subComponents/PortfolioProjectCard";
import { motion, AnimatePresence } from "framer-motion";
import portfolioProjects from "@/data/portfolio-projects";
import { useState } from "react";

const portfolioFilters = [
    { key: "all", label: "All" },
    { key: "branding", label: "Branding" },
    { key: "web", label: "Web" },
    { key: "campaigns", label: "Campaigns" },
];

type PortfolioFilter = (typeof portfolioFilters)[number]["key"];

const PortfolioArea = () => {
    const [activeTab, setActiveTab] = useState<PortfolioFilter>("all");

    const filteredPortfolio =
        activeTab === "all"
            ? portfolioProjects
            : portfolioProjects.filter((project) =>
                  project.filters.includes(activeTab)
              );

    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, y: -50, transition: { duration: 0.3 } },
    };

    return (
        <div className="tp-portfolio-inner-ptb tp-animate-tab pb-90">
            <div className="container">
                {/* Tabs */}
                <div className="tp-portfolio-inner-tab-wrap mb-55 tp_fade_anim" data-delay=".7">
                    <nav>
                        <div className="nav nav-tabs justify-content-center">
                            {portfolioFilters.map((tab) => (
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

                {/* Portfolio Items with animation */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        className="tab-content p-relative"
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <div className="row gx-60">
                            {filteredPortfolio.map((project) => (
                                <div className="col-lg-6" key={project.slug}>
                                    <PortfolioProjectCard project={project} />
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default PortfolioArea;
