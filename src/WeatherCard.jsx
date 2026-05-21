function WeatherCard({ weather }) {

  const getDescription = (code) => {
    if (code === 0) return 'Clear Sky'
    if (code <= 3) return 'Partly Cloudy'
    if (code <= 48) return 'Foggy'
    if (code <= 67) return 'Rainy'
    if (code <= 77) return 'Snowy'
    if (code <= 99) return 'Thunderstorm'
    return 'Unknown'
  }

  return (
    <div className="weather-box">
      <h2 className="city-name">{weather.name}</h2>
      <p className="temperature">{weather.temp}°C</p>
      <p className="description">{getDescription(weather.code)}</p>
      <div className="details">
        <p>Humidity: {weather.humidity}%</p>
        <p>Wind: {weather.wind} km/h</p>
      </div>
    </div>
  )
}

export default WeatherCard