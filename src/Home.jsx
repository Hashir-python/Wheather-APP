import React, { useState } from 'react';
import axios from "axios";
import "./App.css"; // Create this CSS file

function Home() {
  const [data, setData] = useState({
    celcius: 22,
    name: "London",
    humidity: 65,
    speed: 5,
    description: "Partly cloudy",
    feels_like: 22,
    icon: "04d"
  });

  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (name.trim() === "") {
      setError("Please enter a city name");
      return;
    }

    setLoading(true);
    setError("");

    const api = `https://api.openweathermap.org/data/2.5/weather?q=${name}&appid=18189e0b7626fd1a602f5e1c8171968f&units=metric`;

    axios.get(api)
      .then(res => {
        setData({
          celcius: res.data.main.temp,
          name: res.data.name,
          humidity: res.data.main.humidity,
          speed: res.data.wind.speed,
          description: res.data.weather[0].description,
          feels_like: res.data.main.feels_like,
          icon: res.data.weather[0].icon
        });
        setName("");
      })
      .catch(err => {
        console.log(err);
        setError("City not found. Try another location.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };

  // Weather icon mapping
  const getWeatherIcon = (iconCode) => {
    const iconMap = {
      "01d": "☀️", "01n": "🌙", // clear
      "02d": "⛅", "02n": "☁️", // few clouds
      "03d": "☁️", "03n": "☁️", // scattered clouds
      "04d": "☁️", "04n": "☁️", // broken clouds
      "09d": "🌧️", "09n": "🌧️", // shower rain
      "10d": "🌦️", "10n": "🌦️", // rain
      "11d": "⛈️", "11n": "⛈️", // thunderstorm
      "13d": "❄️", "13n": "❄️", // snow
      "50d": "🌫️", "50n": "🌫️", // mist
    };
    return iconMap[iconCode] || "🌈";
  };

  return (
    <div className="weather-app">
      <div className="glass-container">
        {/* Header */}
        <div className="header">
          <h1 className="app-title">🌤️ SkyCast</h1>
          <p className="app-subtitle">Real-time weather forecasts</p>
        </div>

        {/* Search Bar */}
        <div className="search-section">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search for a city..."
              value={name}
              onChange={e => setName(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button 
              onClick={handleClick} 
              className="search-btn"
              disabled={loading}
            >
              {loading ? (
                <div className="spinner"></div>
              ) : (
                "🔍"
              )}
            </button>
          </div>
          {error && <p className="error-text">{error}</p>}
        </div>

        {/* Weather Card */}
        <div className="weather-card">
          <div className="weather-header">
            <h2 className="city-name">{data.name}</h2>
            <p className="weather-desc">{data.description}</p>
          </div>

          <div className="weather-main">
            <div className="temp-section">
              <div className="temp-icon">
                <span className="icon-large">{getWeatherIcon(data.icon)}</span>
              </div>
              <div className="temp-info">
                <h1 className="temperature">{Math.round(data.celcius)}°C</h1>
                <p className="feels-like">Feels like {Math.round(data.feels_like)}°C</p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-item">
                <div className="detail-icon">💧</div>
                <div className="detail-info">
                  <p className="detail-value">{data.humidity}%</p>
                  <p className="detail-label">Humidity</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">💨</div>
                <div className="detail-info">
                  <p className="detail-value">{Math.round(data.speed)} km/h</p>
                  <p className="detail-label">Wind Speed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="weather-footer">
            <p className="update-text">Updated just now • OpenWeather API</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
