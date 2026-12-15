import React from 'react';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import AboutTabs from './components/AboutTabs';
import GraphGrid from './components/GraphGrid';
import ProjectsSection from './components/ProjectsSection/ProjectsSection';
import ProjectPage from './components/ProjectsSection/ProjectPage';
import projectData from './data/projects.json';
import SiteFooter from './components/SiteFooter/SiteFooter';
import ScrollProgress from './components/ScrollProgress';
import contentData from './data/content.json';
import { Content } from './types';
import './styles/main.css';

const content = contentData as unknown as Content;
const projects = projectData.projects.filter(project => project.featured);

// Reset the route before choosing a page. Direct links and Back/Forward keep their destination.
const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[];
if (navigation?.type === 'reload') {
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.delete('project');
  const restoration = history.scrollRestoration;
  history.scrollRestoration = 'manual';
  history.replaceState(history.state, '', url);
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

  // Reset again after the browser finishes restoring the previous document.
  window.addEventListener('pageshow', () => {
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      history.scrollRestoration = restoration;
    });
  }, { once: true });
}

const projectId = new URLSearchParams(window.location.search).get('project');
const projectIndex = projects.findIndex(project => project.id === projectId);

const App: React.FC = () => {
  return (
    <div className="app">
      <GraphGrid color="#393832" opacity={0.105} />
      <ScrollProgress />
      {projectIndex >= 0 ? (
        <ProjectPage project={projects[projectIndex]} next={projects[(projectIndex + 1) % projects.length]} />
      ) : <Portfolio />}
    </div>
  );
};

function Portfolio() {
  const stemRef = React.useRef<HTMLSpanElement>(null);

  // The browser can look for the fragment before React has mounted the sections.
  React.useLayoutEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (!target) return;
    target.scrollIntoView({ behavior: 'instant' });
    const position = window.scrollY;
    document.fonts.ready.then(() => {
      if (target.isConnected && window.scrollY === position) {
        target.scrollIntoView({ behavior: 'instant' });
      }
    });
  }, []);

  return (
    <>
      {/* Chapter 01 — Introduction */}
      <HeroSection content={content.personal} stemRef={stemRef} />

      {/* Chapter 02 — About */}
      <AboutSection stemRef={stemRef} about={content.about} />

      <section className="folder-section" id="folder" aria-label="Profile folder">
        <AboutTabs
          personal={content.personal}
          about={content.about}
          education={content.education}
          skills={content.skills}
          // portraitSrc="/images/portrait.jpg"  ← uncomment when you add your photo
        />
      </section>

      <ProjectsSection projects={projects} />
      <SiteFooter personal={content.personal} contact={content.contact} headline={content.outro.mainText} />
    </>
  );
}

export default App;
