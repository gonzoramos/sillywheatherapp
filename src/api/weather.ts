import axios from 'axios';
import type { Unit, WeatherData } from '../types';

const FORECAST_BASE = 'https://api.open-meteo.com/v1/forecast';

interface ForecastResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    weather_code: number[];
    wind_speed_10m_max: number[];
  };
}

export async function getForecast(
  lat: number,
  lon: number,
  unit: Unit,
): Promise<WeatherData> {
  const tempUnit = unit === 'celsius' ? 'celsius' : 'fahrenheit';
  const windUnit = unit === 'celsius' ? 'kmh' : 'mph';

  const { data } = await axios.get<ForecastResponse>(FORECAST_BASE, {
    params: {
      latitude: lat,
      longitude: lon,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m',
      daily: 'temperature_2m_max,temperature_2m_min,precipitation_sum,weather_code,wind_speed_10m_max',
      temperature_unit: tempUnit,
      wind_speed_unit: windUnit,
      forecast_days: 1,
      timezone: 'auto',
    },
  });

  return {
    current: {
      temp: data.current.temperature_2m,
      feelsLike: data.current.apparent_temperature,
      humidity: data.current.relative_humidity_2m,
      windSpeed: data.current.wind_speed_10m,
      weatherCode: data.current.weather_code,
    },
    daily: {
      tempMax: data.daily.temperature_2m_max[0],
      tempMin: data.daily.temperature_2m_min[0],
      precip: data.daily.precipitation_sum[0],
      windMax: data.daily.wind_speed_10m_max[0],
      weatherCode: data.daily.weather_code[0],
    },
  };
}
