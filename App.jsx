import React, { useState, useEffect } from 'react';

// --- NORTHERN AREAS CHILD COMPONENTS ---

const HunzaValley = () => (
  <div style={styles.card}>
    <img src="https://picsum.photos/id/1016/400/250" alt="Hunza Valley" style={styles.cardImage} />
    <div style={styles.cardBody}>
      <span style={styles.badge}>Step 1 • 2s</span>
      <h3 style={styles.cardTitle}>Hunza Valley</h3>
      <p style={styles.cardText}>Famous for its vibrant terraces, golden autumn hues, and the towering peak of Rakaposhi.</p>
    </div>
  </div>
);

const SkarduDesert = () => (
  <div style={styles.card}>
    <img src="https://picsum.photos/id/1015/400/250" alt="Katpana Desert" style={styles.cardImage} />
    <div style={styles.cardBody}>
      <span style={styles.badge}>Step 2 • 4s</span>
      <h3 style={styles.cardTitle}>Katpana Cold Desert</h3>
      <p style={styles.cardText}>One of the highest cold deserts in the world, located in Skardu, surrounded by snow peaks.</p>
    </div>
  </div>
);

const AttabadLake = () => (
  <div style={styles.card}>
    <img src="https://picsum.photos/id/1018/400/250" alt="Attabad Lake" style={styles.cardImage} />
    <div style={styles.cardBody}>
      <span style={styles.badge}>Step 3 • 6s</span>
      <h3 style={styles.cardTitle}>Attabad Lake</h3>
      <p style={styles.cardText}>A stunning turquoise-blue lake formed within the rocky mountain chasms of Gilgit-Baltistan.</p>
    </div>
  </div>
);

const FairyMeadows = () => (
  <div style={styles.card}>
    <img src="https://picsum.photos/id/1039/400/250" alt="Fairy Meadows" style={styles.cardImage} />
    <div style={styles.cardBody}>
      <span style={styles.badge}>Step 4 • 8s</span>
      <h3 style={styles.cardTitle}>Fairy Meadows</h3>
      <p style={styles.cardText}>A lush green alpine meadow offering a striking, direct face-to-face view of Nanga Parbat.</p>
    </div>
  </div>
);

const DeosaiPlains = () => (
  <div style={styles.card}>
    <img src="https://picsum.photos/id/1043/400/250" alt="Deosai Plains" style={styles.cardImage} />
    <div style={styles.cardBody}>
      <span style={styles.badge}>Step 5 • 10s</span>
      <h3 style={styles.cardTitle}>Deosai National Park</h3>
      <p style={styles.cardText}>Known as the 'Land of Giants', this high-altitude plateau sits at an average of 4,114 meters.</p>
    </div>
  </div>
);


// --- MAIN APP COMPONENT ---

export default function App() {
  // Tracks how many components are currently allowed to be visible
  const [visibleCount, setVisibleCount] = useState(0);
  const totalComponents = 5;

  useEffect(() => {
    // If all components are displayed, don't set up another interval loop
    if (visibleCount >= totalComponents) return;

    // Set up a repeating timer that fires every 2000ms
    const interval = setInterval(() => {
      setVisibleCount((prevCount) => prevCount + 1);
    }, 2000);

    // Clean up the active interval on unmount or before running the effect again
    return () => clearInterval(interval);
  }, [visibleCount]); // Re-run effect safely when visibleCount changes

  return (
    <div style={styles.appContainer}>
      {/* Title section at the start */}
      <header style={styles.header}>
        <h1 style={styles.mainTitle}>Northern Pakistan Expedition</h1>
        <p style={styles.subtitle}>
          Watch the landscape cards load sequentially with a controlled 2-second break between each destination.
        </p>
        <div style={styles.progressTracker}>
          Loaded: <strong>{visibleCount}</strong> of {totalComponents} Destinations
        </div>
      </header>

      <hr style={styles.divider} />

      {/* Grid Container for Sequential Rendering */}
      <main style={styles.grid}>
        {visibleCount >= 1 && <HunzaValley />}
        {visibleCount >= 2 && <SkarduDesert />}
        {visibleCount >= 3 && <AttabadLake />}
        {visibleCount >= 4 && <FairyMeadows />}
        {visibleCount >= 5 && <DeosaiPlains />}
      </main>

      {/* Loading state message shown while the queue is completing */}
      {visibleCount < totalComponents && (
        <div style={styles.statusBox}>
          <div style={styles.pulseDot}></div>
          <span>Preparing next scenic destination...</span>
        </div>
      )}
    </div>
  );
}


// --- REUSABLE MODERN STYLES ---

const styles = {
  appContainer: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    backgroundColor: '#f8fafc',
    minHeight: '100vh',
    padding: '50px 20px',
    color: '#0f172a',
  },
  header: {
    textAlign: 'center',
    maxWidth: '700px',
    margin: '0 auto 30px auto',
  },
  mainTitle: {
    fontSize: '2.6rem',
    fontWeight: '800',
    color: '#1e293b',
    margin: '0 0 12px 0',
    letterSpacing: '-0.025em',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#64748b',
    lineHeight: '1.5',
    margin: '0 0 20px 0',
  },
  progressTracker: {
    display: 'inline-block',
    backgroundColor: '#e2e8f0',
    padding: '6px 16px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    color: '#334155',
  },
  divider: {
    border: '0',
    borderTop: '1px solid #e2e8f0',
    maxWidth: '1200px',
    margin: '0 auto 40px auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    animation: 'slideUpFade 0.5s ease-out forwards',
  },
  cardImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    backgroundColor: '#cbd5e1',
  },
  cardBody: {
    padding: '20px',
    flexGrow: 1,
  },
  badge: {
    display: 'inline-block',
    backgroundColor: '#f1f5f9',
    color: '#475569',
    fontSize: '0.75rem',
    fontWeight: '600',
    padding: '3px 8px',
    borderRadius: '4px',
    marginBottom: '10px',
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    margin: '0 0 8px 0',
    color: '#0f172a',
  },
  cardText: {
    fontSize: '0.9rem',
    color: '#475569',
    lineHeight: '1.5',
    margin: 0,
  },
  statusBox: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '50px',
    color: '#64748b',
    fontSize: '0.95rem',
  },
  pulseDot: {
    width: '10px',
    height: '10px',
    backgroundColor: '#3b82f6',
    borderRadius: '50%',
    animation: 'pulse 1.5s infinite ease-in-out',
  },
};

// Global CSS animation injector for clean transitions
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    @keyframes slideUpFade {
      from { opacity: 0; transform: translateY(15px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(0.8); opacity: 0.5; }
      50% { transform: scale(1.2); opacity: 1; }
    }
  `;
  document.head.appendChild(styleSheet);
}