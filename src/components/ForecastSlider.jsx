const ForecastSlider = ({ forecast, unit }) => {
  if (!forecast.length) return null;

  return (
    <div className="mt-6">
      <h3 className="text-lg font-semibold mb-3 dark:text-white">
        5-Day Forecast
      </h3>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {forecast.map((day, index) => {
          const iconUrl = `https://openweathermap.org/img/wn/${day.icon}@2x.png`;

          const date = new Date(day.date);
          const dayName = date.toLocaleDateString("en-US", {
            weekday: "short",
          });

          return (
            <div
              key={index}
              className="min-w-[100px] bg-white dark:bg-gray-800 p-4 rounded-xl shadow text-center"
            >
              <p className="text-sm font-medium dark:text-gray-300">
                {dayName}
              </p>

              <img src={iconUrl} alt="icon" className="mx-auto" />

              <p className="font-semibold text-gray-800 dark:text-white">
                {day.temp}°{unit === "metric" ? "C" : "F"}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastSlider;