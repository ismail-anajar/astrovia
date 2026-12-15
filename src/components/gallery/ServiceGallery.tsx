import { galleryColumns } from "@/data/gallery-columns-data";
import SmartLink from "../common/SmartLink";
import { ButtonArrowIcon } from "@/svg";
import Image from "@/components/shared/AppImage";
import Link from "next/link";

type ServiceGalleryProps = {
  title?: string;
  link?: string;
  linkLabel?: string;
  images?: string[];
};

const ServiceGallery = ({
  title = "Explore\nThe Portfolio",
  link = "/portfolio",
  linkLabel = "Discover Now",
  images,
}: ServiceGalleryProps) => {
  const sourceImages =
    images && images.length > 0
      ? images
      : galleryColumns.flatMap((column) => column.images);
  const columns = [0, 1, 2].map((offset) => ({
    speed: offset === 1 ? 0.8 : 0.1,
    images: sourceImages.filter((_, index) => index % 3 === offset),
  }));

  return (
    <div className="mg-gallery-area fix mt-100">
      <div className=" ">
        <div className="inner-service-gallery tp-gallery-wrapper">
          <div className="inner-service-gallery-item about-us-history-title-wrap text-center mb-30">
            <h2 className="about-us-history-title tp-ff-sequel-bold-head text-uppercase mb-50">
              {title.split("\n").map((line, index) => (
                <span key={`${line}-${index}`}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </h2>
            <SmartLink
              className="tp-btn tp-btn-white tp-ff-inter text-uppercase"
              href={link}
            >
              <span>
                <span className="text-1">{linkLabel}</span>
                <span className="text-2">{linkLabel}</span>
              </span>
              <i>
                <ButtonArrowIcon />
                <ButtonArrowIcon />
              </i>
            </SmartLink>
          </div>
          <div className="row gx-30">
            {columns.map((column, colIndex) => (
              <div key={colIndex} className="col-lg-4 col-md-4 col-sm-4 col-4">
                <div
                  className="tp-gallery-item-wrapper"
                  data-speed={column.speed}
                >
                  {column.images.map((img, index) => (
                    <div key={index} className="tp-gallery-item mb-30">
                      <Link href="#">
                        <Image
                          width={599}
                          height={617}
                          className="img-fluid w-100"
                          style={{
                            aspectRatio: "599 / 617",
                            objectFit: "cover",
                          }}
                          sizes="(max-width: 991px) 33vw, 30vw"
                          src={img}
                          alt="gallery-image"
                        />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceGallery;
