import React from 'react';

export const MagicalButton = ({ onClick, children, variant = 'primary', className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`magical-button magical-button--${variant} ${className}`}
    >
      <span className="magical-button__glow"></span>
      <span className="magical-button__text">{children}</span>
    </button>
  );
};
