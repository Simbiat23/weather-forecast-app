import React from "react";
import "./WeatherForecast.css";

export default function WeatherForecast(props) {
  let days = ["Sun", "Mon", "Tue", "Wed", "Thur", "Fri", "Sat"];

  let day = days[props.info.date.getDay()];
  return (
    <div className="WeatherForecast">
      <div className="row">
        <div className="col">
          <div className="forecast-day">{day}</div>
          <div className="forecast-icon">
            <img
              src={props.info.icon}
              alt={props.info.description}
              sizes="52"
            />
          </div>
          <div forecast-temp>
            <span className="max-temp">21°</span>
            <span className="min-temp">13°</span>
          </div>
        </div>
      </div>
    </div>
  );
}
