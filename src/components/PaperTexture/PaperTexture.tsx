import React from 'react';
import './PaperTexture.css';

interface PaperTextureProps {
  intensity?: 'subtle' | 'medium' | 'strong';
  className?: string;
}

const PaperTexture: React.FC<PaperTextureProps> = ({
  intensity = 'subtle',
  className = '',
}) => {
  return (
    <div
      className={`paper-texture paper-texture--${intensity} ${className}`}
      aria-hidden="true"
    >
      <svg className="paper-texture__svg">
        <filter id="paper-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="4"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-noise)" />
      </svg>
    </div>
  );
};

export default PaperTexture;
