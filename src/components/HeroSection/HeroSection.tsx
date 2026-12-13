import React from 'react';
import { motion } from 'framer-motion';
import GraphGrid from '../GraphGrid';
import PaperTexture from '../PaperTexture';
import { heroTextContainer, heroTextLine, annotationFloat } from '../../utils/animations';
import { Personal } from '../../types';
import './HeroSection.css';

interface HeroSectionProps {
  content: Personal;
}

const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  const heroLines = ['welcome', 'to my', 'portfolio.'];

  return (
    <section className="hero-section" id="index">
      <GraphGrid size={20} opacity={0.3} />
      <PaperTexture intensity="subtle" />
      
      <div className="hero-section__content">
        {/* Main Typography */}
        <motion.div
          className="hero-section__heading"
          variants={heroTextContainer}
          initial="hidden"
          animate="visible"
        >
          {heroLines.map((line, index) => (
            <div key={index} className="hero-section__line-wrapper">
              <motion.h1
                className="text-hero text-red"
                variants={heroTextLine}
              >
                {line}
              </motion.h1>
            </div>
          ))}
        </motion.div>

        {/* Decorative Stroke */}
        <motion.div
          className="hero-section__stroke"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Annotations */}
        <div className="hero-section__annotations">
          <motion.div
            className="hero-annotation hero-annotation--top-left"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
          >
            <p className="text-label">{content.name}</p>
          </motion.div>

          <motion.div
            className="hero-annotation hero-annotation--left-title"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.5 }}
          >
            <p className="text-caption">{content.title}</p>
          </motion.div>

          <motion.div
            className="hero-annotation hero-annotation--left-subtitle"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.7 }}
          >
            <p className="text-caption">{content.subtitle}</p>
          </motion.div>

          <motion.div
            className="hero-annotation hero-annotation--right"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.9 }}
          >
            <p className="text-caption">{content.location}</p>
          </motion.div>

          <motion.div
            className="hero-annotation hero-annotation--bottom-left"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
            transition={{ delay: 1.1 }}
          >
            <p className="text-body-small">{content.tagline}</p>
          </motion.div>

          <motion.div
            className="hero-annotation hero-annotation--bottom-right"
            variants={annotationFloat}
            initial="initial"
            animate="animate"
            transition={{ delay: 1.3 }}
          >
            <p className="text-caption">{content.volume}</p>
            <p className="text-caption">© {content.year}</p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero-section__scroll-indicator"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
        >
          <motion.div
            className="scroll-arrow"
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 5V19M12 19L5 12M12 19L19 12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
          <span className="text-caption">Scroll</span>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
