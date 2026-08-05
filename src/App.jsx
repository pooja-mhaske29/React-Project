import { useState } from 'react';
import FeatureCard from './components/FeatureCard';

const features = [
  {
    icon: '⚡',
    title: 'Fast setup',
    description: 'Vite starts instantly and keeps the app responsive while you code.',
  },
  {
    icon: '🧩',
    title: 'Modern React',
    description: 'Built with React 18, hooks, and clean component-based structure.',
  },
  {
    icon: '🎨',
    title: 'Polished UI',
    description: 'A simple, responsive design with smooth interactions and theme support.',
  },
];

function App() {
  const [count, setCount] = useState(0);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'app-shell dark' : 'app-shell'}>
      <div className="app-panel">
        <div className="hero">
          <div>
            <span className="eyebrow">React + Vite Starter</span>
            <h1>Build fast, ship beautiful.</h1>
            <p>Use this starter as a foundation for modern React apps with instant feedback and clean styling.</p>
            <div className="hero-actions">
              <button onClick={() => setCount((value) => value + 1)}>
                Clicked {count} time{count === 1 ? '' : 's'}
              </button>
              <button className="secondary" onClick={() => setDarkMode((value) => !value)}>
                {darkMode ? 'Light mode' : 'Dark mode'}
              </button>
            </div>
          </div>
          <div className="hero-card">
            <strong>Live Update</strong>
            <p>Try editing <code>src/App.jsx</code> and watch Vite reload instantly.</p>
          </div>
        </div>

        <section className="feature-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </section>
      </div>
    </div>
  );
}

export default App;
