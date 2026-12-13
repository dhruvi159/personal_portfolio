import React from 'react';
import HeroSection from './components/HeroSection';
import ScrollProgress from './components/ScrollProgress';
import contentData from './data/content.json';
import './styles/main.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <ScrollProgress />
      
      {/* Chapter 01 - Introduction */}
      <HeroSection content={contentData.personal} />
      
      {/* Placeholder for future chapters */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f4f3ee' }}>
        <div style={{ textAlign: 'center', padding: '2rem' }}>
          <h2 className="text-h1 text-red">More chapters coming soon...</h2>
          <p className="text-body" style={{ marginTop: '1rem' }}>Chapter 02: About & Projects</p>
          <p className="text-body">Chapter 03: Beyond Academics</p>
          <p className="text-body">Outro: Contact</p>
        </div>
      </section>
    </div>
  );
};

export default App;
