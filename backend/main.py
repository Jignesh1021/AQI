from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Optional
from pydantic import BaseModel
import uvicorn
from aqi_logic import (
    load_and_clean_data, 
    predict_aqi, 
    fetch_india_stations, 
    fetch_station_details
)
import os

app = FastAPI(title="Advanced Pan-India AQI Predictor")

# Enable CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "aqi_predictor", "Data_set")
historical_data = load_and_clean_data(DATA_PATH)

@app.get("/stations")
def get_all_stations():
    """Returns all available stations across India for the map view."""
    stations = fetch_india_stations()
    return stations

@app.get("/cities")
def get_cities():
    """Returns a list of unique cities (combination of historical and live demo)."""
    # For now, return a fixed set of major cities + historical
    major_cities = ["Delhi", "Mumbai", "Bangalore", "Chennai", "Kolkata", "Hyderabad", "Pune"]
    hist_cities = historical_data['city'].unique().tolist() if not historical_data.empty else []
    return list(set(major_cities + hist_cities))

@app.get("/aqi/{uid}")
def get_station_aqi(uid: str):
    """Fetches real-time details for a specific station by UID."""
    details = fetch_station_details(uid)
    if not details:
        # Fallback to historical search if UID is a city name
        city_data = historical_data[historical_data['city'].str.lower() == uid.lower()]
        if city_data.empty:
            raise HTTPException(status_code=404, detail="Station or City not found")
        
        # Return the latest historical entry as 'live' for demo
        latest = city_data.sort_values('date').iloc[-1]
        return {
            "city": latest['city'],
            "aqi": latest['AQI'],
            "pm25": latest['pm25'],
            "pm10": latest['pm10'],
            "no2": latest['no2'],
            "o3": latest['o3'],
            "time": latest['date'].strftime('%Y-%m-%d %H:%M:%S'),
            "is_historical": True
        }
    return details

@app.get("/predict/{uid}")
def get_prediction(uid: str, current_aqi: float = 100):
    """Hybrid prediction for a station."""
    # Attempt to find historical trends for this specific UID/City
    # (In a full scale app, we'd look up city name for the UID)
    city_hist = historical_data # simplified for demo
    forecast = predict_aqi(city_hist, current_aqi)
    return {"uid": uid, "forecast": forecast}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
