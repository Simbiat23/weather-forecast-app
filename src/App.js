import "./App.css";
import Weather from "./Weather";

function App() {
  return (
    <div className="App">
      <div className="container">
        <Weather defaultCity="London" />
        <footer>
          This project was coded by{" "}
          <a
            href="https://simbiats-portfolio.netlify.app/"
            target="blank"
            rel="noreferrer"
          >
            Simbiat Taofeek
          </a>{" "}
          and open-sourced on {""}
          <a
            href="https://github.com/Simbiat23/react-weather-app"
            target="_blank"
            rel="noreferrer"
          >
            Github
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
