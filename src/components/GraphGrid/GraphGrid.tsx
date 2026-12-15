import React from 'react';
import './GraphGrid.css';

interface GraphGridProps {
  size?: number;
  color?: string;
  opacity?: number;
  className?: string;
  lineWidth?: number;
}

const GraphGrid: React.FC<GraphGridProps> = ({
  size = 20,
  color = '#A8A8A2',
  opacity = 0.6,
  className = '',
  lineWidth = 1,
}) => {
  return (
    <div
      className={`graph-grid ${className}`}
      style={{
        backgroundImage: `
          linear-gradient(${color} ${lineWidth}px, transparent ${lineWidth}px),
          linear-gradient(90deg, ${color} ${lineWidth}px, transparent ${lineWidth}px)
        `,
        backgroundSize: `${size}px ${size}px`,
        opacity: opacity,
      }}
      aria-hidden="true"
    />
  );
};

export default GraphGrid;
