export interface Location {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1: string;
  timezone: string;
}

export interface WeatherData {
  current: {
    temp: number;
    feelsLike: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
  };
  daily: {
    tempMax: number;
    tempMin: number;
    precip: number;
    windMax: number;
    weatherCode: number;
  };
}

export type Unit = 'celsius' | 'fahrenheit';
