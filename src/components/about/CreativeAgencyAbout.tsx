import AboutFeatureItem from "./subComponents/AboutFeatureItem";
import AboutIntro from "./subComponents/AboutIntro";
import type { HomeFeature } from "@/types/site-content";

type CreativeAgencyAboutProps = {
  intro: string;
  ctaLabel: string;
  ctaHref: string;
  features: HomeFeature[];
};

const CreativeAgencyAbout = ({
  intro,
  ctaLabel,
  ctaHref,
  features,
}: CreativeAgencyAboutProps) => {
  return (
    <section className="tp-about-area pt-60">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-xxl-10 col-xl-12">
            <AboutIntro intro={intro} ctaLabel={ctaLabel} ctaHref={ctaHref} />
          </div>
        </div>

        {features.length > 0 ? (
          <div className="tp-about-border mt-20 pt-55">
            <div className="row">
              <div className="col-lg-4" />
              <div className="col-lg-8">
                <div className="tp-about-thumb-wrap ml-75">
                  <div className="row gx-80">
                    {features.map((item, index) => (
                      <div className="col-lg-6 col-md-6" key={index}>
                        <AboutFeatureItem {...item} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default CreativeAgencyAbout;
