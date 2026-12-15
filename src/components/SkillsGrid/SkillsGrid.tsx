import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../../utils/animations';
import { Skills } from '../../types';
import './SkillsGrid.css';

interface SkillsGridProps {
  skills: Skills;
}

const SkillsGrid: React.FC<SkillsGridProps> = ({ skills }) => {
  return (
    <motion.div
      className="skills-grid"
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
    >
      {Object.entries(skills).map(([category, items]) => (
        <motion.div key={category} variants={staggerItem}>
          <p className="skills-grid__category-name">{category}</p>
          <ul className="skills-grid__list" aria-label={`${category} skills`}>
            {items.map((skill) => (
              <li key={skill} className="skills-grid__item">
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SkillsGrid;
