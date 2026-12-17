import type { CSSProperties } from "react";

export type SkeletonVariant =
  | "generic"
  | "home"
  | "portfolio"
  | "portfolio-detail"
  | "services"
  | "service-detail"
  | "team"
  | "team-detail"
  | "faq"
  | "contact"
  | "about"
  | "legal";

type PageLoadingSkeletonProps = {
  variant?: SkeletonVariant;
  detail?: boolean;
};

type Size = number | string;

type SkProps = {
  className?: string;
  width?: Size;
  height?: Size;
  radius?: Size;
  style?: CSSProperties;
};

function Sk({ className, width, height, radius, style }: SkProps) {
  return (
    <span
      aria-hidden="true"
      className={className ? `ast-sk ${className}` : "ast-sk"}
      style={{
        width,
        height,
        borderRadius: radius,
        ...style,
      }}
    />
  );
}

type SkLinesProps = {
  count: number;
  widths?: Size[];
  className?: string;
};

function SkLines({ count, widths, className }: SkLinesProps) {
  return (
    <span
      aria-hidden="true"
      className={
        className ? `ast-sk-lines ${className}` : "ast-sk-lines"
      }
    >
      {Array.from({ length: count }, (_, index) => (
        <Sk
          key={index}
          className="ast-sk-line"
          width={widths?.[index] ?? "100%"}
        />
      ))}
    </span>
  );
}

const LABELS: Record<SkeletonVariant, string> = {
  generic: "Loading page",
  home: "Loading home page",
  portfolio: "Loading portfolio",
  "portfolio-detail": "Loading project",
  services: "Loading services",
  "service-detail": "Loading service",
  team: "Loading team",
  "team-detail": "Loading team member",
  faq: "Loading frequently asked questions",
  contact: "Loading contact page",
  about: "Loading about page",
  legal: "Loading legal page",
};

function FaqSkeletonItem({
  open = false,
  questionWidths,
}: {
  open?: boolean;
  questionWidths: Size[];
}) {
  return (
    <div className="ast-sk-faq-item" aria-hidden="true">
      <div className="ast-sk-faq-row">
        <Sk className="ast-sk-faq-num" />
        <div className="ast-sk-faq-q-wrap">
          {questionWidths.map((width, index) => (
            <Sk key={index} className="ast-sk-faq-q" width={width} />
          ))}
        </div>
        <Sk className="ast-sk-faq-toggle" />
      </div>
      {open ? (
        <SkLines
          count={3}
          widths={["100%", "98%", "62%"]}
          className="ast-sk-faq-answer"
        />
      ) : null}
    </div>
  );
}

