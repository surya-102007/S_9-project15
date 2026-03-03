import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserBased({ setRole }) {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const navigate = useNavigate();

  const getWeather = async () => {
    try {
      if (!city) {
        alert("Please enter a city name");
        return;
      }

      // 1️⃣ Get Latitude & Longitude from City Name
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        alert("City not found");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2️⃣ Fetch Weather Data
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country: country,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  const logout = () => {
    localStorage.removeItem("role");
    setRole(null);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-3">User - Weather Report</h2>

      <button className="btn btn-danger mb-3" onClick={logout}>
        Logout
      </button>

      <input
        type="text"
        className="form-control mb-3"
        placeholder="Enter City Name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button className="btn btn-success mb-3 w-100" onClick={getWeather}>
        Get Weather
      </button>

      {weather && (
        <div className="card p-3 shadow">
          <h5>
            {weather.city}, {weather.country}
          </h5>
          <p>🌡 Temperature: {weather.temp} °C</p>
          <p>💨 Wind Speed: {weather.wind} km/h</p>
        </div>
      )}
    </div>
  );
}

export default UserBased;