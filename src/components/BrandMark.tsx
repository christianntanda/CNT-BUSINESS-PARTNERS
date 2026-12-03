interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'h-8 w-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="8" fill="#070D1B" />
      <rect x="0.75" y="0.75" width="34.5" height="34.5" rx="7.25" stroke="#1E3A5F" strokeWidth="1.5" />
      <path
        d="M18 6.5L28 12.25V23.75L18 29.5L8 23.75V12.25L18 6.5Z"
        stroke="#0EA5E9"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M18 12.25L23 15.15V20.85L18 23.75L13 20.85V15.15L18 12.25Z"
        fill="#38BDF8"
      />
      <path d="M18 6.5V12.25" stroke="#38BDF8" strokeWidth="1.25" />
      <path d="M28 23.75L23 20.85" stroke="#38BDF8" strokeWidth="1.25" />
      <path d="M8 23.75L13 20.85" stroke="#38BDF8" strokeWidth="1.25" />
    </svg>
  );
}
