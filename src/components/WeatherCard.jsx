const WeatherCard = ({ weather, unit }) => {
  if (!weather) return null;

  const iconUrl = `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  return (
    <div className="bg-white dark:bg-gray-800 
           rounded-xl p-6 text-center 
           shadow-lg transition-all duration-500">
      
      <img src={iconUrl} alt="weather icon" className="mx-auto" />

      <p className="text-6xl font-bold text-gray-900 dark:text-white mt-2">
        {weather.temp}°{unit === "metric" ? "C" : "F"}
      </p>

      <p className="font-semibold mt-2 text-gray-700 dark:text-gray-300">
        {weather.city}, {weather.country}
      </p>

      <p className="text-gray-600 dark:text-gray-400 capitalize">
        {weather.description}
      </p>

      <div className="flex justify-between mt-6 text-sm text-gray-700">
        <span>💧 {weather.humidity}%</span>
        <span>💨 {weather.windSpeed} km/h</span>
      </div>
    </div>
  );
};

export default WeatherCard;
