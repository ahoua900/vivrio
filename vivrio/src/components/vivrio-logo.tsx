type VivrioLogoProps = {
  size?: number;
};

export default function VivrioLogo({ size = 48 }: VivrioLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left leaf */}
      <path
        d="M24 8C16 8 10 16 10 24C10 28 12 31 16 33C18 29 20 24 24 20C24 20 20 28 18 34C20 35 22 36 24 36"
        fill="#2E9460"
      />
      {/* Right leaf */}
      <path
        d="M24 8C32 8 38 16 38 24C38 28 36 31 32 33C30 29 28 24 24 20C24 20 28 28 30 34C28 35 26 36 24 36"
        fill="#1E7A4D"
      />
      {/* Stem */}
      <line
        x1="24"
        y1="36"
        x2="24"
        y2="44"
        stroke="#176039"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
