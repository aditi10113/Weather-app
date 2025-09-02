import React, { useState } from "react";

export default function WeatherNow() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // 1. Get coordinates (Nominatim)
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?city=${city}&format=json&limit=1`
      );
      const geoData = await geoRes.json();
      if (geoData.length === 0) {
        setError("City not found");
        setLoading(false);
        return;
      }

      const { lat, lon } = geoData[0];

      // 2. Get weather (Open-Meteo)
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather(weatherData.current_weather);
    } catch (err) {
      setError("Failed to fetch weather");
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-blue-100 p-6">
      <h1 className="text-3xl font-bold mb-4">🌤️ Weather Now</h1>

      <div className="flex space-x-2 mb-4">
        <input
          type="text"
          placeholder="Enter city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="px-4 py-2 rounded-lg border w-60"
        />
        <button
          onClick={getWeather}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow"
        >
          Get Weather
        </button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {weather && (
        <div className="bg-white rounded-xl shadow-lg p-6 text-center w-72">
          <p className="text-xl font-semibold">Current Weather</p>
          <p>🌡️ Temperature: {weather.temperature}°C</p>
          <p>💨 Wind: {weather.windspeed} km/h</p>
          <p>🧭 Direction: {weather.winddirection}°</p>
        </div>
      )}
    </div>
  );
}
