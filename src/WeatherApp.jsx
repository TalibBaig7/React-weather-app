import React, { useState, useEffect } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default function WeatherApp() {
  const [weatherinfo, setweatherinfo] = useState({
    city: "Delhi",
    feelslike: 35.3,
    humidity: 75,
    temp: 29.63,
    temp_max: 29.63,
    temp_min: 29.63,
    weather: "broken clouds",
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const updateWeatherInfo = (newinfo) => {
    setweatherinfo(newinfo);
    console.log("Weather updated:", newinfo);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-800 p-4">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white opacity-5 rounded-full animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-blue-300 opacity-10 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute top-1/2 right-1/3 w-16 h-16 bg-purple-300 opacity-10 rounded-full animate-ping delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Weather By Delta
          </h1>
          <p className="text-blue-200 text-lg">
            Your premium weather companion
          </p>
          <div className="text-blue-300 mt-2 text-sm md:text-base">
            {currentTime.toLocaleString()}
          </div>
        </div>

        {/* Search Section - This should be visible! */}
        <SearchBox updateWeatherInfo={updateWeatherInfo} />

        {/* Weather Information */}
        <InfoBox info={weatherinfo} />

        {/* Footer */}
        <div className="text-center mt-12 text-blue-300">
          <p>
            &copy; 2024 Weather By Delta. Crafted with ❤️ for amazing weather
            experiences.
          </p>
        </div>
      </div>
    </div>
  );
}
