import { useState, useEffect } from 'react'
import './App.css'
import SearchBox from './SearchBox'
import WeatherCard from './WeatherCard'
import ErrorMessage from './ErrorMessage'

function App() {
  const [city, setCity] = useState('Dhaka')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async () => {
    if (city.trim() === '') 
      return
    setLoading(true)
    setError('')
    setWeather(null)

    try {
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      )
      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error('City not found!')
      }

      const { latitude, longitude, name, country } = geoData.results[0]

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      )
      const weatherData = await weatherResponse.json()

      setWeather({
        name: `${name}, ${country}`,
        temp: Math.round(weatherData.current.temperature_2m),
        humidity: weatherData.current.relative_humidity_2m,
        wind: Math.round(weatherData.current.wind_speed_10m),
        code: weatherData.current.weather_code,
      })

    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather()
  }, [])

  const getBackground = (code) => {
    if (code === 0) 
      return 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1200'
    if (code <= 3) 
      return 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200'
    if (code <= 48) 
      return 'https://images.unsplash.com/photo-1487621167305-5d248087c724?w=1200'
    if (code <= 67) 
      return 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=1200'
    if (code <= 77) 
      return 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=1200'
    if (code <= 99) 
      return 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?w=1200'
    
    return 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=1200'
  }

  return (
    <div
      className="container"
      style={{
        backgroundImage: weather ? `url(${getBackground(weather.code)})` : 'none'
      }}
    >
      <div className="inner">
        <h1>Weather App</h1>
        <SearchBox
          city={city}
          onCityChange={setCity}
          onSearch={fetchWeather}
        />
        {loading && <p style={{color: 'white'}}>Loading...</p>}
        {error && <ErrorMessage message={error} />}
        {weather && !loading && <WeatherCard weather={weather} />}
      </div>
    </div>
  )
}

export default App