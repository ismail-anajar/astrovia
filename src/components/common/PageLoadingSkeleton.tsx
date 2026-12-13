type PageLoadingSkeletonProps = {
  detail?: boolean;
};

export default function PageLoadingSkeleton({
  detail = false,
}: PageLoadingSkeletonProps) {
  if (detail) {
    return (
      <main className="astro-loading" aria-busy="true" aria-label="Loading page">
        <div className="container py-5">
          <div className="astro-skeleton astro-skeleton-line mb-4" />
          <div className="astro-skeleton astro-skeleton-title mb-4" />
          <div className="astro-skeleton astro-skeleton-copy mb-5" />
          <div className="astro-skeleton astro-skeleton-cover mb-5" />
          <div className="row gx-40">
            <div className="col-lg-4">
              <div className="astro-skeleton astro-skeleton-block mb-4" />
            </div>
            <div className="col-lg-8">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="astro-skeleton astro-skeleton-story mb-4"
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="astro-loading" aria-busy="true" aria-label="Loading page">
      <div className="container py-5">
        <div className="astro-skeleton astro-skeleton-line mb-4" />
        <div className="astro-skeleton astro-skeleton-title mb-5" />
        <div className="row gx-40">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="col-xl-4 col-lg-6" key={index}>
              <div className="astro-skeleton astro-skeleton-card mb-55" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
