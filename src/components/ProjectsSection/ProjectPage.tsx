import { useEffect } from 'react';
import type { Project } from '../../types';
import './ProjectPage.css';

function ProjectArtwork({ project }: { project: Project }) {
  return (
    <svg className="case-art" viewBox="0 0 420 340" aria-hidden="true">
      <defs>
        <linearGradient id="folder-front" x2="0.2" y2="1">
          <stop stopColor="#a6dffc" />
          <stop offset="1" stopColor="#55a5d3" />
        </linearGradient>
      </defs>
      <g transform="rotate(5 210 170)" strokeLinejoin="round" strokeLinecap="round">
        <path fill="#4089b5" d="M28 294V82Q28 66 44 66H143C164 66 157 89 178 89H370Q386 89 386 105V294Z" />
        <rect x="75" y="57" width="286" height="196" rx="6" fill="#ffc75b" transform="rotate(4 218 155)" />
        <g transform="translate(54 30) rotate(-10 150 115)">
          <rect width="300" height="237" rx="6" fill="#fffdf6" stroke="#bdb9af" />
          <g stroke="#242526" strokeWidth="4" fill="none">
            {project.id === 'newslens-ai' && <>
              <path d="M26 24H274M26 48H274M26 75H133V171H26ZM158 75H274M158 97H274M158 119H248M158 141H266" />
              <path fill="#d73222" stroke="none" d="M31 158L70 110L88 133L103 119L129 158Z" />
              <circle cx="106" cy="98" r="8" />
            </>}
            {project.id === 'voxhire' && <>
              <path d="M125 36L98 55L125 74M175 36L202 55L175 74M157 30L143 80" />
              {[6,13,25,9,17,29,43,22,10,27,14,8,13,18,6].map((h,i) =>
                <path key={i} stroke="#c90808" strokeWidth="7" d={`M${31+i*17} ${130-h}v${2*h}`} />)}
            </>}
            {project.id === 'skills-mirage' && <>
              <path strokeDasharray="6 8" d="M38 144Q55 27 146 90T262 33" />
              <circle cx="38" cy="144" r="13" fill="#ffc75b" />
              <circle cx="146" cy="90" r="13" fill="#8fd2f4" />
              <path fill="#de3225" d="M253 17l8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3Z" />
            </>}
            {project.id === 'hospital-queue' && <>
              <path fill="#ce1919" stroke="none" d="M44 26h24v22h22v24H68v22H44V72H22V48h22Z" />
              <path d="M122 43H266M122 64H221M25 116H275M26 144H90M122 144H258" />
              <path stroke="#367da9" d="M122 85H179" />
            </>}
          </g>
        </g>
        <path fill="url(#folder-front)" stroke="#4089b5" strokeWidth="2" d="M12 189Q10 174 26 174H161Q173 174 180 185L188 194Q193 200 204 200H389Q407 200 404 216L390 293Q388 310 372 310H48Q31 310 29 294Z" />
        <rect x="58" y="222" width="108" height="46" rx="3" fill="#fffdf6" />
        <text x="112" y="252" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="19" fill="#183951">FILE {project.number}</text>
      </g>
    </svg>
  );
}

export default function ProjectPage({ project, next }: { project: Project; next: Project }) {
  useEffect(() => {
    document.title = `${project.title} — Dhruvi Lolariya`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', project.description);
  }, [project]);

  const projectsUrl = new URL('#projects', window.location.href);
  projectsUrl.search = '';
  return (
    <main className="case-page">
      <nav className="case-bar" aria-label="Portfolio">
        <a href={projectsUrl.href}>← Back to projects</a>
        <span>Dhruvi Lolariya</span>
      </nav>
      <header className="case-intro">
        <div>
          <p className="case-label">{project.number} / {project.category}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
          <a className="case-source" href={project.github} target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>
        </div>
        <ProjectArtwork project={project} />
      </header>
      {project.workflow && (
        <ol className="case-flow" aria-label="Project workflow">
          {project.workflow.map(step => <li key={step}>{step}</li>)}
        </ol>
      )}
      <div className="case-body">
        <aside>
          <h2 className="case-label">Technology</h2>
          <ul>{project.technologies.map(item => <li key={item}>{item}</li>)}</ul>
          {project.contributors && <>
            <h2 className="case-label">Contributors</h2>
            {project.contributors.join(' & ')}
          </>}
        </aside>
        <article>
          <h2>The challenge</h2>
          <p>{project.details.problem}</p>
          <h2>How it works</h2>
          <p>{project.details.approach}</p>
          <p>{project.details.implementation}</p>
        </article>
      </div>
      <nav className="case-bar" aria-label="Project navigation">
        <a href={projectsUrl.href}>← All projects</a>
        <a href={`?project=${next.id}`}>Next / {next.folderLabel ?? next.title} →</a>
      </nav>
    </main>
  );
}
