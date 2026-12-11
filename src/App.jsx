import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";
import "./App.css";

function App() {
  const [cityInput, setCityInput] = useState("Kolkata");
  const [selectedCity, setSelectedCity] = useState("Kolkata");
  const [weatherData, setWeatherData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const city = selectedCity.trim();
    if (!city) return;

    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;
    const controller = new AbortController();

    async function fetchWeather() {
      if (!apiKey) {
        setError("API key is missing. Add VITE_OPENWEATHER_API_KEY in .env and restart the dev server.");
        setWeatherData(null);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${apiKey}&units=metric`;

        const response = await fetch(url, { signal: controller.signal });
        const data = await response.json();

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error(`City "${city}" was not found. Please check the spelling and try again.`);
          }
          if (response.status === 401) {
            throw new Error("Invalid or newly created API key (401). New OpenWeatherMap keys can take a few minutes to activate.");
          }
          throw new Error(data.message || "Failed to fetch weather data.");
        }

        setWeatherData(data);
      } catch (err) {
        if (err.name === "AbortError") return;
        setWeatherData(null);
        setError(err.message || "Network error. Please check your internet connection.");
      } finally {
        setIsLoading(false);
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [selectedCity]);

  const handleSearch = (submittedCity) => {
    const trimmed = submittedCity.trim();
    if (!trimmed) {
      setError("Please enter a city name before searching.");
      setWeatherData(null);
      return;
    }
    setSelectedCity(trimmed);
  };

  return (
    <main className="app-wrapper">
      <div className="dashboard-container">
        <header className="app-header">
          <h1>Weather Dashboard</h1>
          <p>Real-time weather updates using OpenWeatherMap API</p>
        </header>

        <SearchBar
          cityInput={cityInput}
          onCityInputChange={setCityInput}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {isLoading && <LoadingSpinner />}
        {!isLoading && error && <ErrorMessage message={error} />}
        {!isLoading && !error && weatherData && (
          <WeatherCard weather={weatherData} />
        )}
      </div>
    </main>
  );
}

export default App;