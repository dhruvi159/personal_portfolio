import React from 'react';
import './GraphGrid.css';

interface GraphGridProps {
  size?: number;
  color?: string;
  opacity?: number;
  className?: string;
}

const GraphGrid: React.FC<GraphGridProps> = ({
  size = 20,
  color = '#C4C4BF',
  opacity = 0.3,
  className = '',
}) => {
  return (
    <div
      className={`graph-grid ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(${color} 1px, transparent 1px),
          linear-gradient(90deg, ${color} 1px, transparent 1px)
        `,
        backgroundSize: `${size}px ${size}px`,
        opacity: opacity,
      }}
      aria-hidden="true"
    />
  );
};

export default GraphGrid;
