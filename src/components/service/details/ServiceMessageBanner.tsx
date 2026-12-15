import { ServiceDetail } from "@/types/service-detail-dt";
import Image from "@/components/shared/AppImage";

interface ServiceMessageBannerProps {
    serviceName: string;
    serviceIndex: string;
    message: ServiceDetail["message"];
}

const ServiceMessageBanner = ({
    serviceName,
    serviceIndex,
    message,
}: ServiceMessageBannerProps) => {
    return (
        <section className="tp-service-message-section">
            <div className="tp-service-message-banner scale-up-img">
                <Image
                    src={message.image.src}
                    alt={message.image.alt}
                    fill
                    className="scale-up"
                    sizes="100vw"
                />
                <div className="tp-service-message-shade" aria-hidden="true" />

                <div className="container tp-service-message-inner">
                    <div className="row">
                        <div className="col-xl-8 col-lg-10">
                            <span className="tp-service-message-eyebrow tp_fade_anim">
                                {message.eyebrow}
                            </span>
                            <h2
                                className="tp-service-message-title tp_fade_anim"
                                data-delay=".2"
                            >
                                {message.title}
                            </h2>
                            <p
                                className="tp-service-message-copy tp_fade_anim"
                                data-delay=".35"
                            >
                                {message.description}
                            </p>
                        </div>
                    </div>

                    <div className="tp-service-message-meta tp_fade_anim" data-delay=".5">
                        <span>Astrovia Agency</span>
                        <span>
                            {serviceIndex} / {serviceName}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServiceMessageBanner;
