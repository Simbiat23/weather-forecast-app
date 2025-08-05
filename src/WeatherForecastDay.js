import React from "react";

export default function WeatherForecastDay(props) {
    
  function day() {
    let date = new Date(props.data.time * 1000);

    let days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];

    let day = days[date.getDay()];
    return day;
  }
  return (
    <div>
      <div className="forecast-day">{day()}</div>
      <div className="forecast-icon">
        <img
          src={props.data.condition.icon_url}
          alt={props.data.condition.description}
        />
      </div>
      <div forecast-temp>
        <span className="max-temp">
          {Math.round(props.data.temperature.maximum)}°
        </span>
        <span className="min-temp">
          {Math.round(props.data.temperature.minimum)}°
        </span>
      </div>
    </div>
  );
}
