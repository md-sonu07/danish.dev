export default function BrandMark({ size = 20, variant = "nav" }) {
  if (variant === "tile") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 20l14 12-14 12"
          stroke="var(--navy)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="34"
          y1="44"
          x2="49"
          y2="44"
          stroke="var(--lav-deep)"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="brand-symbol"
    >
      <path
        d="M6 10l8 6-8 6"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="17"
        y1="22"
        x2="26"
        y2="22"
        stroke="var(--amber)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
