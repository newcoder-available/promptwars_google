import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [highContrast, setHighContrast] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    // Phase 1 - Simulate fetching incidents
    setIncidents([{ id: 'INC-001', severity: 5, status: 'Active', zone: 'Sector A' }]);
    setAnnouncement('ResQNet Dashboard loaded with 1 active incident.');
  }, []);

  const toggleContrast = () => {
    setHighContrast(!highContrast);
    setAnnouncement(highContrast ? 'High contrast mode disabled' : 'High contrast mode enabled');
  };

  return (
    <div className={`app-container ${highContrast ? 'high-contrast' : ''}`}>
      {/* Live Region for Screen Readers */}
      <div 
        aria-live="polite" 
        style={{ position: 'absolute', width: 1, height: 1, padding: 0, margin: -1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: 0 }}
      >
        {announcement}
      </div>

      <a href="#main-content" className="skip-link">Skip to main content</a>
      
      <header role="banner">
        <h1 aria-label="ResQNet: Disaster Response Coordination Platform">ResQNet Dashboard</h1>
        <button 
          onClick={toggleContrast}
          aria-pressed={highContrast}
          aria-label="Toggle High Contrast Mode"
          className="contrast-toggle"
        >
          {highContrast ? 'Standard Contrast' : 'High Contrast'}
        </button>
      </header>

      <main id="main-content" role="main">
        <section aria-labelledby="live-ops-heading">
          <h2 id="live-ops-heading">Live Operations</h2>
          <div className="incident-grid" role="list" aria-label="Active Incidents">
            {incidents.map(inc => (
              <article key={inc.id} className="incident-card" role="listitem" tabIndex="0">
                <h3>Incident: {inc.id}</h3>
                <p><strong>Severity:</strong> {inc.severity}/5</p>
                <p><strong>Status:</strong> {inc.status}</p>
                <p><strong>Zone:</strong> {inc.zone}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer role="contentinfo">
        <p>&copy; 2026 ResQNet AntiGravity Implementation</p>
      </footer>
    </div>
  )
}

export default App
