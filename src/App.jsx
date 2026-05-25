import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import search_icon from "./assets/search_icon.png";
import "./App.css";

function App() {
  const [city, setCity] = useState("Bhubaneswar");
  const [weather, setWeather] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isCelsius, setIsCelsius] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const temperature = isCelsius
    ? weather?.current?.temp_c
    : weather?.current?.temp_f;

  const feelsLike = isCelsius
    ? weather?.current?.feelslike_c
    : weather?.current?.feelslike_f;

  const searchHandle = async (e) => {
    if (e) e.preventDefault();


    // if (city == "") {
    //   console.log("THe if is working ");
    //   setError("Please enter a city");
    //   return;
    // }

    if (!city.trim()) {
      setError("Please enter a city");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const response = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=f0707c4bee72441e93591212260605&q=${city}&days=7&aqi=yes`,
      );
      const data = await response.json();

      if (data.error) {
        setError("City Not Found!");
        setWeather(null);
      } else {
        console.log(data);
        setWeather(data);
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchHandle();
  }, []);

  let bgVideo = "./default.mp4";
  let theme = "";

  if (weather) {
    const condition = weather.current.condition.text.toLowerCase();

    if (condition.includes("sun")) {
      bgVideo = "./sun_shine.mp4";
    } else if (condition.includes("clear")) {
      bgVideo = "./clearSky.mp4";
    } else if (
      condition.includes("rain") ||
      condition.includes("drizzle") ||
      condition.includes("showers")
    ) {
      bgVideo = "./rainy.mp4";
    } else if (
      condition.includes("thunderstorm") ||
      condition.includes("thunder") ||
      condition.includes("lightning")
    ) {
      bgVideo = "./thunder.mp4";
    } else if (condition.includes("cloud")) {
      bgVideo = "./cloudy_sky.mp4";
    } else if (condition.includes("overcast")) {
      bgVideo = "./overcast.mp4";
    } else if (condition.includes("mist") || condition.includes("fog")) {
      bgVideo = "./mist_fog.mp4";
    } else if (condition.includes("snow") || condition.includes("freezing")) {
      bgVideo = "./snowfall.mp4";
      theme = "snowTheme";
    }
  }

  let aqiDot = "./greenDot.png";
  const aqi = weather?.current?.air_quality?.co || 0;

  if (aqi > 100 && aqi <= 300) {
    aqiDot = "./orangeDot.png";
  } else if (aqi > 300) {
    aqiDot = "./redDot.png";
  }

  return (
    <div className={`container ${theme}`}>
      <div className="mausam">
        <h2>Welcome to Mausam!</h2>
      </div>

      <video key={bgVideo} className="bgvideo" loop autoPlay muted>
        <source src={bgVideo} type="video/mp4" />
      </video>
      <form onSubmit={searchHandle}>
        <div className="searchBox">
          <div className="searchIcon">
            <img src={search_icon} alt="search" className="searchLogo" />

            <input
              id="input"
              type="text"
              title="Enter the city name"
              placeholder="Enter the City:"
              onChange={(e) => setCity(e.target.value)}
            ></input>
          </div>
          <button id="button" onClick={searchHandle}>
            Search
          </button>
        </div>
      </form>

      {loading && <h3 className="loader">Loading...</h3>}

      {error && <h4 className="errorHandle">{error}</h4>}

      {weather && (
        <div className="weatherCards">
          <div className="topSection">
            <div>
              <div className="locationDiv">
                <img
                  src="./location.png"
                  alt="locationIcon"
                  className="locationLogo"
                />
                <h5>
                  {weather.location.name}, {weather.location.region}
                </h5>
              </div>

              <div className="heading_Time">
                <h3>Current Weather</h3>

                <p className="time">
                  {new Date(weather.location.localtime).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="rightTop">
              <img
                src="./temperature.png"
                alt="tempIcon"
                className="tempLogo"
              />
              <button
                title="Celcius<->Farenheit"
                className="toggleBtn"
                onClick={() => setIsCelsius(!isCelsius)}
              >
                {isCelsius ? "°F" : "°C"}
              </button>
            </div>
          </div>

          <div className="middleSection">
            <div className="tempSection">
              <img
                src={weather.current.condition.icon}
                alt="weather icon"
                className="icon"
              />

              <h1>
                {temperature}
                {isCelsius ? "°C" : "°F"}
              </h1>
            </div>

            <div className="conditionSection">
              <h2>{weather.current.condition.text}</h2>

              <p>
                Feels like {feelsLike}
                {isCelsius ? "°C" : "°F"}
              </p>
            </div>
          </div>

          <p className="description">
            Humidity is {weather.current.humidity}% with wind speed of{" "}
            {weather.current.wind_kph} km/h.
          </p>

          <div className="stats">
            <div className="statBox">
              <div>
                <img
                  src="./humidity.png"
                  alt="humidityIcon"
                  className="humidityLogo"
                />
                <p title="Humidity represents the amount of water vapor present in the air. It is a measure of moisture in the atmosphere, often reported as relative humidity, which is the ratio of current water vapor compared to the maximum amount the air can hold at a given temperature.">
                  Humidity
                </p>
              </div>

              <h3>{weather.current.humidity}%</h3>
            </div>

            <div className="statBox">
              <div>
                <img src="./wind.png" alt="windIcon" className="windLogo" />
                <p title="Wind pressure is the force exerted on a surface by moving air. It is the physical principle that governs the measurement of pressure differentials created by moving air streams.">
                  Wind
                </p>
              </div>
              <h3>{weather.current.wind_kph} km/h</h3>
            </div>

            <div className="statBox">
              <div>
                <img
                  src="./gauge.png"
                  alt="pressureIcon"
                  className="pressureLogo"
                />
                <p title="Atmospheric (or barometric) pressure is the force per unit area exerted by the weight of the air above a specific location on Earth. In weather forecasting, it indicates the air mass behavior—high pressure signifies fair, dry weather, while low pressure indicates clouds, wind, and precipitation.">
                  Pressure
                </p>
              </div>
              <h3>{weather.current.pressure_mb} mb</h3>
            </div>

            <div className="statBox">
              <div>
                <img src={aqiDot} alt="aqiStatus" className="aqiDot" />
                <p title=" The AQI is a standardized index used by government agencies to measure and report daily air quality, highlighting how clean or polluted the air is.">
                  AQI
                </p>
              </div>
              <h3>{Math.round(aqi)}</h3>
            </div>
          </div>
        </div>
      )}

      {weather && (
        <>
          <div className="forecastTabs">
            <button
              className={activeTab === "overview" ? "activeTab" : ""}
              onClick={() => setActiveTab("overview")}
            >
              Overview
            </button>

            <button
              className={activeTab === "humidity" ? "activeTab" : ""}
              onClick={() => setActiveTab("humidity")}
            >
              Humidity
            </button>

            <button
              className={activeTab === "wind" ? "activeTab" : ""}
              onClick={() => setActiveTab("wind")}
            >
              Wind
            </button>

            {/* <button
    className={activeTab === "air" ? "activeTab" : ""}
    onClick={() => setActiveTab("air")}
  >
    Air Quality
  </button> */}

            <button
              className={activeTab === "cloud" ? "activeTab" : ""}
              onClick={() => setActiveTab("cloud")}
            >
              Precipitation
            </button>
          </div>

          <div className="forecastCards">
            <div className="foreStats">
              {weather.forecast.forecastday.map((day, index) => (
                <div className="foreBox" key={index}>
                  <h4>
                    {index === 0
                      ? "Today"
                      : new Date(day.date).toLocaleDateString("en-US", {
                          weekday: "short",
                        })}
                  </h4>

                  {activeTab === "overview" && (
                    <>
                      <img
                        src={day.day.condition.icon}
                        alt=""
                        className="foreIcon"
                      />

                      <p>
                        {" "}
                        max: {isCelsius ? day.day.maxtemp_c : day.day.maxtemp_f}
                        {isCelsius ? "°C" : "°F"}
                      </p>
                      <p>
                        {" "}
                        min: {isCelsius ? day.day.mintemp_c : day.day.mintemp_f}
                        {isCelsius ? "°C" : "°F"}
                      </p>
                    </>
                  )}

                  {activeTab === "humidity" && (
                    <>
                      <h2>{day.day.avghumidity}%</h2>
                      <p>Humidity</p>
                    </>
                  )}

                  {activeTab === "wind" && (
                    <>
                      <h2>{day.day.maxwind_kph} km/h</h2>
                      <p>Wind Speed</p>
                    </>
                  )}

                  {/* AIR QUALITY */}
                  {/* {activeTab === "air" && (
        <>
          <h2>
            {Math.round(
              day.day.air_quality.pm2_5 || 0
            )}
          </h2>

          <p>PM 2.5</p>
        </>
      )} */}

                  {activeTab === "cloud" && (
                    <>
                      <h2>{day.day.daily_chance_of_rain}%</h2>
                      <p>Chance of Rain</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hourlySection">
            <h2 className="hourTitle">Hourly Forecast</h2>

            <div className="hourlyCards">
              {weather.forecast.forecastday[0].hour
                .slice(0, 24)
                .map((hour, index) => (
                  <div className="hourCard" key={index}>
                    <p className="hourTime">
                      {new Date(hour.time).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>

                    <img
                      src={hour.condition.icon}
                      alt=""
                      className="hourIcon"
                    />

                    <h3>
                      {isCelsius ? hour.temp_c : hour.temp_f}

                      {isCelsius ? "°C" : "°F"}
                    </h3>

                    <p className="hourCondition">{hour.condition.text}</p>

                    <p className="rainChance">🌧 {hour.chance_of_rain}%</p>
                  </div>
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;
