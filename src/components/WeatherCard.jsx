function formatLocalSunTime(unixSeconds, timezoneOffsetSeconds) {
  if (!unixSeconds) return "--:--";
  const localDate = new Date((unixSeconds + timezoneOffsetSeconds) * 1000);
  const hours = String(localDate.getUTCHours()).padStart(2, "0");
  const minutes = String(localDate.getUTCMinutes()).padStart(2, "0");
  const period = localDate.getUTCHours() >= 12 ? "PM" : "AM";
  const hour12 = String(localDate.getUTCHours() % 12 || 12).padStart(2, "0");
  return `${hour12}:${minutes} ${period} (${hours}:${minutes})`;
}

function WeatherCard({ weather }) {
  if (!weather) return null;

  const {
    name,
    sys = {},
    main = {},
    wind = {},
    weather: weatherList = [],
    timezone = 0,
  } = weather;

  const currentCondition = weatherList[0] || {};
  const iconUrl = currentCondition.icon
    ? `https://openweathermap.org/img/wn/${currentCondition.icon}@2x.png`
    : "";

  return (
    <section className="weather-card">
      <div className="weather-header">
        <div>
          <h2 className="city-name">
            {name}
            {sys.country ? `, ${sys.country}` : ""}
          </h2>
          <p className="weather-desc">
            {currentCondition.description || "Current weather"}
          </p>
        </div>

        <div className="temp-block">
          {iconUrl && (
            <img
              src={iconUrl}
              alt={currentCondition.description || "Weather icon"}
              className="weather-icon"
            />
          )}
          <span className="temp-value">
            {main.temp !== undefined ? `${Math.round(main.temp)}°C` : "--°C"}
          </span>
        </div>
      </div>

      <div className="weather-metrics">
        <div className="metric-item">
          <span className="metric-label">Humidity</span>
          <span className="metric-value">
            {main.humidity !== undefined ? `${main.humidity}%` : "--%"}
          </span>
        </div>

        <div className="metric-item">
          <span className="metric-label">Wind Speed</span>
          <span className="metric-value">
            {wind.speed !== undefined ? `${wind.speed} m/s` : "-- m/s"}
          </span>
        </div>

        <div className="metric-item">
          <span className="metric-label">Sunrise</span>
          <span className="metric-value">
            {formatLocalSunTime(sys.sunrise, timezone)}
          </span>
        </div>

        <div className="metric-item">
          <span className="metric-label">Sunset</span>
          <span className="metric-value">
            {formatLocalSunTime(sys.sunset, timezone)}
          </span>
        </div>
      </div>
    </section>
  );
}

export default WeatherCard;