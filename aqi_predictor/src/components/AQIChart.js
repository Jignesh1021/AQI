import React, { useMemo, useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';
import './AQIChart.css';

const API_BASE_URL = 'http://localhost:8000';

const AQIChart = ({ data, currentAqi, city, isLive }) => {
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (city) {
      setLoading(true);
      fetch(`${API_BASE_URL}/predict/${city}?current_aqi=${currentAqi || 0}`)
        .then(res => res.json())
        .then(resData => {
          setForecast(resData.forecast);
          setLoading(false);
        })
        .catch(err => {
          console.error("Forecast sync failed:", err);
          setLoading(false);
        });
    }
  }, [city, currentAqi]);

  const chartData = useMemo(() => {
    if (!forecast || forecast.length === 0) return null;

    const labels = forecast.map((_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
    });

    return {
      labels,
      datasets: [{
        label: 'Trend Forecast',
        data: forecast,
        borderColor: '#00f2fe',
        backgroundColor: 'rgba(0, 242, 254, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 3,
        borderDash: [5, 5]
      }]
    };
  }, [forecast]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        titleColor: '#fff',
        bodyColor: '#fff',
        cornerRadius: 4,
        padding: 10
      }
    },
    scales: {
      x: { grid: { display: false }, ticks: { color: 'rgba(255,255,255,0.5)' } },
      y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: 'rgba(255,255,255,0.5)' } }
    }
  };

  return (
    <div className={`aqi-chart-container ${isLive ? 'forecast-mode' : ''}`}>
      <h3 className="chart-title">Predictive Atmospheric Pulse</h3>

      {loading ? (
        <div className="loader">
          Analyzing Atmospheric Patterns...
        </div>
      ) : chartData ? (
        <div className="canvas-wrapper">
          <Line data={chartData} options={options} />
        </div>
      ) : (
        <div className="chart-placeholder">
          Predictive engine initializing...
        </div>
      )}
    </div>
  );
};

export default AQIChart;
