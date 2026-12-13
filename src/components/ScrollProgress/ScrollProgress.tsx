import React from 'react';
import { motion } from 'framer-motion';
import useScrollPosition from '../../hooks/useScrollPosition';
import './ScrollProgress.css';

const ScrollProgress: React.FC = () => {
  const { scrollProgress } = useScrollPosition();

  return (
    <motion.div
      className="scroll-progress"
      style={{
        scaleX: scrollProgress / 100,
      }}
      initial={{ scaleX: 0 }}
      transition={{ duration: 0.1, ease: 'linear' }}
    />
  );
};

export default ScrollProgress;
