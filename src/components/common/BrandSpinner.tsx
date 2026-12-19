import type { CSSProperties } from "react";

type BrandSpinnerProps = {
  size?: number;
  className?: string;
  /** Accessible label. Omit when a visible label or status text sits next to the spinner. */
  label?: string;
};

const BrandSpinner = ({
  size = 24,
  className,
  label,
}: BrandSpinnerProps) => {
  return (
    <span
      className={className ? `ast-spinner ${className}` : "ast-spinner"}
      style={{ "--ast-spinner-size": `${size}px` } as CSSProperties}
      {...(label
        ? { role: "status", "aria-label": label }
        : { "aria-hidden": true })}
    >
      <svg
        className="ast-spinner-svg"
        viewBox="0 0 50 50"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="ast-spinner-track" cx="25" cy="25" r="20" />
        <circle className="ast-spinner-arc" cx="25" cy="25" r="20" />
      </svg>
      <span className="ast-spinner-core" aria-hidden="true" />
    </span>
  );
};

export default BrandSpinner;
