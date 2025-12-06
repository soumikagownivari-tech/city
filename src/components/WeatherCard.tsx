function getAdvice(temp: number, condition: string) {
  const lower = condition.toLowerCase();

  if (temp >= 35) {
    return "It’s very hot today – drink plenty of water 💧 and avoid going out at noon.";
  }

  if (temp <= 18) {
    return "It’s quite cold – wear a sweater or jacket 🧥 and keep yourself warm.";
  }

  if (lower.includes("rain")) {
    return "Looks rainy – carry an umbrella ☔ and walk carefully.";
  }

  return "Weather is pleasant – have a great day 🙂";
}

import { Droplets, Wind, Thermometer, MapPin } from 'lucide-react';
import { WeatherData, getWeatherIcon, getWeatherSuggestion } from '@/lib/weather';
import { cn } from '@/lib/utils';

interface WeatherCardProps {
  weather: WeatherData;
  className?: string;
}

export function WeatherCard({ weather, className }: WeatherCardProps) {
  const suggestion = getWeatherSuggestion(
    weather.condition,
    weather.temperature,
    weather.windSpeed
  );

  return (
    <div className={cn("glass-card p-8 w-full max-w-md", className)}>
      {/* Location */}
      <div className="flex items-center justify-center gap-2 text-white/90 mb-2 animate-fade-in">
        <MapPin className="w-4 h-4" />
        <span className="text-lg font-medium">
          {weather.city}, {weather.country}
        </span>
      </div>
      {/* Weather Suggestion Message */}
<div className="mt-3 text-center text-white font-semibold">
  {suggestion}
</div>


      {/* Main temperature display */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={getWeatherIcon(weather.icon)}
          alt={weather.description}
          className="w-32 h-32 animate-float drop-shadow-lg"
        />
        <div className="text-7xl font-bold text-white animate-scale-in drop-shadow-lg">
          {weather.temperature}°
        </div>
        <p className="text-xl text-white/80 capitalize mt-1 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          {weather.description}
        </p>
      </div>

      {/* Weather details grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <WeatherDetail
          icon={<Thermometer className="w-5 h-5" />}
          label="Feels like"
          value={`${weather.feelsLike}°`}
          delay="0.2s"
        />
        <WeatherDetail
          icon={<Droplets className="w-5 h-5" />}
          label="Humidity"
          value={`${weather.humidity}%`}
          delay="0.3s"
        />
        <WeatherDetail
          icon={<Wind className="w-5 h-5" />}
          label="Wind"
          value={`${weather.windSpeed} km/h`}
          delay="0.4s"
        />
      </div>

      {/* Suggestion banner */}
      <div 
        className="bg-white/20 rounded-xl p-4 text-center animate-slide-up backdrop-blur-sm"
        style={{ animationDelay: '0.5s' }}
      >
        <p className="text-white font-medium drop-shadow-sm">{suggestion}</p>
      </div>
    </div>
  );
}

interface WeatherDetailProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  delay?: string;
}

function WeatherDetail({ icon, label, value, delay }: WeatherDetailProps) {
  return (
    <div 
      className="flex flex-col items-center gap-1 p-3 rounded-xl bg-white/10 animate-fade-in backdrop-blur-sm"
      style={{ animationDelay: delay }}
    >
      <div className="text-white/70">{icon}</div>
      <span className="text-xs text-white/60">{label}</span>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  );
}
