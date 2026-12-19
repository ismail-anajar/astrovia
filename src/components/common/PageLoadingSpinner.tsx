import BrandSpinner from "@/components/common/BrandSpinner";

type PageLoadingSpinnerProps = {
  label?: string;
};

const PageLoadingSpinner = ({
  label = "Loading page",
}: PageLoadingSpinnerProps) => {
  return (
    <main className="ast-page-loading" aria-busy="true" aria-label={label}>
      <span className="ast-page-loading-orb">
        <BrandSpinner size={56} label={label} />
      </span>
      <span className="ast-page-loading-text" aria-hidden="true">
        Loading
      </span>
    </main>
  );
};

export default PageLoadingSpinner;
