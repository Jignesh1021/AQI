
import React, { useState, useEffect } from 'react';
import CityPollution from './components/CityPollution';
import AQIChart from './components/AQIChart';
import AQIMap from './components/AQIMap';
import './App.css';

const API_BASE_URL = 'http://localhost:8000';

function App() {
  const [stations, setStations] = useState([]);
  const [selectedStation, setSelectedStation] = useState('mumbai'); // Default search
  const [stationData, setStationData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all available stations for the map
  useEffect(() => {
    const fetchStations = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/stations`);
        const data = await response.json();
        setStations(data);
      } catch (err) {
        console.error('Error fetching stations:', err);
      }
    };
    fetchStations();
  }, []);

  // Fetch real-time data for the selected station/search-query
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`${API_BASE_URL}/aqi/${selectedStation}`);
        if (!response.ok) throw new Error('Station not found or API error');
        const data = await response.json();
        setStationData(data);
        setLoading(false);
      } catch (err) {
        console.error("Fetch error:", err);
        setError(`Location "${selectedStation}" sync failed. Checking nationwide clusters...`);
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 300000); // Sync pulse every 5 mins
    return () => clearInterval(interval);
  }, [selectedStation]);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      setSelectedStation(e.target.value.toLowerCase().trim());
    }
  };

  const handleStationSelect = (uid) => {
    setSelectedStation(uid);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="App dark-mode">
      <header className="header glass">
        <div className="brand">
          <h1>India AQI <span> sentinel </span></h1>
          <div className="live-indicator">
            <span className="dot"></span> LIVE SUB-CONTINENT FEED
          </div>
        </div>
        <div className="search-bar glass">
          <i className="search-icon">🔍</i>
          <input
            type="text"
            placeholder="Search City or Station..."
            onKeyDown={handleSearch}
          />
        </div>
      </header>

      <main className="dashboard-layout">
        {loading ? (
          <div className="loading-overlay">
            <div className="fusion-loader"></div>
            <p>Syncing Atmospheric Data Across India...</p>
          </div>
        ) : error ? (
          <div className="error-panel glass">
            <h2>Connection Dropped</h2>
            <p>{error}</p>
            <button onClick={() => setSelectedStation('mumbai')} className="retry-btn">Back to Capital Hub</button>
          </div>
        ) : (
          <>
            <div className="main-section">
              <CityPollution data={[stationData]} city={stationData.city} isLive={true} />

              <section className="predictive-zone glass">
                <div className="section-header">
                  <h2>Predictive Pulse Analysis</h2>
                  <p>ARIMA Time-Series Forecasting for {stationData.city}</p>
                </div>
                <AQIChart data={[]} currentAqi={stationData.aqi} city={stationData.city} isLive={true} />
              </section>
            </div>

            <aside className="map-sidebar">
              <div className="map-container glass">
                {/* <AQIMap stations={stations} onStationClick={handleStationSelect} activeStationId={selectedStation} /> */}
                <div className="map-placeholder glass" style={{
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'rgba(0, 242, 254, 0.02)',
                  color: 'rgba(0, 242, 254, 0.5)',
                  fontSize: '0.9rem',
                  letterSpacing: '1px'
                }}>
                  GEOSPATIAL SENTINEL OFFLINE
                </div>
              </div>

              <div className="station-nodes glass">
                <h3>Critical Monitoring Nodes</h3>
                <div className="node-grid">
                  {stations.slice(0, 12).map((s) => (
                    <div
                      key={s.uid}
                      className={`node-card ${selectedStation === s.uid ? 'active' : ''}`}
                      onClick={() => handleStationSelect(s.uid)}
                    >
                      <span className="node-name">{s.station.name.split(',')[0]}</span>
                      <span className={`node-aqi aqi-cat-${Math.min(Math.floor(s.aqi / 50), 5)}`}>
                        {s.aqi}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </>
        )}
      </main>

      <footer className="footer-v4 glass">
        <p>© 2026 Advanced AI-Driven AQI Suite | Data: WAQI Real-Time Feed</p>
        <div className="tech-stack">
          <span>FastAPI</span>
          <span>ARIMA</span>
          <span>React</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
