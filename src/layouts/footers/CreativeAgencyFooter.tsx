import { getSiteSettings } from "@/lib/content";
import { socialLabel } from "@/lib/social";
import BrandLogo from "../../components/common/BrandLogo";
import { getCurrentYear } from "@/utils/getCurrentYear";
import SmartLink from "@/components/common/SmartLink";
import { ArrowIconTwo } from "@/svg/ArrowIcons";
import { ButtonArrowIcon } from "@/svg";
import Link from "next/link";

const CreativeAgencyFooter = async () => {
  const settings = await getSiteSettings();
  const year = getCurrentYear();

  const copyright = settings.footerCopyright.replace(/\{year\}/g, String(year));

  const phoneHref = settings.footerPhone.replace(/[^\d+]/g, "");

  return (
    <footer>
      {/* -- footer area start -- */}
      <div className="tp-footer-area pt-145">
        <div className="container">
          <div className="row">
            <div className="col-xl-7 col-lg-9">
              <div className="tp-footer-title-wrap mb-55">
                <h2 className="tp-section-title tp-text-perspective">
                  Let&apos;s build something amazing together{" "}
                  <span className="tp-about-btn-transform d-inline-block">
                    <SmartLink
                      className="tp-btn tp-btn-border tp-ff-inter"
                      href="/contact-us"
                    >
                      <span>
                        <span className="text-1">Get In Touch</span>
                        <span className="text-2">Get In Touch</span>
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
          </div>

          <div className="tp-about-border pt-100">
            <div className="row">
              <div className="col-xxl-3 col-xl-4 col-lg-6">
                <div
                  className="tp-footer-widget tp-footer-link mb-30 tp_fade_anim"
                  data-delay=".4"
                >
                  <h5 className="tp-footer-subtitle mb-25">Quick links</h5>
                  <div className="tp-hero-social">
                    {settings.quickLinks.map((item) => (
                      <Link key={`${item.label}-${item.href}`} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-xxl-4 col-xl-5 offset-xxl-5 offset-xl-3 col-lg-6">
                <div
                  className="tp-footer-widget ml-40 mb-30 tp_fade_anim"
                  data-delay=".5"
                >
                  {settings.footerTagline && (
                    <span className="tp-footer-dec">
                      {settings.footerTagline}
                    </span>
                  )}

                  {settings.footerEmail && (
                    <h4 className="tp-footer-email tp-ff-sequel-roman">
                      <Link href={`mailto:${settings.footerEmail}`}>
                        {settings.footerEmail}
                      </Link>
                    </h4>
                  )}

                  {settings.footerPhone && (
                    <h4 className="tp-footer-email tp-ff-sequel-roman">
                      <Link href={`tel:${phoneHref}`}>
                        {settings.footerPhone}
                      </Link>
                    </h4>
                  )}
                </div>
              </div>
            </div>

            <div className="row align-items-end mt-35">
              <div className="col-lg-4">
                <div
                  className="tp-header-logo tp-footer-logo mb-30 tp_fade_anim"
                  data-delay=".6"
                >
                  <BrandLogo
                    logo1Width={229}
                    logo1Height={70}
                    logo2Width={229}
                    logo2Height={56}
                  />
                </div>
              </div>

              <div className="col-lg-8">
                <div
                  className="tp-footer-text text-lg-end tp_fade_anim"
                  data-delay=".7"
                >
                  <h2 className="tp-footer-bigtext text-uppercase tp-ff-sequel-bold-head">
                    {settings.footerBigText && (
                      <SmartLink
                        href={settings.footerBigTextHref || "/contact"}
                        className="text-scale-anim"
                      >
                        {settings.footerBigText}
                      </SmartLink>
                    )}
                  </h2>
                </div>
              </div>
            </div>
          </div>

          <div className="tp-footer-copyright-area tp-about-border pt-30 mt-70 pb-10">
            <div className="row align-items-center">
              <div className="col-xl-3 col-lg-5">
                <div className="tp-footer-copyright-wrap mb-20">
                  {settings.footerPoweredBy && (
                    <span className="tp-footer-copyright">
                      {settings.footerPoweredBy}
                    </span>
                  )}
                </div>
              </div>

              <div className="col-xl-6 col-lg-7">
                <div className="tp-footer-copyright-social mb-20">
                  {settings.socialLinks.map((social) => (
                    <Link
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1"
                    >
                      {socialLabel(social.platform)} <ArrowIconTwo />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="col-xl-3">
                <div className="tp-footer-copyright-wrap text-lg-end mb-20">
                  <span className="tp-footer-copyright">{copyright}</span>
                </div>
              </div>

              {settings.legalLinks.length > 0 && (
                <div className="col-12">
                  <div className="tp-footer-legal mb-15">
                    {settings.legalLinks.map((item) => (
                      <Link key={`${item.label}-${item.href}`} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* -- footer area end -- */}
    </footer>
  );
};

export default CreativeAgencyFooter;
