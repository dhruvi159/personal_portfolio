import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, staggerItem, viewportConfig } from '../../utils/animations';
import { Skills } from '../../types';
import './SkillsMarquee.css';

interface SkillsMarqueeProps {
  skills: Skills;
}

const SkillsMarquee: React.FC<SkillsMarqueeProps> = ({ skills }) => {
  // Flatten all skills into one list for the marquee strip
  const allSkills = useMemo(
    () => Object.values(skills).flat(),
    [skills]
  );

  // Double the array so the CSS animation loops seamlessly
  const marqueeItems = [...allSkills, ...allSkills];

  return (
    <div className="skills">

      {/* ── Heading ── */}
      <motion.h3
        className="skills__heading"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        my little toolbox.
      </motion.h3>

      {/* ── Categorised skill grid ── */}
      <motion.div
        className="skills__grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
      >
        {Object.entries(skills).map(([category, items]) => (
          <motion.div
            key={category}
            className="skills__category"
            variants={staggerItem}
          >
            <p className="skills__category-name">{category}</p>
            <ul className="skills__tag-list" aria-label={`${category} skills`}>
              {items.map((skill) => (
                <li key={skill} className="skills__tag">
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Infinite marquee strip ── */}
      <motion.div
        className="skills__marquee-wrap"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={viewportConfig}
        aria-label="Skills marquee"
      >
        <div className="skills__marquee-track" aria-hidden="true">
          {marqueeItems.map((skill, i) => (
            <span key={i} className="skills__marquee-item">
              <span className="skills__marquee-text">{skill}</span>
              <span className="skills__marquee-sep" />
            </span>
          ))}
        </div>
      </motion.div>

    </div>
  );
};

export default SkillsMarquee;
