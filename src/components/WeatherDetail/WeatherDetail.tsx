import { IconContext } from "react-icons";
import type { Weather } from "../../hooks/useWeather";
import { formatTemperature } from "../../utils";
import { TiWeatherSunny, TiWeatherPartlySunny, TiWeatherCloudy, TiWeatherSnow } from "react-icons/ti";
import styles from "./WeatherDetail.module.css";

type WeatherDetailProps = {
  weather: Weather
}

export default function WeatherDetail({ weather }: WeatherDetailProps) {
  return (
    <div className={styles.container}>
      <h2>Clima en: {weather.name}</h2>

      <div className={styles.mainTemp}>
        <p className={styles.currentTemp}>{formatTemperature(weather.main.temp)}&deg;C</p>
        <IconContext.Provider value={{ size: "6rem" }}>
          {formatTemperature(weather.main.temp) >= 28 ? <TiWeatherSunny />
            : formatTemperature(weather.main.temp) <= 25 && formatTemperature(weather.main.temp) >= 20 ? <TiWeatherPartlySunny />
            : formatTemperature(weather.main.temp) <= 19 && formatTemperature(weather.main.temp) >= 12 ? <TiWeatherCloudy />
            : <TiWeatherSnow />}
        </IconContext.Provider>
      </div>

      <div className={styles.temps}>
        <p>Maxima: <span>{formatTemperature(weather.main.temp_max)}&deg;C</span></p>
        <p>Minima: <span>{formatTemperature(weather.main.temp_min)}&deg;C</span></p>
      </div>
    </div>
  )
}
