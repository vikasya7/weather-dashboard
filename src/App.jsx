import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar.jsx";
import Loading from "./components/Loading.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import RecentSearches from "./components/RecentSearches.jsx";
import ForecastSlider from "./components/ForecastSlider";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState(() => {
    return JSON.parse(localStorage.getItem("recentCities")) || [];
  });
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [currentCity, setCurrentCity] = useState("");
  const [forecast, setForecast] = useState([]);
  const handleSearch = async (city) => {
    try {
      setCurrentCity(city);
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=${unit}`,
      );

      if (!response.ok) {
        throw new Error("City not found");
      }
      const data = await response.json();

      const formattedData = {
        city: data.name,
        country: data.sys.country,
        temp: data.main.temp,
        description: data.weather[0].description,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        icon: data.weather[0].icon,
      };
      setWeather(formattedData);
      fetchForecast(city);
      // update recent searches
      const updatedRecent = [
        city,
        ...recent.filter((item) => item.toLowerCase() !== city.toLowerCase()),
      ].slice(0, 5);
      setRecent(updatedRecent);
      localStorage.setItem("recentCities", JSON.stringify(updatedRecent));
    } catch (error) {
      setWeather(null);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchByCoords = async (lat, lon) => {
  try {
    setLoading(true);
    setError("");

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
    );

    if (!response.ok) {
      throw new Error("Unable to fetch location weather");
    }

    const data = await response.json();

    const formattedData = {
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      description: data.weather[0].description,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      icon: data.weather[0].icon,
    };

    setWeather(formattedData);
    fetchForecast(data.name);
    setCurrentCity(data.name);

  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
};
   useEffect(()=>{
    if(!navigator.geolocation){
      setError("Geolocation not supported")
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position)=>{
        const{latitude,longitude}=position.coords
        fetchByCoords(latitude,longitude)
      },
      () => {
         console.log("Location permission denied");
      }
    )
   },[])

  useEffect(() => {
    if (currentCity) {
      handleSearch(currentCity);
    }
  }, [unit]);

  const getBackground = () => {
  if (!weather) {
    return "bg-gradient-to-br from-blue-400 to-indigo-600";
  }

  const condition = weather.description.toLowerCase();
  const temp = weather.temp;

  // ❄ Cold clear sky
  if (condition.includes("clear") && temp <= 5) {
    return "bg-gradient-to-br from-blue-400 to-blue-700";
  }

  // ☀ Warm clear sky
  if (condition.includes("clear") && temp > 5) {
    return "bg-gradient-to-br from-yellow-300 to-orange-500";
  }

  if (condition.includes("cloud")) {
    return "bg-gradient-to-br from-gray-400 to-gray-700";
  }

  if (condition.includes("rain")) {
    return "bg-gradient-to-br from-blue-700 to-indigo-900";
  }

  if (condition.includes("snow")) {
    return "bg-gradient-to-br from-blue-100 to-blue-400";
  }

  if (condition.includes("thunder")) {
    return "bg-gradient-to-br from-purple-700 to-gray-900";
  }

  return "bg-gradient-to-br from-blue-400 to-indigo-600";
};

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);
  const fetchForecast = async (city) => {
  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
    );

    const data = await response.json();

    // Filter one forecast per day (around 12:00)
    const dailyData = data.list.filter((item) =>
      item.dt_txt.includes("12:00:00")
    );

    const formattedForecast = dailyData.map((item) => ({
      date: item.dt_txt,
      temp: item.main.temp,
      icon: item.weather[0].icon,
      condition: item.weather[0].main,
    }));

    setForecast(formattedForecast);

  } catch (error) {
    console.log("Forecast error:", error);
  }
};
  return (
    <div
  className={`min-h-screen ${getBackground()} 
              flex items-center justify-center px-4 
              transition-all duration-700`}
>
     <div className="w-full max-w-md rounded-2xl shadow-xl p-6">
        <h1 className="text-2xl font-bold text-center mb-6">
          Weather Dashboard
        </h1>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 bg-gray-200 dark:bg-gray-700 dark:text-white rounded-full text-sm hover:bg-gray-300 dark:hover:bg-gray-600 transition"
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
        <div className="flex justify-end mb-4">
          <button
            onClick={() =>
              setUnit((prev) => (prev === "metric" ? "imperial" : "metric"))
            }
            className="px-3 py-1 bg-gray-200 rounded-full text-sm hover:bg-gray-300 transition"
          >
            Switch to {unit === "metric" ? "°F" : "°C"}
          </button>
        </div>
        <SearchBar onSearch={handleSearch} />
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}
        {loading && <Loading />}
        <WeatherCard weather={weather} unit={unit} />
        <ForecastSlider forecast={forecast} unit={unit} />

        <RecentSearches recent={recent} onSearch={handleSearch} />
      </div>
    </div>
  );
}

export default App;
