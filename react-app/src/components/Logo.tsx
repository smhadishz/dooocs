type LogoProps = {
  size?: number;
  className?: string;
};

const Logo = ({ size = 28, className = "" }: LogoProps) => {
  const radius = 16;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo"
      role="img"
    >
      <rect x="4" y="4" width="56" height="56" rx={radius} fill="#4169E1" />
      <path
        d="M18 36.5l8.5 8.5L46 25.5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default Logo;


