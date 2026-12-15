import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { staggerContainer, staggerItem, fadeUp } from '../../utils/animations';
import { About, Education, Personal, Skills } from '../../types';
import EducationTimeline from '../EducationTimeline';
import SkillsGrid from '../SkillsGrid';
import './AboutTabs.css';

type TabId = 'about' | 'education' | 'expertise';

interface Tab {
  id: TabId;
  label: string;
}

const TABS: Tab[] = [
  { id: 'about',     label: 'About me'   },
  { id: 'education', label: 'Education'  },
  { id: 'expertise', label: 'Expertise'  },
];

const panelVariants = {
  hidden:  { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0,  transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } },
  exit:    { opacity: 0, y: -8, transition: { duration: 0.16, ease: 'easeIn' } },
};

interface AboutTabsProps {
  personal: Personal;
  about: About;
  education: Education[];
  skills: Skills;
  portraitSrc?: string;
}

const AboutTabs: React.FC<AboutTabsProps> = ({
  personal,
  about,
  education,
  skills,
  portraitSrc,
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('about');

  return (
    <motion.div
      className="about-tabs"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
    >
      {/* ── Folder tab row ── */}
      <div className="about-tabs__tab-row" role="tablist" aria-label="About sections">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`panel-${tab.id}`}
            id={`tab-${tab.id}`}
            className={[
              'about-tabs__tab',
              `about-tabs__tab--${tab.id}`,
              activeTab === tab.id ? 'about-tabs__tab--active' : '',
            ].join(' ')}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ── Panel — colour class tracks active tab ── */}
      <div className={`about-tabs__panel about-tabs__panel--${activeTab}`}>
        <AnimatePresence mode="wait">

          {/* ── Tab 1: About Me ── */}
          {activeTab === 'about' && (
            <motion.div
              key="about"
              id="panel-about"
              role="tabpanel"
              aria-labelledby="tab-about"
              className="tab-about"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              {/* Portrait */}
              <div className="tab-about__portrait">
                {portraitSrc ? (
                  <div className="tab-about__img-wrap">
                    <img
                      src={portraitSrc}
                      alt="Portrait of Dhruvi Lolariya"
                      className="tab-about__img"
                      loading="lazy"
                    />
                    <div className="tab-about__img-frame" aria-hidden="true" />
                  </div>
                ) : (
                  <h2 className="tab-about__name">{personal.name}</h2>
                )}
                <p className="tab-about__portrait-caption">{personal.title}</p>
              </div>

              {/* Bio paragraphs */}
              <motion.div
                className="tab-about__bio"
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {about.introduction.split('\n\n').map((para, i) => (
                  <motion.p
                    key={i}
                    className="tab-about__para"
                    variants={staggerItem}
                  >
                    {para}
                  </motion.p>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* ── Tab 2: Education ── */}
          {activeTab === 'education' && (
            <motion.div
              key="education"
              id="panel-education"
              role="tabpanel"
              aria-labelledby="tab-education"
              className="tab-education"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <EducationTimeline education={education} />
            </motion.div>
          )}

          {/* ── Tab 3: Expertise ── */}
          {activeTab === 'expertise' && (
            <motion.div
              key="expertise"
              id="panel-expertise"
              role="tabpanel"
              aria-labelledby="tab-expertise"
              className="tab-expertise"
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <SkillsGrid skills={skills} />
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default AboutTabs;
