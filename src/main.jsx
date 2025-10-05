import React from "react";
import ReactDOM from "react-dom/client";
import WeatherApp from "./WeatherApp.jsx"; // ← Should import WeatherApp
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WeatherApp /> // ← Should render WeatherApp
  </React.StrictMode>
);
