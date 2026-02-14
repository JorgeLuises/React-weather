import styles from "./App.module.css";
import Alert from "./components/Alert/Alert";
import Form from "./components/form/Form";
import Spiner from "./components/Spiner/Spiner";
import WeatherDetail from "./components/WeatherDetail/WeatherDetail";
import useWeather from "./hooks/useWeather";

function App() {

  const {weather, fetchWeather, hasData, loading, notFound} = useWeather()

  return (
    <>
      <h1 className={styles.title}>Consulta el clima en tu ciudad-país</h1>

      <div className={styles.container}>
        <Form fetchWeather={fetchWeather}/>
        
        {loading && <Spiner />}
        {hasData && <WeatherDetail weather={weather}/>}
        {notFound && <Alert>Ciudad no encontrada</Alert>}
      </div>
    </>
  )
}

export default App
