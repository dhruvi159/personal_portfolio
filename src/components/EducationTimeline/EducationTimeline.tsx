import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem, fadeUp } from '../../utils/animations';
import { Education } from '../../types';
import './EducationTimeline.css';

interface EducationTimelineProps {
  education: Education[];
}

const EducationTimeline: React.FC<EducationTimelineProps> = ({ education }) => {
  return (
    <div className="edu-timeline">
      <motion.p
        className="edu-timeline__heading"
        variants={fadeUp}
        initial="hidden"
        animate="visible"
      >
        Education
      </motion.p>

      <motion.ul
        className="edu-timeline__list"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        aria-label="Education history"
      >
        {education.map((entry, i) => (
          <motion.li
            key={i}
            className="edu-timeline__entry"
            variants={staggerItem}
          >
            <span className="edu-timeline__period">{entry.period}</span>
            <div className="edu-timeline__details">
              <span className="edu-timeline__degree">{entry.degree}</span>
              {entry.institution && (
                <span className="edu-timeline__institution">{entry.institution}</span>
              )}
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
};

export default EducationTimeline;
