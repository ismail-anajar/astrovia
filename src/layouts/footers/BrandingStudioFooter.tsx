import { getSiteSettings } from "@/lib/content";
import { socialLabel } from "@/lib/social";
import { getCurrentYear } from "@/utils/getCurrentYear";
import SmartLink from "@/components/common/SmartLink";
import { ArrowIconTwo, ButtonArrowIcon } from "@/svg/ArrowIcons";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

const BrandingStudioFooter = async () => {
  const settings = await getSiteSettings();
  const year = getCurrentYear();
  const copyright = settings.footerCopyright.replace(/\{year\}/g, String(year));
  const phoneHref = settings.footerPhone.replace(/[^\d+]/g, "");

  return (
    <footer>
      <div className="row  container " style={{ paddingBlock: "80px" }}>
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
      <div className="tp-footer-area mp-footer-style cs-footer-style pt-145 tp-section-bg">
        <div className="container">
          <div className="row">
            <div className="col-xxl-4 col-xl-3 col-lg-4">
              <div className="tp-footer-logo mb-40">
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
            {settings.quickLinks.length > 0 ? (
              <div className="col-xxl-3 col-xl-4 col-lg-8">
                <div className="tp-footer-widget tp-footer-link cs-footer-widget-1 mb-30">
                  <h5 className="tp-footer-subtitle text-white mb-25">
                    Quick links
                  </h5>
                  <div className="tp-hero-social">
                    {settings.quickLinks.map((item) => (
                      <Link key={`${item.label}-${item.href}`} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
            <div className="col-xxl-3 offset-xxl-2 col-xl-4 offset-xl-1">
              <div className="tp-footer-widget cs-footer-widget-2 mb-30">
                {settings.footerTagline ? (
                  <span className="tp-footer-dec text-white">
                    {settings.footerTagline}
                  </span>
                ) : null}
                {settings.footerEmail ? (
                  <h4 className="tp-footer-email tp-ff-sequel-roman text-white">
                    <Link href={`mailto:${settings.footerEmail}`}>
                      {settings.footerEmail}
                    </Link>
                  </h4>
                ) : null}
                {settings.footerPhone ? (
                  <h4 className="tp-footer-email tp-ff-sequel-roman text-white">
                    <Link href={`tel:${phoneHref}`}>
                      {settings.footerPhone}
                    </Link>
                  </h4>
                ) : null}
              </div>
            </div>
          </div>
          <div className="tp-footer-copyright-area tp-about-border mt-65 pt-30 pb-10">
            <div className="row align-items-center">
              {settings.footerPoweredBy || copyright || settings.socialLinks.length > 0 ? (
                <div className="col-12">
                  <div className="tp-footer-copyright-bar mb-20">
                    {settings.footerPoweredBy || copyright ? (
                      <div className="tp-footer-copyright-wrap">
                        {settings.footerPoweredBy ? (
                          <span className="tp-footer-copyright">
                            {settings.footerPoweredBy}
                          </span>
                        ) : null}
                        {settings.footerPoweredBy && copyright ? (
                          <span className="tp-footer-copyright-sep"> / </span>
                        ) : null}
                        {copyright ? (
                          <span className="tp-footer-copyright">
                            {copyright}
                          </span>
                        ) : null}
                      </div>
                    ) : null}
                    {settings.socialLinks.length > 0 ? (
                      <div className="tp-footer-copyright-social">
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
                    ) : null}
                  </div>
                </div>
              ) : null}
              {settings.legalLinks.length > 0 ? (
                <div className="col-12">
                  <div className="tp-footer-legal mb-15">
                    {settings.legalLinks.map((item) => (
                      <Link key={`${item.label}-${item.href}`} href={item.href}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}
              {settings.footerBigText ? (
                <div className="col-12">
                  <div className="tp-title-anim no-animrtion text-center fix pb-15">
                    <h2 className="tp-title-anim-inner cs-footer-bigtitle justify-content-center tp-ff-sequel-heavy-disp text-uppercase text-white">
                      <SmartLink
                        className="tp-title-text"
                        href={settings.footerBigTextHref || "/contact"}
                      >
                        {settings.footerBigText}
                      </SmartLink>
                    </h2>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default BrandingStudioFooter;
