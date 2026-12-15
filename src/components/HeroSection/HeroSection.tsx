import React from 'react';
import { motion } from 'framer-motion';
import PaperTexture from '../PaperTexture';
import { heroTextContainer, heroTextLine, annotationFloat } from '../../utils/animations';
import { Personal } from '../../types';
import './HeroSection.css';

interface HeroSectionProps {
  content: Personal;
  stemRef: React.RefObject<HTMLSpanElement>;
}

const HeroSection: React.FC<HeroSectionProps> = ({ content, stemRef }) => {
  return (
    <section className="hero-section" id="index">
      <PaperTexture intensity="subtle" />

      <div className="hero-section__content">

        {/* ── Left sidebar ── */}
        <motion.aside
          className="hero-section__sidebar"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.0 }}
        >
          <div className="hero-sidebar__top">
            <motion.div
              className="hero-annotation"
              variants={annotationFloat}
              initial="initial"
              animate="animate"
            >
              <p className="text-caption text-red">{content.name}</p>
            </motion.div>

            <motion.div
              className="hero-annotation"
              variants={annotationFloat}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.4 }}
            >
              <p className="text-caption text-red">{content.subtitle}</p>
            </motion.div>
          </div>

          <div className="hero-sidebar__bottom">
            <motion.div
              className="hero-annotation"
              variants={annotationFloat}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.6 }}
            >
              <p className="text-caption text-red">{content.tagline}</p>
            </motion.div>
          </div>
        </motion.aside>

        <div className="hero-section__main">
          <motion.h1
            aria-label="welcome to my portfolio."
            className="hero-section__heading"
            variants={heroTextContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span className="hero-line" variants={heroTextLine} aria-hidden="true">
              we<span className="hero-letter-l">l</span>come
            </motion.span>
            <motion.span className="hero-line hero-line--middle" variants={heroTextLine} aria-hidden="true">
              <svg className="hero-letter-t" viewBox="0 0 360 500">
                <path d="M0 0H360V104H240V347Q240 396 285 396H350V500H242Q113 500 113 369V104H0Z" />
              </svg>o my
            </motion.span>
            <motion.span className="hero-line" variants={heroTextLine} aria-hidden="true">
              <span className="hero-letter-p">
                <svg viewBox="0 0 530 500">
                  <path fillRule="evenodd" d="M0 0H124V58Q174 -14 286 -14C431 -14 530 98 530 250S431 514 286 514Q180 514 127 447V500H0ZM127 250C127 342 183 402 266 402S402 342 402 250S349 98 266 98S127 158 127 250Z" />
                </svg>
                <span ref={stemRef} className="hero-letter-p__stem" />
              </span>ortfolio.
            </motion.span>
          </motion.h1>
        </div>

        {/* ── Top-right: location ── */}
        <motion.div
          className="hero-section__right-annotation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.1 }}
        >
          <p className="text-caption text-red">{content.location}</p>
        </motion.div>

        {/* ── Bottom-right: volume + year ── */}
        <motion.div
          className="hero-section__bottom-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
        >
          <p className="text-caption text-red">{content.volume}</p>
          <p className="text-caption text-red">© {content.year}</p>
        </motion.div>

      </div>
    </section>
  );
};

export default HeroSection;
