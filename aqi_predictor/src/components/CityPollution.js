import React from 'react';
import './CityPollution.css';

const CityPollution = ({ data, city, isLive }) => {
  const formatNumber = (num) => {
    return num !== undefined && num !== null ? num.toFixed(2) : 'N/A';
  };

  const latestData = data && data.length > 0 ? data[data.length - 1] : {};
  const currentAQI = latestData.aqi || 0;

  const getAQIStatus = (aqi) => {
    if (aqi <= 50) return { label: 'Optimal', color: '#10b981' };
    if (aqi <= 100) return { label: 'Moderate', color: '#f59e0b' };
    if (aqi <= 150) return { label: 'Unhealthy*', color: '#fb923c' };
    if (aqi <= 200) return { label: 'Unhealthy', color: '#ef4444' };
    return { label: 'Hazardous', color: '#7f1d1d' };
  };

  const status = getAQIStatus(currentAQI);

  return (
    <div className="city-pollution-container">
      <div className="aqi-badge-card">
        <div className="aqi-value-circle" style={{ borderColor: status.color }}>
          <span className="aqi-label">INDEX</span>
          <span className="aqi-number">{Math.round(currentAQI)}</span>
        </div>
        <div className="aqi-status" style={{ backgroundColor: `${status.color}22`, color: status.color }}>
          {status.label}
        </div>
      </div>

      <div className="city-pollution-card">
        <h3 className="section-title">
          {city}
          <span>{isLive ? 'Real-Time Sentinel Data' : 'Historical Analysis'}</span>
        </h3>

        <div className="pollutants-grid">
          <div className="pollutant-pill">
            <span className="tag">PM2.5</span>
            <span className="val">{formatNumber(latestData.pm25)}</span>
          </div>
          <div className="pollutant-pill">
            <span className="tag">PM10</span>
            <span className="val">{formatNumber(latestData.pm10)}</span>
          </div>
          <div className="pollutant-pill">
            <span className="tag">NO₂</span>
            <span className="val">{formatNumber(latestData.no2)}</span>
          </div>
          <div className="pollutant-pill">
            <span className="tag">O₃</span>
            <span className="val">{formatNumber(latestData.o3)}</span>
          </div>
          <div className="pollutant-pill">
            <span className="tag">CO</span>
            <span className="val">{formatNumber(latestData.co)}</span>
          </div>
          <div className="pollutant-pill">
            <span className="tag">SO₂</span>
            <span className="val">{formatNumber(latestData.so2)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CityPollution;
