import React, { useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import './AQIMap.css';

const getAQIColor = (aqi) => {
    if (aqi <= 50) return '#00e400';
    if (aqi <= 100) return '#ffff00';
    if (aqi <= 150) return '#ff7e00';
    if (aqi <= 200) return '#ff0000';
    if (aqi <= 300) return '#8f3f97';
    return '#7e0023';
};

const AQIMap = ({ stations, onStationClick, activeStationId }) => {
    const defaultCenter = [20.5937, 78.9629]; // Center of India
    const zoomLevel = 5;

    const markers = useMemo(() => {
        return stations.map(s => ({
            uid: s.uid,
            lat: s.lat,
            lng: s.lon, // WAQI uses lon
            aqi: s.aqi,
            name: s.station.name,
            color: getAQIColor(parseInt(s.aqi))
        })).filter(s => s.lat && s.lng);
    }, [stations]);

    return (
        <div className="india-aqi-map glass">
            <MapContainer center={defaultCenter} zoom={zoomLevel} className="leaflet-main">
                <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; CARTO'
                />
                {markers.map((m) => (
                    <CircleMarker
                        key={m.uid}
                        center={[m.lat, m.lng]}
                        radius={m.uid === activeStationId ? 12 : 6}
                        pathOptions={{
                            color: m.color,
                            fillColor: m.color,
                            fillOpacity: 0.8,
                            weight: m.uid === activeStationId ? 3 : 1
                        }}
                        eventHandlers={{
                            click: () => onStationClick(m.uid)
                        }}
                    >
                        <Popup className="aqi-pulse-popup">
                            <div className="popup-body">
                                <strong>{m.name.split(',')[0]}</strong>
                                <div className="aqi-stat" style={{ color: m.color }}>AQI: {m.aqi}</div>
                                <button onClick={() => onStationClick(m.uid)} className="popup-btn">Full Analysis</button>
                            </div>
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    );
};

export default AQIMap;
