import React, { useState } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  fallbackClassName?: string;
  variant?: 'emblem' | 'campus' | 'avatar';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackLabel,
  className = '',
  fallbackClassName = '',
  variant = 'avatar',
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    const initials = fallbackLabel
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    if (variant === 'emblem') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex items-center justify-center bg-primary-container text-gold-container font-headline font-bold select-none ${fallbackClassName || className}`}
        >
          <span className="text-sm tracking-wide">KU</span>
        </div>
      );
    }

    if (variant === 'campus') {
      return (
        <div
          role="img"
          aria-label={alt}
          className={`flex flex-col items-center justify-center bg-gradient-to-br from-primary-container via-primary to-secondary text-on-primary p-6 text-center select-none ${fallbackClassName || className}`}
        >
          <span className="material-symbols-outlined text-4xl text-gold-container mb-2" aria-hidden="true">
            account_balance
          </span>
          <p className="font-headline text-title-md text-gold-container">Kingsley University Campus</p>
          <p className="font-body text-body-sm text-on-primary-container mt-1">Alumni Hall &amp; Placement Pavilion</p>
        </div>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-lavender-container text-on-lavender-container font-headline font-semibold select-none ${fallbackClassName || className}`}
      >
        <span>{initials || 'KU'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
