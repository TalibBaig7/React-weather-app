import { useState } from "react";
import { Search, AlertCircle } from "lucide-react";

export default function SearchBox({ updateWeatherInfo }) {
  const [city, setCity] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "03aba8baf9345e1c86b95c220b882ddc";

  const weatherInfo = async () => {
    try {
      const response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const jsonResponse = await response.json();

      const result = {
        city: jsonResponse.name,
        country: jsonResponse.sys.country,
        temp: jsonResponse.main.temp,
        temp_min: jsonResponse.main.temp_min,
        temp_max: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelslike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
        windSpeed: jsonResponse.wind?.speed || 0,
        visibility: jsonResponse.visibility
          ? jsonResponse.visibility / 1000
          : 10,
        pressure: jsonResponse.main.pressure,
        icon: jsonResponse.weather[0].icon,
      };
      console.log("Weather data:", result);
      return result;
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  };

  const handleSubmit = async () => {
    try {
      if (!city.trim()) return;

      setIsLoading(true);
      setError(false);

      const newinfo = await weatherInfo();
      updateWeatherInfo(newinfo);
      setCity("");
    } catch (error) {
      setError(true);
      console.error("Weather fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (evt) => {
    setCity(evt.target.value);
    if (error) setError(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 md:p-8 border border-white/20 shadow-2xl">
        <h2 className="text-white text-2xl font-semibold mb-6 text-center">
          Search for the weather
        </h2>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={city}
              onChange={handleChange}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name..."
              className="w-full pl-12 pr-4 py-4 bg-white/20 border border-white/30 rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent backdrop-blur-sm text-lg transition-all duration-300"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={isLoading || !city.trim()}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg text-lg min-w-[120px]"
          >
            {isLoading ? (
              <div className="flex items-center gap-2 justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                <span>Searching...</span>
              </div>
            ) : (
              "Search"
            )}
          </button>
        </div>

        {error && (
          <div className="flex items-center justify-center gap-2 mt-4 p-3 bg-red-500/20 border border-red-400/30 rounded-2xl backdrop-blur-sm">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-200 text-center">
              No such place exists. Please try another city.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
