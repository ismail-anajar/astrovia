type AboutUsAreaProps = {
    title: string;
    lede: string;
};

const AboutUsArea = ({ title, lede }: AboutUsAreaProps) => {
    return (
        <section className="about-us-area about-us-spacing about-page-hero">
            <div className="container">
                <div className="row">
                    <div className="col-xxl-8 offset-xxl-2 col-xl-10">
                        <div className="about-us-title-wrap">
                            <h1 className="about-us-title tp-ff-sequel-medium tp-text-perspective">
                                {title}
                            </h1>
                            <p className="tp-hero-dec about-page-lede">
                                {lede}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsArea;
