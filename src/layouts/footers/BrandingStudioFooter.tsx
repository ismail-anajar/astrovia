import {
  LEGAL_LINKS,
  QUICK_LINKS,
  SOCIAL_PROFILES,
} from "@/data/footer-data";
import { siteConfig } from "@/config/site";
import { getCurrentYear } from "@/utils/getCurrentYear";
import SmartLink from "@/components/common/SmartLink";
import { ArrowIconTwo } from "@/svg/ArrowIcons";
import Image from "next/image";
import Link from "next/link";

const BrandingStudioFooter = () => {
  return (
    <footer>
      <div className="tp-footer-area mp-footer-style cs-footer-style pt-145 tp-section-bg">
        <div className="container">
          <div className="row">
            <div className="col-xxl-4 col-xl-3 col-lg-4">
              <div
                className="tp-footer-logo mb-40"
              >
                <Link href="/">
                  <Image
                    className="footer-astrovia-logo"
                    width={230}
                    height={68}
                    src="/assets/img/logo/astrovia-logo.png"
                    alt="Astrovia Agency"
                  />
                </Link>
              </div>
            </div>
            <div className="col-xxl-3 col-xl-4 col-lg-8">
              <div
                className="tp-footer-widget tp-footer-link cs-footer-widget-1 mb-30"
              >
                <h5 className="tp-footer-subtitle text-white mb-25">
                  Quick links
                </h5>
                <div className="tp-hero-social">
                  {QUICK_LINKS.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <div className="col-xxl-3 offset-xxl-2 col-xl-4 offset-xl-1">
              <div
                className="tp-footer-widget cs-footer-widget-2 mb-30"
              >
                <span className="tp-footer-dec text-white">
                  Searching for exceptional talents?
                </span>
                <h4 className="tp-footer-email tp-ff-sequel-roman text-white">
                  <Link href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </Link>
                </h4>
                {siteConfig.telephone ? (
                  <h4 className="tp-footer-email tp-ff-sequel-roman text-white">
                    <Link
                      href={`tel:${siteConfig.telephone.replace(/[^\d+]/g, "")}`}
                    >
                      {siteConfig.telephone}
                    </Link>
                  </h4>
                ) : null}
              </div>
            </div>
          </div>
          <div className="tp-footer-copyright-area tp-about-border mt-65 pt-30 pb-10">
            <div className="row align-items-center">
              <div className="col-12">
                <div
                  className="tp-footer-copyright-wrap text-center mb-20"
                >
                  <span className="tp-footer-copyright">
                    Powered by Astrovia Agency
                  </span>
                </div>
              </div>
              {SOCIAL_PROFILES.length > 0 ? (
                <div className="col-xl-6 col-lg-7">
                  <div
                    className="tp-footer-copyright-social justify-content-center mb-20"
                  >
                    {SOCIAL_PROFILES.map((social) => (
                      <Link
                        key={social.href}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1"
                      >
                        {social.label} <ArrowIconTwo />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="col-12">
                <div className="tp-footer-legal mb-15">
                  {LEGAL_LINKS.map((item) => (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="col-12">
                <div
                  className="tp-footer-copyright-wrap text-center mb-20"
                >
                  <span className="tp-footer-copyright">
                    Copyright ©{" "}
                    <span className="update-year">{getCurrentYear()}</span>{" "}
                    Astrovia Agency.
                  </span>
                </div>
              </div>
              <div className="col-12">
                <div
                  className="tp-title-anim no-animrtion text-center fix pb-15"
                >
                  <h2 className="tp-title-anim-inner cs-footer-bigtitle justify-content-center tp-ff-sequel-heavy-disp text-uppercase text-white">
                    <SmartLink className="tp-title-text" href="/contact">
                      Say Hello!
                    </SmartLink>
                  </h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default BrandingStudioFooter;
