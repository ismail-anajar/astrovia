import SmartLink from "@/components/common/SmartLink";
import { ArrowIcon, ButtonArrowIcon } from "@/svg";

const AboutIntro = () => {
  return (
    <div className="tp-about-title-wrap mb-30">
      <h2 className="tp-section-title tp-text-perspective">
        Behind every great digital experience is a clear vision, a bold idea,
        and a passion for making things happen
        <span className="tp-about-btn-transform d-inline-block ml-20">
          <SmartLink className="tp-btn tp-ff-inter" href="/about-us">
            <span>
              <span className="text-1">Discover Our Story</span>
              <span className="text-2">Discover Our Story</span>
            </span>
            <i>
              <ButtonArrowIcon />
              <ButtonArrowIcon />
            </i>
          </SmartLink>
        </span>
      </h2>

      <div className="tp-about-subtitle-wrap mt-30">
        <span className="tp-about-subtitle">
          <ArrowIcon /> Who We Are
        </span>
      </div>
    </div>
  );
};

export default AboutIntro;
