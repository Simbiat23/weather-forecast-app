import React, { useState } from "react";
import "./Weather.css";
import axios from "axios";
import WeatherInfo from "./WeatherInfo";

export default function Weather(props) {
  const [city, setCity] = useState(props.defaultCity);
  const [weatherData, setWeatherData] = useState({});
  const [ready, setReady] = useState(false);

  function handleResponse(response) {
    setWeatherData({
      temperature: response.data.temperature.current,
      date: new Date(response.data.time * 1000),
      wind: response.data.wind.speed,
      humidity: response.data.temperature.humidity,
      city: response.data.city,
      description: response.data.condition.description,
      icon: response.data.condition.icon_url,
    });
    setReady(true);
  }
  function handleSubmit(event) {
    event.preventDefault();
    search();
  }
  function handleCityChange(event) {
    setCity(event.target.value);
  }

  function search() {
    const apiKey = "t07aaefccae3394of62526e7dc0c0bad";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;
    axios.get(apiUrl).then(handleResponse);
  }

  if (ready) {
    return (
      <div className="Weather">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-8">
              <input
                type="search"
                placeholder="Enter a city.."
                className="form-control"
                autoFocus="on"
                onChange={handleCityChange}
              />
            </div>
            <div className="col-3">
              <input
                type="submit"
                value="Search"
                className="btn btn-primary w-100"
              />
            </div>
          </div>
        </form>
        <WeatherInfo data={weatherData} />
      </div>
    );
  } else {
    search();
    return "loading...";
  }
}
// import React, { useState, useEffect } from "react";
// import "./Weather.css";
// import axios from "axios";
// import WeatherInfo from "./WeatherInfo";

// export default function Weather(props) {
//   const [city, setCity] = useState(props.defaultCity);
//   const [weatherData, setWeatherData] = useState(null);

//   function handleResponse(response) {
//     setWeatherData({
//       temperature: response.data.temperature.current,
//       date: new Date(response.data.time * 1000),
//       wind: response.data.wind.speed,
//       humidity: response.data.temperature.humidity,
//       city: response.data.city,
//       description: response.data.condition.description,
//       icon: response.data.condition.icon_url,
//     });
//   }

//   function handleSubmit(event) {
//     event.preventDefault();
//     search(); // Search when the user submits
//   }

//   function handleCityChange(event) {
//     setCity(event.target.value); // Update city state
//   }

//   function search() {
//     const apiKey = "t07aaefccae3394of62526e7dc0c0bad";
//     const apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}`;
//     axios.get(apiUrl).then(handleResponse);
//   }

//   // ✅ Fetch once when the component mounts
//   useEffect(() => {
//     search();
//   });

//   if (!weatherData) {
//     return <p>Loading...</p>;
//   }

//   return (
//     <div className="Weather">
//       <form onSubmit={handleSubmit}>
//         <div className="row">
//           <div className="col-8">
//             <input
//               type="search"
//               placeholder="Enter a city.."
//               className="form-control"
//               autoFocus
//               onChange={handleCityChange}
//             />
//           </div>
//           <div className="col-3">
//             <input
//               type="submit"
//               value="Search"
//               className="btn btn-primary w-100"
//             />
//           </div>
//         </div>
//       </form>
//       <WeatherInfo data={weatherData} />
//     </div>
//   );
// }
