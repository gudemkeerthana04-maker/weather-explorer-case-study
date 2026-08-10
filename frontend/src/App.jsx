import { useState } from "react";
import "./App.css";

function App() {
  const [latitude, setLatitude] = useState("17.385");
  const [longitude, setLongitude] = useState("78.4867");
  const [startDate, setStartDate] = useState("2026-08-01");
  const [endDate, setEndDate] = useState("2026-08-07");

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/store-weather-data",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            latitude: Number(latitude),
            longitude: Number(longitude),
            start_date: startDate,
            end_date: endDate,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch weather data");
      }

      const data = await response.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Weather Explorer</h1>
        <p>Explore weather data for any location and date range.</p>
      </header>

      <main>
        <form onSubmit={getWeather} className="weather-form">
          <div className="form-group">
            <label>Latitude</label>
            <input
              type="number"
              step="any"
              value={latitude}
              onChange={(e) => setLatitude(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Longitude</label>
            <input
              type="number"
              step="any"
              value={longitude}
              onChange={(e) => setLongitude(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Loading..." : "Get Weather"}
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        {weather && (
          <section className="results">
            <h2>Weather Results</h2>

            <p>
              <strong>Status:</strong> {weather.status}
            </p>

            <p>
              <strong>Message:</strong> {weather.message}
            </p>

            {weather.data && (
              <div className="weather-info">
                <p>
                  <strong>Latitude:</strong> {weather.data.latitude}
                </p>

                <p>
                  <strong>Longitude:</strong> {weather.data.longitude}
                </p>

                <p>
                  <strong>Timezone:</strong> {weather.data.timezone}
                </p>

                {weather.data.daily && (
                  <div>
                    <h3>Daily Weather</h3>

                    {weather.data.daily.time?.map((date, index) => (
                      <div className="day-card" key={date}>
                        <h4>{date}</h4>

                        <p>
                          Max Temperature:{" "}
                          {weather.data.daily.temperature_2m_max?.[index]} °C
                        </p>

                        <p>
                          Min Temperature:{" "}
                          {weather.data.daily.temperature_2m_min?.[index]} °C
                        </p>

                        <p>
                          Max Feels Like:{" "}
                          {
                            weather.data.daily
                              .apparent_temperature_max?.[index]
                          }{" "}
                          °C
                        </p>

                        <p>
                          Min Feels Like:{" "}
                          {
                            weather.data.daily
                              .apparent_temperature_min?.[index]
                          }{" "}
                          °C
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}

export default App;