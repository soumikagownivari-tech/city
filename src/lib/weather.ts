// Weather API utilities

export interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

export type WeatherType = 'sunny' | 'cloudy' | 'rainy' | 'cold' | 'default';

// OpenWeather API Key - For production, store this securely
const API_KEY = '1df4d746a8b0c0ff97088f81a4a11da0'; // User needs to replace this

export async function fetchWeather(city: string): Promise<WeatherData> {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
  );

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('City not found');
    }
    if (response.status === 401) {
      throw new Error('Invalid API key. Please add your OpenWeather API key.');
    }
    throw new Error('Failed to fetch weather data');
  }

  const data = await response.json();

  return {
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    condition: data.weather[0].main,
    description: data.weather[0].description,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
    icon: data.weather[0].icon,
  };
}

export function getWeatherType(condition: string, temperature: number): WeatherType {
  const lowerCondition = condition.toLowerCase();
  
  if (temperature < 15) {
    return 'cold';
  }
  
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle') || lowerCondition.includes('thunderstorm')) {
    return 'rainy';
  }
  
  if (lowerCondition.includes('cloud') || lowerCondition.includes('mist') || lowerCondition.includes('fog')) {
    return 'cloudy';
  }
  
  if (lowerCondition.includes('clear') || lowerCondition.includes('sun')) {
    return 'sunny';
  }
  
  return 'default';
}

export function getWeatherSuggestion(condition: string, temperature: number, windSpeed: number): string {
  // Check temperature first
  if (temperature > 32) {
    return "It's very hot! Drink more water 💧";
  }
  
  if (temperature < 15) {
    return "It's cold! Wear warm clothes ❄️";
  }
  
  // Check wind speed (km/h)
  if (windSpeed > 30) {
    return "Windy outside! Be careful while traveling 🌬️";
  }
  
  // Check weather condition
  const lowerCondition = condition.toLowerCase();
  
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle') || lowerCondition.includes('thunderstorm')) {
    return "It might rain! Carry an umbrella ☔";
  }
  
  if (lowerCondition.includes('cloud')) {
    return "Cloudy skies! Light weather today ☁️";
  }
  
  if (lowerCondition.includes('clear') || lowerCondition.includes('sun')) {
    return "Beautiful sunny day! Enjoy the outdoors ☀️";
  }
  
  return "Have a great day! 🌈";
}

export function getWeatherIcon(iconCode: string): string {
  return `https://openweathermap.org/img/wn/${iconCode}@4x.png`;
}

// localStorage helpers
const STORAGE_KEY = 'lastSearchedCity';

export function saveLastCity(city: string): void {
  localStorage.setItem(STORAGE_KEY, city);
}

export function getLastCity(): string | null {
  return localStorage.getItem(STORAGE_KEY);
}