function GenericSkeleton() {
  return (
    <section className="ast-sk-generic">
      <div className="container">
        <Sk className="ast-sk-generic-kicker" />
        <Sk className="ast-sk-generic-title" />
        <div className="row ast-sk-generic-grid ast-sk-gx-40">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="col-xl-4 col-lg-6" key={index}>
              <Sk className="ast-sk-generic-card" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeSkeleton() {
  const serviceRowWidths = ["48%", "72%", "88%", "68%", "62%", "55%"];

  return (
    <>
      <section className="ast-sk-home-hero">
        <div className="container">
          <div className="ast-sk-home-hero-title">
            <Sk className="ast-sk-home-hero-line ast-sk-home-hero-line--1" />
            <Sk className="ast-sk-home-hero-line ast-sk-home-hero-line--2" />
          </div>
          <div className="row">
            <div className="col-lg-3 col-md-5">
              <SkLines
                count={3}
                widths={["72%", "100%", "82%"]}
                className="ast-sk-home-hero-desc"
              />
            </div>
            <div className="col-lg-6 col-md-7">
              <div className="ast-sk-home-hero-actions justify-content-md-center">
                <Sk className="ast-sk-home-hero-btn" />
                <Sk className="ast-sk-home-hero-btn ast-sk-home-hero-btn--ghost" />
              </div>
            </div>
            <div className="col-lg-3">
              <div className="ast-sk-home-hero-social">
                <Sk className="ast-sk-home-hero-social-pill" />
                <Sk className="ast-sk-home-hero-social-pill" />
              </div>
            </div>
          </div>
          <div className="ast-sk-home-strip-mobile d-xl-none">
            {Array.from({ length: 4 }, (_, index) => (
              <Sk key={index} className="ast-sk-home-thumb-mobile" />
            ))}
          </div>
        </div>
        <div className="ast-sk-home-strip-wrap d-none d-xl-block">
          <div className="container">
            <div className="ast-sk-home-strip">
              {Array.from({ length: 9 }, (_, index) => (
                <Sk key={index} className="ast-sk-home-thumb" />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-home-about">
        <div className="container">
          <div className="ast-sk-home-about-head">
            <div className="row">
              <div className="col-xxl-10 col-xl-12">
                <Sk className="ast-sk-home-about-title ast-sk-home-about-title--1" />
                <div className="ast-sk-home-about-title-row">
                  <Sk className="ast-sk-home-about-title" />
                  <Sk className="ast-sk-home-about-pill" />
                </div>
              </div>
            </div>
          </div>
          <div className="ast-sk-home-about-border">
            <div className="row">
              <div className="col-lg-4" />
              <div className="col-lg-8">
                <div className="ast-sk-home-about-features">
                  <div className="row ast-sk-gx-80">
                    {Array.from({ length: 2 }, (_, index) => (
                      <div className="col-lg-6 col-md-6" key={index}>
                        <div className="ast-sk-home-feature">
                          <Sk className="ast-sk-home-feature-media" />
                          <Sk
                            className="ast-sk-home-feature-title"
                            width={index === 0 ? "52%" : "46%"}
                          />
                          <SkLines
                            count={3}
                            widths={["100%", "100%", "72%"]}
                            className="ast-sk-home-feature-desc"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-home-services ast-sk-grey">
        <div className="container">
          <div className="ast-sk-home-services-label">
            <Sk className="ast-sk-home-services-label-bar" />
          </div>
          <div className="row">
            <div className="col-lg-4">
              <div className="ast-sk-home-services-media-wrap">
                <Sk className="ast-sk-home-services-media" />
              </div>
            </div>
            <div className="col-lg-8">
              <div className="ast-sk-home-services-list">
                {serviceRowWidths.map((width, index) => (
                  <Sk
                    key={index}
                    className="ast-sk-home-services-row"
                    width={width}
                  />
                ))}
              </div>
              <div className="ast-sk-home-services-cta">
                <Sk className="ast-sk-home-services-btn ast-sk--inverse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-home-portfolio ast-sk-dark">
        <div className="container">
          <div className="ast-sk-home-portfolio-head">
            <div className="row ast-sk-gx-50">
              <div className="col-lg-9">
                <Sk
                  className="ast-sk-home-portfolio-title"
                  width="72%"
                />
                <Sk
                  className="ast-sk-home-portfolio-title"
                  width="58%"
                />
                <div className="ast-sk-home-portfolio-title-row">
                  <Sk className="ast-sk-home-portfolio-title" />
                  <Sk className="ast-sk-home-portfolio-pill ast-sk--outline-light" />
                </div>
              </div>
            </div>
          </div>
          <div className="row ast-sk-gx-50">
            {Array.from({ length: 4 }, (_, index) => (
              <div className="col-lg-6" key={index}>
                <article className="ast-sk-home-project">
                  <div className="ast-sk ast-sk-home-project-media">
                    <Sk className="ast-sk-home-project-index ast-sk--light" />
                    <Sk className="ast-sk-home-project-open ast-sk--outline-light" />
                  </div>
                  <div className="ast-sk-home-project-meta">
                    <Sk
                      className="ast-sk-home-project-name"
                      width={index % 2 === 0 ? "46%" : "54%"}
                    />
                    <Sk
                      className="ast-sk-home-project-sub"
                      width={index % 2 === 0 ? "22%" : "18%"}
                    />
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PortfolioSkeleton() {
  const filterWidths = [68, 98, 130, 132, 126, 118];
  const titleWidths = ["52%", "64%", "44%", "58%", "50%", "66%", "46%"];
  const tagWidths = [
    [56, 64],
    [72, 48],
    [60, 70],
    [50, 60],
    [66, 52],
    [58, 66],
    [54, 62],
  ];

  return (
    <>
      <section className="ast-sk-portfolio-hero">
        <div className="container">
          <div className="ast-sk-portfolio-hero-inner">
            <span className="ast-sk-subtitle" aria-hidden="true">
              <span className="ast-sk-subtitle-dot" />
              <Sk className="ast-sk-subtitle-bar" />
            </span>
            <Sk className="ast-sk-portfolio-hero-line ast-sk-portfolio-hero-line--1" />
            <Sk className="ast-sk-portfolio-hero-line ast-sk-portfolio-hero-line--2" />
          </div>
        </div>
      </section>

      <section className="ast-sk-portfolio-list">
        <div className="container">
          <div className="ast-sk-portfolio-filters">
            {filterWidths.map((width, index) => (
              <Sk
                key={index}
                className={
                  index === 0
                    ? "ast-sk-portfolio-filter ast-sk-portfolio-filter--active"
                    : "ast-sk-portfolio-filter ast-sk--outline"
                }
                width={width}
              />
            ))}
          </div>
          <div className="row ast-sk-gx-40">
            {Array.from({ length: 7 }, (_, index) => (
              <div className="col-xl-4 col-lg-6" key={index}>
                <article className="ast-sk-portfolio-card">
                  <Sk className="ast-sk-portfolio-card-thumb" />
                  <div className="ast-sk-portfolio-card-meta">
                    <Sk
                      className="ast-sk-portfolio-card-title"
                      width={titleWidths[index]}
                    />
                    <div className="ast-sk-portfolio-card-tags">
                      <Sk
                        className="ast-sk-portfolio-card-tag ast-sk--outline"
                        width={tagWidths[index][0]}
                      />
                      <Sk
                        className="ast-sk-portfolio-card-tag ast-sk--outline"
                        width={tagWidths[index][1]}
                      />
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function PortfolioDetailSkeleton() {
  return (
    <>
      <section className="ast-sk-case-hero">
        <div className="ast-sk-case-container ast-sk-case-hero-inner">
          <div className="ast-sk-case-hero-top">
            <Sk className="ast-sk-case-hero-back" />
          </div>
          <div aria-hidden="true" />
          <div className="ast-sk-case-hero-bottom">
            <Sk className="ast-sk-case-hero-title" />
          </div>
        </div>
      </section>

      <section className="ast-sk-case-intro">
        <div className="ast-sk-case-container">
          <div className="ast-sk-case-intro-grid">
            <div className="ast-sk-case-intro-story">
              <Sk className="ast-sk-case-intro-label" />
              <SkLines
                count={2}
                widths={["100%", "88%"]}
                className="ast-sk-case-intro-lead"
              />
              <SkLines
                count={3}
                widths={["100%", "100%", "72%"]}
                className="ast-sk-case-intro-body"
              />
            </div>
            <dl className="ast-sk-case-intro-meta">
              <div>
                <Sk className="ast-sk-case-intro-dt" />
                <Sk className="ast-sk-case-intro-dd" width="86%" />
              </div>
              <div>
                <Sk className="ast-sk-case-intro-dt" />
                <Sk className="ast-sk-case-intro-dd" width="72%" />
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="ast-sk-case-gallery">
        <div className="ast-sk-case-container">
          <div className="ast-sk-case-gallery-grid">
            <Sk className="ast-sk-case-gallery-item ast-sk-case-gallery-item--wide" />
            <Sk className="ast-sk-case-gallery-item ast-sk-case-gallery-item--portrait" />
            <Sk className="ast-sk-case-gallery-item ast-sk-case-gallery-item--portrait" />
            <Sk className="ast-sk-case-gallery-item ast-sk-case-gallery-item--solo" />
          </div>
        </div>
      </section>

      <section className="ast-sk-case-related">
        <div className="ast-sk-case-container">
          <div className="ast-sk-case-related-head">
            <Sk className="ast-sk-case-related-title" />
            <div className="ast-sk-case-related-nav">
              <Sk className="ast-sk-case-related-arrow" />
              <Sk className="ast-sk-case-related-arrow" />
            </div>
          </div>
          <div className="ast-sk-case-related-track">
            {Array.from({ length: 3 }, (_, index) => (
              <article className="ast-sk-case-related-card" key={index}>
                <Sk className="ast-sk-case-related-media" />
                <div className="ast-sk-case-related-info">
                  <Sk className="ast-sk-case-related-name" width="55%" />
                  <Sk className="ast-sk-case-related-tag" width="35%" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ServicesSkeleton() {
  const serviceRowWidths = ["48%", "72%", "88%", "68%", "62%", "55%"];

  return (
    <>
      <section className="ast-sk-services-intro">
        <div className="container">
          <div className="row">
            <div className="col-xxl-8 offset-xxl-2 col-xl-10">
              <div className="ast-sk-services-intro-title">
                <Sk className="ast-sk-services-intro-line ast-sk-services-intro-line--1" />
                <Sk className="ast-sk-services-intro-line ast-sk-services-intro-line--2" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="ast-sk-services-scroll">
        <div className="container">
          <div className="row">
            <div className="col-sm-6">
              <div className="ast-sk-services-scroll-inner">
                <Sk className="ast-sk-services-scroll-bar" />
                <Sk className="ast-sk-services-scroll-arrow" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <Sk className="ast-sk-banner" />

      <section className="ast-sk-services-list ast-sk-grey">
        <div className="container">
          <div className="ast-sk-services-list-title">
            <Sk className="ast-sk-title-72" width="94%" />
            <Sk className="ast-sk-title-72" width="78%" />
            <Sk className="ast-sk-title-72" width="55%" />
          </div>
          <div className="ast-sk-services-list-border">
            <div className="row">
              <div className="col-lg-4">
                <Sk className="ast-sk-services-list-media" />
              </div>
              <div className="col-lg-8">
                <div className="ast-sk-services-list-rows">
                  {serviceRowWidths.map((width, index) => (
                    <Sk
                      key={index}
                      className="ast-sk-services-list-row"
                      width={width}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-services-gallery">
        <div className="ast-sk-services-gallery-inner">
          <div className="ast-sk-services-gallery-cols">
            <div className="row ast-sk-gx-30">
              {Array.from({ length: 3 }, (_, colIndex) => (
                <div
                  className="col-lg-4 col-md-4 col-sm-4 col-4"
                  key={colIndex}
                >
                  {Array.from({ length: 4 }, (_, rowIndex) => (
                    <Sk
                      key={rowIndex}
                      className="ast-sk-services-gallery-item"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="ast-sk-services-gallery-overlay">
            <div className="ast-sk-services-gallery-title-wrap">
              <Sk className="ast-sk-services-gallery-title" />
              <Sk className="ast-sk-services-gallery-title ast-sk-services-gallery-title--2" />
              <Sk className="ast-sk-services-gallery-btn ast-sk--white" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ServiceDetailSkeleton() {
  const serviceFaqQuestions: Size[][] = [
    ["72%"],
    ["64%"],
    ["78%"],
    ["58%"],
    ["68%"],
  ];

  return (
    <>
      <section className="ast-sk-sd-hero">
        <div className="container">
          <div className="row align-items-start">
            <div className="col-xl-2 col-lg-4">
              <div className="ast-sk-sd-hero-crumb">
                <span className="ast-sk-sd-hero-crumb-dot" />
                <Sk className="ast-sk-sd-hero-crumb-bar" />
              </div>
              <div className="ast-sk-sd-hero-index d-none d-xl-flex">
                <Sk className="ast-sk-sd-hero-index-num ast-sk--outline" />
                <Sk className="ast-sk-sd-hero-index-total" />
              </div>
            </div>
            <div className="col-xl-6 col-lg-8">
              <div className="ast-sk-sd-hero-title">
                <Sk className="ast-sk-sd-hero-title-line ast-sk-sd-hero-title-line--1" />
                <Sk className="ast-sk-sd-hero-title-line ast-sk-sd-hero-title-line--2" />
              </div>
              <SkLines
                count={3}
                widths={["100%", "100%", "46%"]}
                className="ast-sk-sd-hero-intro"
              />
              <div className="ast-sk-sd-hero-tags">
                {[140, 124, 142].map((width, index) => (
                  <Sk
                    key={index}
                    className="ast-sk-sd-hero-tag ast-sk--outline"
                    width={width}
                  />
                ))}
              </div>
              <Sk className="ast-sk-sd-hero-cta ast-sk--inverse" />
            </div>
            <div className="col-xl-4">
              <div className="ast-sk ast-sk-sd-hero-media">
                <div className="ast-sk-sd-hero-media-badge">
                  <Sk className="ast-sk-sd-hero-badge-bar" width={84} />
                  <Sk className="ast-sk-sd-hero-badge-bar" width={48} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Sk className="ast-sk-banner" />

      <section className="ast-sk-sd-process">
        <div className="container">
          <div className="ast-sk-sd-process-head">
            <div>
              <div className="ast-sk-sd-eyebrow">
                <span className="ast-sk-sd-eyebrow-dot" />
                <Sk className="ast-sk-sd-eyebrow-bar" />
              </div>
              <div className="ast-sk-sd-process-title">
                <Sk className="ast-sk-title-72" width="80%" />
                <Sk className="ast-sk-title-72" width="55%" />
              </div>
            </div>
            <SkLines
              count={3}
              widths={["100%", "100%", "72%"]}
              className="ast-sk-sd-process-intro"
            />
          </div>
          <div className="ast-sk-sd-process-track">
            {Array.from({ length: 5 }, (_, index) => (
              <div className="ast-sk-sd-process-step" key={index}>
                <Sk className="ast-sk-sd-step-num ast-sk--outline" />
                <div className="ast-sk-sd-step-body">
                  <span className="ast-sk-sd-step-dot" />
                  <Sk className="ast-sk-sd-step-title" width="72%" />
                  <SkLines
                    count={3}
                    widths={["100%", "100%", "68%"]}
                    className="ast-sk-sd-step-desc"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ast-sk-sd-offerings ast-sk-grey">
        <div className="container">
          <div className="ast-sk-sd-offerings-head">
            <div className="row align-items-end">
              <div className="col-xl-7 col-lg-7">
                <div className="ast-sk-sd-eyebrow">
                  <span className="ast-sk-sd-eyebrow-dot" />
                  <Sk className="ast-sk-sd-eyebrow-bar" />
                </div>
                <div className="ast-sk-sd-offerings-title">
                  <Sk className="ast-sk-title-72" width="80%" />
                  <Sk className="ast-sk-title-72" width="55%" />
                </div>
              </div>
              <div className="col-xl-4 offset-xl-1 col-lg-5">
                <div className="ast-sk-sd-section-copy">
                  <SkLines count={3} widths={["100%", "100%", "76%"]} />
                </div>
              </div>
            </div>
          </div>
          <div className="ast-sk-sd-offerings-grid">
            {Array.from({ length: 6 }, (_, index) => (
              <article className="ast-sk-sd-offerings-offering" key={index}>
                <div className="ast-sk-sd-offerings-offering-top">
                  <Sk className="ast-sk-sd-offerings-offering-count" />
                  <Sk className="ast-sk-sd-offerings-offering-mark ast-sk--outline" />
                </div>
                <Sk
                  className="ast-sk-sd-offerings-offering-title"
                  width="68%"
                />
                <SkLines
                  count={3}
                  widths={["100%", "100%", "74%"]}
                  className="ast-sk-sd-offerings-offering-desc"
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ast-sk-sd-faq">
        <div className="container">
          <div className="row">
            <div className="col-xxl-5 col-xl-3">
              <div className="ast-sk-sd-faq-aside-head">
                <span className="ast-sk-sd-eyebrow-dot" />
                <Sk className="ast-sk-sd-eyebrow-bar" />
              </div>
              <div className="ast-sk-sd-faq-aside d-none d-xl-flex">
                <Sk
                  className="ast-sk-sd-faq-aside-line"
                  width="100%"
                />
                <Sk
                  className="ast-sk-sd-faq-aside-line"
                  width="78%"
                />
              </div>
            </div>
            <div className="col-xxl-7 col-xl-9">
              <div className="ast-sk-sd-faq-main">
                <div className="ast-sk-sd-faq-title">
                  <Sk className="ast-sk-title-72" width="80%" />
                  <Sk className="ast-sk-title-72" width="58%" />
                </div>
              </div>
              <div className="ast-sk-faq-list">
                {serviceFaqQuestions.map((questionWidths, index) => (
                  <FaqSkeletonItem
                    key={index}
                    open={index === 0}
                    questionWidths={questionWidths}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-sd-message ast-sk-dark">
        <div className="ast-sk-sd-message-inner">
          <div className="container">
            <Sk className="ast-sk-sd-message-eyebrow ast-sk--accent" />
            <div className="ast-sk-sd-message-title">
              <Sk
                className="ast-sk-sd-message-title-line ast-sk--white"
                width="88%"
              />
              <Sk
                className="ast-sk-sd-message-title-line ast-sk--white"
                width="64%"
              />
            </div>
            <SkLines
              count={2}
              widths={["100%", "72%"]}
              className="ast-sk-sd-message-copy"
            />
            <div className="ast-sk-sd-message-meta">
              <Sk
                className="ast-sk-sd-message-meta-bar"
                width={120}
              />
              <Sk
                className="ast-sk-sd-message-meta-bar"
                width={150}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-sd-cta ast-sk-dark">
        <div className="container">
          <div className="row">
            <div className="col-xl-8 col-lg-8">
              <Sk className="ast-sk-sd-cta-eyebrow ast-sk--accent" />
              <div className="ast-sk-sd-cta-title">
                <Sk
                  className="ast-sk-sd-cta-title-line ast-sk--white"
                  width="88%"
                />
                <Sk
                  className="ast-sk-sd-cta-title-line ast-sk--white"
                  width="68%"
                />
              </div>
              <SkLines
                count={2}
                widths={["100%", "78%"]}
                className="ast-sk-sd-cta-desc"
              />
              <Sk className="ast-sk-sd-cta-btn ast-sk--white" />
            </div>
            <div className="col-xl-4 col-lg-4">
              <div className="ast-sk-sd-cta-nav">
                <Sk className="ast-sk-sd-cta-nav-title" />
                {Array.from({ length: 6 }, (_, index) => (
                  <div className="ast-sk-sd-cta-nav-row" key={index}>
                    <Sk
                      className="ast-sk-sd-cta-nav-name"
                      width={`${55 + (index % 3) * 10}%`}
                    />
                    <Sk className="ast-sk-sd-cta-nav-arrow" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="ast-sk-sd-cta-bottom">
            <Sk className="ast-sk-sd-cta-bottom-bar" width={140} />
            <Sk className="ast-sk-sd-cta-bottom-bar" width={180} />
          </div>
        </div>
      </section>
    </>
  );
}

function TeamSkeleton() {
  return (
    <>
      <section className="ast-sk-team-hero">
        <div className="container">
          <div className="ast-sk-team-hero-inner">
            <div className="ast-sk-team-hero-title">
              <Sk className="ast-sk-team-hero-line ast-sk-team-hero-line--1" />
              <Sk className="ast-sk-team-hero-line ast-sk-team-hero-line--2" />
            </div>
            <div className="ast-sk-team-hero-crumb">
              <Sk className="ast-sk-team-hero-crumb-bar" width={70} />
              <span className="ast-sk-team-hero-crumb-dot" />
              <Sk className="ast-sk-team-hero-crumb-bar" width={96} />
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-team-grid">
        <div className="container">
          <div className="row">
            {Array.from({ length: 9 }, (_, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <article className="ast-sk-team-card">
                  <Sk className="ast-sk-team-card-thumb" />
                  <Sk
                    className="ast-sk-team-card-name"
                    width={index % 2 === 0 ? "58%" : "52%"}
                  />
                  <Sk
                    className="ast-sk-team-card-role"
                    width={index % 2 === 0 ? "38%" : "44%"}
                  />
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TeamDetailSkeleton() {
  return (
    <section className="ast-sk-td">
      <div className="container">
        <div className="row">
          <div className="col-lg-6">
            <div className="ast-sk-td-media-wrap">
              <Sk className="ast-sk-td-media" />
            </div>
          </div>
          <div className="col-xxl-5 col-xl-6 col-lg-6">
            <div className="ast-sk-td-content">
              <div className="ast-sk-td-name">
                <Sk className="ast-sk-td-name-line" width="52%" />
                <Sk className="ast-sk-td-name-line" width="45%" />
              </div>
              <Sk className="ast-sk-td-role" />
              <SkLines
                count={6}
                widths={["100%", "100%", "96%", "100%", "92%", "60%"]}
                className="ast-sk-td-desc"
              />
              <div className="ast-sk-td-more">
                <Sk className="ast-sk-td-more-title" />
                {["140px", "110px", "150px"].map((width, index) => (
                  <div className="ast-sk-td-more-row" key={index}>
                    <Sk className="ast-sk-td-more-label" />
                    <Sk className="ast-sk-td-more-value" width={width} />
                  </div>
                ))}
              </div>
              <div className="ast-sk-td-skills">
                <Sk className="ast-sk-td-skills-title" />
                <div className="ast-sk-td-tags">
                  {[85, 100, 120, 92, 110, 80].map((width, index) => (
                    <Sk
                      key={index}
                      className="ast-sk-td-tag ast-sk--outline"
                      width={width}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqSkeleton() {
  const questions: Size[][] = [
    ["62%"],
    ["70%"],
    ["56%"],
    ["64%", "42%"],
    ["72%"],
    ["50%"],
    ["66%"],
    ["58%"],
    ["74%"],
    ["54%"],
  ];

  return (
    <>
      <section className="ast-sk-faq-hero">
        <div className="container">
          <div className="ast-sk-faq-hero-border">
            <div className="row align-items-end">
              <div className="col-lg-9">
                <div className="ast-sk-faq-hero-main">
                  <span className="ast-sk-subtitle" aria-hidden="true">
                    <span className="ast-sk-subtitle-dot" />
                    <Sk className="ast-sk-subtitle-bar" />
                  </span>
                  <div className="ast-sk-faq-hero-title">
                    <Sk className="ast-sk-faq-hero-line ast-sk-faq-hero-line--1" />
                    <Sk className="ast-sk-faq-hero-line ast-sk-faq-hero-line--2" />
                  </div>
                </div>
              </div>
              <div className="col-lg-3">
                <div className="ast-sk-faq-hero-scroll">
                  <Sk className="ast-sk-faq-hero-scroll-bar" />
                  <Sk className="ast-sk-faq-hero-scroll-arrow" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-faq-body">
        <div className="container">
          <div className="row">
            <div className="col-xxl-4 col-xl-3">
              <div className="ast-sk-faq-body-aside">
                <span className="ast-sk-subtitle" aria-hidden="true">
                  <span className="ast-sk-subtitle-dot" />
                  <Sk className="ast-sk-subtitle-bar ast-sk-faq-body-aside-bar" />
                </span>
              </div>
            </div>
            <div className="col-xxl-8 col-xl-9">
              <div className="ast-sk-faq-body-main">
                <div className="ast-sk-faq-body-title">
                  <Sk className="ast-sk-title-72" width="62%" />
                  <Sk className="ast-sk-title-72" width="58%" />
                </div>
              </div>
              <div className="ast-sk-faq-list">
                {questions.map((questionWidths, index) => (
                  <FaqSkeletonItem
                    key={index}
                    open={index === 0}
                    questionWidths={questionWidths}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactSkeleton() {
  const interestWidths = [138, 172, 222, 174, 176, 166];
  const budgetWidths = [120, 132, 144, 156, 166];

  return (
    <section className="ast-sk-contact">
      <div className="container">
        <div className="row">
          <div className="col-xl-6">
            <div className="ast-sk-contact-head">
              <div className="ast-sk-contact-title">
                <Sk className="ast-sk-title-72" width="83%" />
                <Sk className="ast-sk-title-72" width="74%" />
              </div>
              <div className="ast-sk-contact-cats">
                {[58, 56].map((width, index) => (
                  <span className="ast-sk-contact-cat" key={index}>
                    <span className="ast-sk-contact-cat-dot" />
                    <Sk className="ast-sk-contact-cat-bar" width={width} />
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="col-xl-6">
            <div className="ast-sk-contact-form">
              <Sk className="ast-sk-contact-form-title" />
              {Array.from({ length: 4 }, (_, index) => (
                <Sk
                  key={index}
                  className="ast-sk-contact-input ast-sk-grey"
                />
              ))}
              <Sk className="ast-sk-contact-input ast-sk-contact-input--last ast-sk-grey" />

              <Sk className="ast-sk-contact-form-title" />
              <div className="ast-sk-contact-chips ast-sk-contact-chips--interests">
                {interestWidths.map((width, index) => (
                  <Sk
                    key={index}
                    className="ast-sk-contact-chip"
                    width={width}
                  />
                ))}
              </div>

              <Sk
                className="ast-sk-contact-form-title"
                width={150}
              />
              <div className="ast-sk-contact-chips ast-sk-contact-chips--budget">
                {budgetWidths.map((width, index) => (
                  <Sk
                    key={index}
                    className="ast-sk-contact-chip"
                    width={width}
                  />
                ))}
              </div>

              <Sk className="ast-sk-contact-input ast-sk-grey" />
              <Sk className="ast-sk-contact-input ast-sk-contact-input--last ast-sk-grey" />
              <Sk className="ast-sk-contact-textarea ast-sk-grey" />
              <Sk className="ast-sk-contact-submit ast-sk--primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSkeleton() {
  return (
    <>
      <section className="ast-sk-about-hero">
        <div className="container">
          <div className="row">
            <div className="col-xxl-8 offset-xxl-2 col-xl-10">
              <Sk className="ast-sk-about-hero-title" />
              <SkLines
                count={2}
                widths={["100%", "78%"]}
                className="ast-sk-about-hero-lede"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-about-workstrip">
        <div className="ast-sk-about-slider">
          {Array.from({ length: 3 }, (_, index) => (
            <Sk key={index} className="ast-sk-about-slide" />
          ))}
        </div>
      </section>

      <section className="ast-sk-about-approach">
        <div className="container">
          <div className="ast-sk-about-approach-head">
            <div className="ast-sk-about-approach-heading">
              <Sk className="ast-sk-about-approach-eyebrow ast-sk--accent" />
              <Sk className="ast-sk-about-approach-title" />
            </div>
            <SkLines
              count={3}
              widths={["100%", "100%", "78%"]}
              className="ast-sk-about-approach-copy"
            />
          </div>
          <div className="ast-sk-about-features">
            {Array.from({ length: 2 }, (_, index) => (
              <article className="ast-sk-about-feature" key={index}>
                <Sk className="ast-sk-about-feature-image" />
                <div className="ast-sk-about-feature-copy">
                  <Sk className="ast-sk-about-feature-num ast-sk--accent" />
                  <div className="ast-sk-about-feature-text">
                    <Sk
                      className="ast-sk-about-feature-title"
                      width={index === 0 ? "56%" : "48%"}
                    />
                    <SkLines
                      count={2}
                      widths={["100%", "76%"]}
                      className="ast-sk-about-feature-desc"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="ast-sk-about-caps">
            {[115, 78, 108, 145].map((width, index) => (
              <Sk
                key={index}
                className="ast-sk-about-cap ast-sk--outline"
                width={width}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="ast-sk-about-team ast-sk-dark">
        <div className="container">
          <div className="ast-sk-about-team-head">
            <div className="ast-sk-about-team-heading">
              <Sk className="ast-sk-about-team-eyebrow ast-sk--accent" />
              <Sk className="ast-sk-about-team-title" />
            </div>
            <Sk className="ast-sk-about-team-cta ast-sk--white" />
          </div>
        </div>
        <div className="ast-sk-about-team-slider">
          {Array.from({ length: 3 }, (_, index) => (
            <Sk key={index} className="ast-sk-about-team-slide" />
          ))}
        </div>
      </section>

      <section className="ast-sk-about-history ast-sk-dark">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--1" />
            </div>
            <div className="col-lg-5 offset-lg-1 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--2" />
            </div>
            <div className="col-lg-3 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--3" />
            </div>
            <div className="col-lg-3 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--4" />
            </div>
            <div className="col-lg-6">
              <div className="ast-sk-about-history-title-wrap">
                <div className="ast-sk-about-history-title-lines">
                  <Sk className="ast-sk-about-history-title-line" />
                  <Sk className="ast-sk-about-history-title-line" />
                  <Sk className="ast-sk-about-history-title-line" />
                </div>
                <Sk className="ast-sk-about-history-btn ast-sk--white" />
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--5" />
            </div>
            <div className="col-xl-4 offset-xl-2 col-lg-6 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--6" />
            </div>
            <div className="col-lg-6 col-6">
              <Sk className="ast-sk-about-history-img ast-sk-about-history-img--7" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function LegalSkeleton() {
  const sections: Array<{
    titleWidth: string;
    lines: Size[];
    bullets?: Size[];
  }> = [
    {
      titleWidth: "40%",
      lines: ["100%", "96%", "72%"],
      bullets: ["88%", "74%", "82%"],
    },
    {
      titleWidth: "32%",
      lines: ["100%", "98%", "64%"],
    },
    {
      titleWidth: "46%",
      lines: ["100%", "88%"],
      bullets: ["92%", "78%"],
    },
    {
      titleWidth: "36%",
      lines: ["100%", "92%"],
    },
  ];

  return (
    <>
      <section className="ast-sk-legal-hero">
        <div className="container">
          <div className="ast-sk-legal-hero-border">
            <div className="row">
              <div className="col-xxl-9 col-xl-10">
                <span className="ast-sk-subtitle" aria-hidden="true">
                  <span className="ast-sk-subtitle-dot" />
                  <Sk className="ast-sk-legal-hero-subtitle" />
                </span>
                <Sk className="ast-sk-legal-hero-title" />
                <div className="ast-sk-legal-hero-updated">
                  <span className="ast-sk-legal-hero-dot" />
                  <Sk className="ast-sk-legal-hero-updated-bar" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ast-sk-legal-body">
        <div className="container">
          <div className="row">
            <div className="col-xxl-8 offset-xxl-2 col-xl-10">
              <SkLines
                count={4}
                widths={["100%", "96%", "100%", "62%"]}
                className="ast-sk-legal-body-intro"
              />
              {sections.map((section, index) => (
                <div className="ast-sk-legal-body-section" key={index}>
                  <Sk
                    className="ast-sk-legal-body-section-title"
                    width={section.titleWidth}
                  />
                  <SkLines
                    count={section.lines.length}
                    widths={section.lines}
                    className="ast-sk-legal-body-section-copy"
                  />
                  {section.bullets ? (
                    <div className="ast-sk-legal-body-bullets">
                      {section.bullets.map((width, bulletIndex) => (
                        <div
                          className="ast-sk-legal-body-bullet"
                          key={bulletIndex}
                        >
                          <span className="ast-sk-legal-body-bullet-dot" />
                          <Sk
                            className="ast-sk-legal-body-bullet-bar"
                            width={width}
                          />
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}

              <div className="ast-sk-legal-body-contact">
                <Sk className="ast-sk-legal-body-contact-title" />
                <SkLines
                  count={2}
                  widths={["100%", "72%"]}
                  className="ast-sk-legal-body-contact-copy"
                />
              </div>
              <div className="ast-sk-legal-body-related">
                <Sk
                  className="ast-sk-legal-body-related-link ast-sk--outline"
                  width={130}
                />
                <Sk
                  className="ast-sk-legal-body-related-link ast-sk--outline"
                  width={150}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function renderVariant(variant: SkeletonVariant) {
  switch (variant) {
    case "home":
      return <HomeSkeleton />;
    case "portfolio":
      return <PortfolioSkeleton />;
    case "portfolio-detail":
      return <PortfolioDetailSkeleton />;
    case "services":
      return <ServicesSkeleton />;
    case "service-detail":
      return <ServiceDetailSkeleton />;
    case "team":
      return <TeamSkeleton />;
    case "team-detail":
      return <TeamDetailSkeleton />;
    case "faq":
      return <FaqSkeleton />;
    case "contact":
      return <ContactSkeleton />;
    case "about":
      return <AboutSkeleton />;
    case "legal":
      return <LegalSkeleton />;
    case "generic":
    default:
      return <GenericSkeleton />;
  }
}

export default function PageLoadingSkeleton({
  variant,
  detail = false,
}: PageLoadingSkeletonProps) {
  const resolved: SkeletonVariant =
    variant ?? (detail ? "service-detail" : "generic");

  return (
    <main
      className={`ast-sk-page ast-sk-page--${resolved}`}
      aria-busy="true"
      aria-label={LABELS[resolved]}
    >
      {renderVariant(resolved)}
    </main>
  );
}
