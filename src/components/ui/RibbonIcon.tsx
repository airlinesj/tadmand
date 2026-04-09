interface RibbonIconProps {
  className?: string;
  size?: number;
  variant?: 'simple' | 'bow' | 'scroll';
}

export function RibbonIcon({
  className = '',
  size = 24,
  variant = 'simple',
}: RibbonIconProps) {
  if (variant === 'bow') {
    // Bow-tie shaped ribbon
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Left bow */}
        <path
          d="M 6 8 Q 4 8 4 10 Q 4 12 6 12 Q 8 12 8 10 Q 8 8 6 8"
          fill="currentColor"
          opacity="0.8"
        />
        {/* Right bow */}
        <path
          d="M 18 8 Q 16 8 16 10 Q 16 12 18 12 Q 20 12 20 10 Q 20 8 18 8"
          fill="currentColor"
          opacity="0.8"
        />
        {/* Center knot */}
        <circle cx="12" cy="10" r="2" fill="currentColor" />
        {/* Ribbon tails */}
        <line x1="8" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'scroll') {
    // Scroll/ribbon shape
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Ribbon scroll */}
        <path
          d="M 3 12 Q 3 6 9 6 L 15 6 Q 21 6 21 12 Q 21 18 15 18 L 9 18 Q 3 18 3 12"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Left scroll curl */}
        <path
          d="M 3 12 Q 2 10 3 8"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Right scroll curl */}
        <path
          d="M 21 12 Q 22 10 21 8"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Simple ribbon shape (default)
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Ribbon body */}
      <path
        d="M 4 8 L 4 16 Q 4 18 6 18 L 18 18 Q 20 18 20 16 L 20 8"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Left fold */}
      <line x1="6" y1="12" x2="8" y2="16" stroke="currentColor" strokeWidth="1" />
      {/* Right fold */}
      <line x1="18" y1="12" x2="16" y2="16" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}
