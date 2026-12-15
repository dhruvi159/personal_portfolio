import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';
import { About } from '../../types';
import PaperTexture from '../PaperTexture';
import StemTransition from './StemTransition';
import './AboutSection.css';

const cartoonSrc = new URL('../../assets/cartoon.jpg', import.meta.url).href;

function PaperTransition() {
  const edge = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: edge, offset: ['start end', 'end start'] });
  const curve = useTransform(scrollYProgress, [0, 0.55, 1], [
    'M0 78 C300 78 390 100 620 85 S860 30 1000 30 V110 H0 Z',
    'M0 18 C300 18 390 94 620 87 S860 55 1000 42 V110 H0 Z',
    'M0 6 C300 6 390 18 620 14 S860 4 1000 4 V110 H0 Z',
  ]);

  return (
    <div ref={edge} className="paper-transition" aria-hidden="true">
      <svg width="100%" height="100%" viewBox="0 0 1000 100" preserveAspectRatio="none">
        <motion.path fill="white" d={reducedMotion ? 'M0 20 Q550 120 1000 30 V110 H0 Z' : curve} />
      </svg>
    </div>
  );
}

interface AboutSectionProps {
  stemRef: React.RefObject<HTMLSpanElement>;
  about: About;
}

const AboutSection: React.FC<AboutSectionProps> = ({
  stemRef,
  about,
}) => {
  const greetingLines = about.greeting.split('\n');

  return (
    <section className="about-section" id="about">
      <StemTransition stemRef={stemRef} />
      <PaperTransition />
      <PaperTexture intensity="subtle" />

      <div className="about-section__greeting-block">
        <motion.p
          className="about-section__chapter"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          02 — About me
        </motion.p>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {greetingLines.map((line, i) => (
            <div key={i} style={{ overflow: 'hidden', lineHeight: 0.95 }}>
              <motion.h2
                className="about-section__greeting"
                variants={staggerItem}
              >
                {line}
              </motion.h2>
            </div>
          ))}
        </motion.div>

        <motion.p
          className="about-section__statement"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
        >
          {about.statement}
        </motion.p>
      </div>

      <motion.img
        className="about-section__cartoon"
        src={cartoonSrc}
        alt="Cartoon of a student in glasses holding a notebook and carrying a yellow bag"
        width={745}
        height={1600}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
      />

    </section>
  );
};

export default AboutSection;
