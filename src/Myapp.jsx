import React, { useState } from 'react'
import './Myapp.css'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'

import {
  faMagnifyingGlass,
  faSun,
  faCloud,
  faCloudRain,
  faSnowflake,
  faBolt
} from '@fortawesome/free-solid-svg-icons'


function Myapp() {

  const API_KEY = "9aecae7f0def3cbcba3bbfe9d6ad9ee1"

  const [search, setSearch] = useState("")
  const [data, setData] = useState(null)


  function handleInput(event) {
    setSearch(event.target.value)
  }


  const myFun = async () => {

    if (!search) return

    const get = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
    )

    const jsonData = await get.json()

    console.log(jsonData)

    setData(jsonData)
  }


  return (

    <div className="weather-app">

      <div className="weather-card">

        <h1>Weather App</h1>


        {/* SEARCH */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Enter city name"
            value={search}
            onChange={handleInput}
          />

          <button onClick={myFun}>
            <FontAwesomeIcon icon={faMagnifyingGlass} />
          </button>

        </div>


        {/* WEATHER */}

        {data && data.main && data.weather && (

          <div className="weather-result">

            <div className="city">
              {data.name}
            </div>


            <div className="weather-icon">

              <FontAwesomeIcon
                icon={
                  data.weather[0].main === "Clear"
                    ? faSun
                    : data.weather[0].main === "Rain"
                    ? faCloudRain
                    : data.weather[0].main === "Snow"
                    ? faSnowflake
                    : data.weather[0].main === "Thunderstorm"
                    ? faBolt
                    : faCloud
                }
              />

            </div>


            <div className="temperature">
              {Math.round(data.main.temp)}°C
            </div>


            <div className="condition">
              {data.weather[0].description}
            </div>


            {/* EXTRA INFORMATION */}

            <div className="weather-info">

              <div className="info-box">
                <p>Humidity</p>
                <p>{data.main.humidity}%</p>
              </div>


              <div className="info-box">
                <p>Feels Like</p>
                <p>{Math.round(data.main.feels_like)}°C</p>
              </div>


              <div className="info-box">
                <p>Wind</p>
                <p>{data.wind.speed} m/s</p>
              </div>

            </div>

          </div>

        )}

      </div>

    </div>

  )
}


export default Myapp