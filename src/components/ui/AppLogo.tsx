'use client';

import React, { memo, useId, useMemo } from 'react';

interface AppLogoProps {
  size?: number;
  className?: string;
  onClick?: () => void;
}

const AppLogo = memo(function AppLogo({ size = 32, className = '', onClick }: AppLogoProps) {
  const gradId = useId();

  const containerClassName = useMemo(() => {
    const classes = ['inline-flex shrink-0'];
    if (onClick) classes.push('cursor-pointer hover:opacity-80 transition-opacity');
    if (className) classes.push(className);
    return classes.join(' ');
  }, [onClick, className]);

  return (
    <span className={containerClassName} onClick={onClick} role={onClick ? 'button' : undefined}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-label="Timmy's Mobile Mechanic">
        <rect width="32" height="32" rx="8" fill="var(--secondary)" />
        <path
          d="M21.5 8.5a4.5 4.5 0 0 0-6.1 5.9l-7.6 7.6a2 2 0 0 0 2.8 2.8l7.6-7.6a4.5 4.5 0 0 0 5.9-6.1l-3 3-2-2 3-3Z"
          fill={`url(#${gradId})`}
        />
        <defs>
          <linearGradient id={gradId} x1="6" y1="8" x2="26" y2="26">
            <stop stopColor="#FF5A1F" />
            <stop offset="1" stopColor="#FFB800" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
});

export default AppLogo;
