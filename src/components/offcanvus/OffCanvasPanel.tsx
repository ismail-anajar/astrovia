"use client";
import {
  BehanceIcon,
  CroseIcon,
  DribbleIcon,
  InstragramIcon,
  YoutubeIcon,
} from "@/svg";
import { siteConfig } from "@/config/site";
import PhotoProviderWrapper from "@/provider/PhotoProviderWrapper";
import BrandLogo from "@/components/common/BrandLogo";
import useGlobalContext from "@/hooks/useContext";
import MobileMenus from "../layout/MobileMenus";
import { PhotoView } from "react-photo-view";
import Image from "next/image";
import Link from "next/link";

const galleryImages = [
  {
    id: 1,
    imgSrc: "/assets/img/offcanvas/offcanvas-1.jpg",
    alt: "Xcopy brand identity",
  },
  {
    id: 2,
    imgSrc: "/assets/img/offcanvas/offcanvas-2.jpg",
    alt: "BMD brand identity",
  },
  {
    id: 3,
    imgSrc: "/assets/img/offcanvas/offcanvas-3.jpg",
    alt: "Grandezza brand identity",
  },
  {
    id: 4,
    imgSrc: "/assets/img/offcanvas/offcanvas-4.jpg",
    alt: "La Blanche brand identity",
  },
];

const OffCanvasPanel = () => {
  const { isPrimaryOffcanvasOpen, togglePrimaryOffcanvas } = useGlobalContext();

  return (
    <>
      <div className="tp-offcanvas-area">
        <div
          className={`tp-offcanvas ${isPrimaryOffcanvasOpen ? "opened" : ""}`}
        >
          <div className="tp-offcanvas-top d-flex align-items-center justify-content-between">
            <div className="tp-offcanvas-logo">
              <BrandLogo />
            </div>
            <div className="tp-offcanvas-close-btn">
              <button onClick={togglePrimaryOffcanvas} className="close-btn">
                <CroseIcon />
              </button>
            </div>
          </div>
          <div className="tp-offcanvas-content d-none d-xl-block">
            <h3 className="tp-offcanvas-title">Hello There!</h3>
            <p>
              We build websites, apps &amp; campaigns that actually move the
              needle for growing brands.
            </p>
          </div>
          <div className="tp-offcanvas-menu d-xl-none">
            <nav>
              <MobileMenus />
            </nav>
          </div>
          <div className="tp-offcanvas-gallery d-none d-xl-block">
            <h3 className="tp-offcanvas-title sm">Selected Work</h3>
            <div className="row gx-2">
              <PhotoProviderWrapper>
                {galleryImages.map((image) => (
                  <div className="col-md-3 col-3" key={image.id}>
                    <div className="tp-offcanvas-gallery-img fix">
                      <PhotoView src={image.imgSrc}>
                        <Image
                          style={{ width: "auto", height: "auto" }}
                          width={82}
                          height={82}
                          src={image.imgSrc}
                          alt={image.alt}
                        />
                      </PhotoView>
                    </div>
                  </div>
                ))}
              </PhotoProviderWrapper>
            </div>
          </div>
          <div className="tp-offcanvas-contact">
            <h3 className="tp-offcanvas-title sm">Information</h3>
            <ul>
              <li>
                <Link href={`mailto:${siteConfig.email}`}>
                  {siteConfig.email}
                </Link>
              </li>
              <li>
                <Link href="/contact">Start a project</Link>
              </li>
              <li>
                <Link href="/about-us">About the studio</Link>
              </li>
            </ul>
          </div>
          <div className="tp-offcanvas-social">
            <h3 className="tp-offcanvas-title sm">Follow Us</h3>
            <ul>
              <li>
                <Link href="#" aria-label="Astrovia on Instagram">
                  <InstragramIcon />
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="Astrovia on Dribbble">
                  <DribbleIcon />
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="Astrovia on Behance">
                  <BehanceIcon />
                </Link>
              </li>
              <li>
                <Link href="#" aria-label="Astrovia on YouTube">
                  <YoutubeIcon />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* overlay */}
      <div
        onClick={togglePrimaryOffcanvas}
        className={`body-overlay ${isPrimaryOffcanvasOpen ? "apply" : ""}`}
      />
    </>
  );
};

export default OffCanvasPanel;
