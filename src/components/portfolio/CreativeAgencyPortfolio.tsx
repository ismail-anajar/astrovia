import ProjectCard from "./ProjectCard";
import portfolioProjects from "@/data/portfolio-projects";
import SmartLink from "../common/SmartLink";
import { ButtonArrowIcon } from "@/svg";

const CreativeAgencyPortfolio = () => {
  //display portfolio data
  const portfolio = portfolioProjects.slice(0, 4);

  return (
    <div
      className="tp-portfolio-area pt-145 pb-60"
      style={{ backgroundColor: "#1e1e1e" }}
    >
      <div className="container">
        <div className="row gx-50">
          <div className="col-lg-9">
            <div className="tp-portfolio-title-wrap mb-65">
              <h2 className="tp-section-title tp-text-perspective text-white">
                At Astrovia, we turn fresh ideas into digital experiences that
                truly inspire.
                <span className="tp-about-btn-transform d-inline-block ml-20">
                  <SmartLink
                    className="tp-btn tp-btn-white-border tp-ff-inter w-responsive"
                    href="/portfolio"
                  >
                    <span>
                      <span className="text-1">View All Projects</span>
                      <span className="text-2">View All Projects</span>
                    </span>
                    <i>
                      <ButtonArrowIcon />
                      <ButtonArrowIcon />
                    </i>
                  </SmartLink>
                </span>
              </h2>
            </div>
          </div>

          {/* Render portfolio items dynamically */}
          {portfolio.map((project, index) => (
            <div className="col-lg-6" key={project.slug}>
              <ProjectCard project={project} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreativeAgencyPortfolio;
