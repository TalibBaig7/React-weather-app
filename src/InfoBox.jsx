import React from "react";
import {
  MapPin,
  Thermometer,
  Droplets,
  Wind,
  Eye,
  Cloud,
  Sun,
  CloudRain,
  CloudSnow,
  Zap,
} from "lucide-react";

export default function InfoBox({ info }) {
  const getWeatherIcon = (weather, iconCode) => {
    const weatherLower = weather?.toLowerCase() || "";

    if (weatherLower.includes("clear") || weatherLower.includes("sunny")) {
      return <Sun className="w-12 h-12 text-yellow-400" />;
    } else if (weatherLower.includes("cloud")) {
      return <Cloud className="w-12 h-12 text-gray-400" />;
    } else if (
      weatherLower.includes("rain") ||
      weatherLower.includes("drizzle")
    ) {
      return <CloudRain className="w-12 h-12 text-blue-400" />;
    } else if (weatherLower.includes("snow")) {
      return <CloudSnow className="w-12 h-12 text-blue-200" />;
    } else if (
      weatherLower.includes("thunder") ||
      weatherLower.includes("storm")
    ) {
      return <Zap className="w-12 h-12 text-purple-400" />;
    } else {
      return <Cloud className="w-12 h-12 text-gray-400" />;
    }
  };

  const getGradientByWeather = (weather) => {
    const weatherLower = weather?.toLowerCase() || "";

    if (weatherLower.includes("clear") || weatherLower.includes("sunny")) {
      return "from-yellow-400/20 to-orange-600/20";
    } else if (weatherLower.includes("rain")) {
      return "from-blue-400/20 to-indigo-600/20";
    } else if (weatherLower.includes("cloud")) {
      return "from-gray-400/20 to-slate-600/20";
    } else if (weatherLower.includes("snow")) {
      return "from-blue-200/20 to-cyan-400/20";
    } else {
      return "from-blue-400/20 to-purple-600/20";
    }
  };

  if (!info) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Weather Card */}
      <div
        className={`lg:col-span-2 bg-gradient-to-br ${getGradientByWeather(
          info.weather
        )} backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl`}
      >
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 text-white mb-3">
              <MapPin className="w-6 h-6" />
              <span className="text-3xl font-bold">{info.city}</span>
              {info.country && (
                <span className="text-xl text-blue-200">{info.country}</span>
              )}
            </div>
            <p className="text-blue-200 capitalize text-lg">{info.weather}</p>
          </div>
          <div className="text-center">
            <div className="mb-4">
              {getWeatherIcon(info.weather, info.icon)}
            </div>
            <div className="text-6xl font-bold text-white mb-2">
              {Math.round(info.temp)}°C
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
            <Thermometer className="w-6 h-6 text-red-400 mx-auto mb-2" />
            <p className="text-white font-semibold text-lg">
              {Math.round(info.feelslike)}°C
            </p>
            <p className="text-blue-200 text-sm">Feels like</p>
          </div>
          <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
            <Droplets className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <p className="text-white font-semibold text-lg">{info.humidity}%</p>
            <p className="text-blue-200 text-sm">Humidity</p>
          </div>
          {info.windSpeed && (
            <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <Wind className="w-6 h-6 text-gray-300 mx-auto mb-2" />
              <p className="text-white font-semibold text-lg">
                {Math.round(info.windSpeed * 3.6)} km/h
              </p>
              <p className="text-blue-200 text-sm">Wind Speed</p>
            </div>
          )}
          {info.visibility && (
            <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
              <Eye className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <p className="text-white font-semibold text-lg">
                {info.visibility} km
              </p>
              <p className="text-blue-200 text-sm">Visibility</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
            <h4 className="text-white font-semibold mb-4 flex items-center gap-2">
              <Thermometer className="w-5 h-5" />
              Temperature Range
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-blue-200">Maximum:</span>
                <span className="text-white font-semibold">
                  {Math.round(info.temp_max)}°C
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-200">Minimum:</span>
                <span className="text-white font-semibold">
                  {Math.round(info.temp_min)}°C
                </span>
              </div>
            </div>
          </div>

          {info.pressure && (
            <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <h4 className="text-white font-semibold mb-4">
                Atmospheric Pressure
              </h4>
              <div className="text-center">
                <span className="text-3xl font-bold text-white">
                  {info.pressure}
                </span>
                <span className="text-blue-200 ml-2">hPa</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Side Panel with Additional Info */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-indigo-400/20 to-purple-600/20 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
          <h3 className="text-white text-xl font-semibold mb-4">
            Weather Summary
          </h3>
          <div className="space-y-4">
            <div className="text-center p-4 bg-white/10 rounded-2xl">
              <div className="text-4xl font-bold text-white mb-2">
                {Math.round(info.temp)}°C
              </div>
              <div className="text-blue-200 capitalize">{info.weather}</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="text-center">
                <div className="text-lg font-semibold text-white">
                  {Math.round(info.temp_max)}°
                </div>
                <div className="text-xs text-blue-200">High</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold text-white">
                  {Math.round(info.temp_min)}°
                </div>
                <div className="text-xs text-blue-200">Low</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-400/20 to-teal-600/20 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-2xl">
          <h3 className="text-white text-xl font-semibold mb-4">
            Comfort Index
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Feels Like</span>
              <span className="text-white font-semibold">
                {Math.round(info.feelslike)}°C
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Humidity</span>
              <span className="text-white font-semibold">{info.humidity}%</span>
            </div>
            <div className="mt-4 p-3 bg-white/10 rounded-xl">
              <div className="text-center">
                <div className="text-sm text-blue-200 mb-1">Comfort Level</div>
                <div className="text-lg font-semibold text-white">
                  {info.humidity > 70
                    ? "Humid"
                    : info.humidity < 30
                    ? "Dry"
                    : "Comfortable"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
