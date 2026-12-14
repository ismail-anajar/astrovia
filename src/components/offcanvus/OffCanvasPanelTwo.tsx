"use client";
import { useState } from "react";
import BrandLogo from "@/components/common/BrandLogo";
import { siteConfig } from "@/config/site";
import StickyMainMenu from "../layout/StickyMainMenu";
import useGlobalContext from "@/hooks/useContext";
import { CroseIconTwo } from "@/svg";
import SocialIcon from "@/components/offcanvus/SocialIcon";
import { socialLabel } from "@/lib/social";
import type { SocialLink } from "@/types/site-content";
import Link from "next/link";

const OffCanvasPanelTwo = ({
  socialLinks = [],
  contactEmail,
}: {
  socialLinks?: SocialLink[];
  contactEmail?: string;
}) => {
  const { isSecondaryOffcanvasOpen, toggleSecondaryOffcanvas } =
    useGlobalContext();
  const email = contactEmail || siteConfig.email;
  const [menuOpenTemp, setMenuOpenTemp] = useState(false);

  const handleClose = () => {
    toggleSecondaryOffcanvas();

    setMenuOpenTemp(true);

    setTimeout(() => {
      setMenuOpenTemp(false);
    }, 2000);
  };

  return (
    <div
      className={`tp-offcanvas-2-area p-relative 
            ${isSecondaryOffcanvasOpen ? "menu-open" : ""} 
            ${menuOpenTemp ? "menu-open-temp" : ""}`}
    >
      <div className="offcanvas-bg"></div>

      <div className="tp-offcanvas-2-wrapper offcanvas-menu">
        <div className="tp-offcanvas-2-left">
          <div className="tp-header-logo d-flex justify-content-between align-items-center mb-50">
            <BrandLogo
              logo1Width={170}
              logo1Height={48}
              logo2Width={170}
              logo2Height={41}
            />
            <span
              onClick={handleClose}
              className={`hamburger-close-btn ${
                isSecondaryOffcanvasOpen ? "active" : ""
              }`}
            >
              <CroseIconTwo />
            </span>
          </div>

          <div className="tp-offcanvas-menu counter-row">
            <nav>
              <StickyMainMenu onClose={handleClose} />
            </nav>
          </div>

          <div className="tp-offcanvas-2-bottom">
            <div className="tp-offcanvas-2-contact">
              <span className="tp-offcanvas-2-label">Have a project?</span>
              <Link
                className="tp-offcanvas-2-mail"
                href={`mailto:${email}`}
              >
                {email}
              </Link>
            </div>
            {socialLinks.length > 0 ? (
              <div className="tp-offcanvas-2-social">
                <span className="tp-offcanvas-2-label">Follow</span>
                <div className="tp-offcanvas-2-social-links">
                  {socialLinks.map((social) => (
                    <Link
                      key={`${social.platform}-${social.url}`}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Astrovia on ${socialLabel(social.platform)}`}
                    >
                      <SocialIcon platform={social.platform} />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          <span
            onClick={handleClose}
            className="hamburger-close-btn hamburger-mobile-close-btn d-md-none"
          >
            CLOSE
          </span>
        </div>
      </div>
    </div>
  );
};

export default OffCanvasPanelTwo;
