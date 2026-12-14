import { Fragment } from "react";

import SmartLink from "@/components/common/SmartLink";
import { ButtonArrowIcon } from "@/svg";

type AboutIntroProps = {
  intro: string;
  ctaLabel: string;
  ctaHref: string;
};

const AboutIntro = ({ intro, ctaLabel, ctaHref }: AboutIntroProps) => {
  return (
    <div className="tp-about-title-wrap mb-30">
      <h2 className="tp-section-title tp-text-perspective">
        {intro.split(/\r?\n/).map((line, index) => (
          <Fragment key={index}>
            {index > 0 ? <br /> : null}
            {line}
          </Fragment>
        ))}
        <span className="tp-about-btn-transform d-inline-block ml-20">
          <SmartLink
            className="tp-btn tp-ff-inter w-responsive"
            href={ctaHref}
          >
            <span>
              <span className="text-1">{ctaLabel}</span>
              <span className="text-2">{ctaLabel}</span>
            </span>
            <i>
              <ButtonArrowIcon />
              <ButtonArrowIcon />
            </i>
          </SmartLink>
        </span>
      </h2>
    </div>
  );
};

export default AboutIntro;
