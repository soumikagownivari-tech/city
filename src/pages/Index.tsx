import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Snowflake } from 'lucide-react';
import { SearchInput } from '@/components/SearchInput';
import { WeatherCard } from '@/components/WeatherCard';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';
import { ThemeToggle } from '@/components/ThemeToggle';
import { 
  fetchWeather, 
  getWeatherType, 
  getLastCity, 
  saveLastCity,
  WeatherData,
  WeatherType 
} from '@/lib/weather';
import { cn } from '@/lib/utils';

// Import background images
import bgSunny from '@/assets/bg-sunny.jpg';
import bgCloudy from '@/assets/bg-cloudy.jpg';
import bgRainy from '@/assets/bg-rainy.jpg';
import bgCold from '@/assets/bg-cold.jpg';
import bgDefault from '@/assets/bg-default.jpg';

const Index = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [weatherType, setWeatherType] = useState<WeatherType>('default');

  // Load last searched city on mount
  useEffect(() => {
    const lastCity = getLastCity();
    if (lastCity) {
      handleSearch(lastCity);
    }
  }, []);

  const handleSearch = async (city: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await fetchWeather(city);
      setWeather(data);
      setWeatherType(getWeatherType(data.condition, data.temperature));
      saveLastCity(city);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setWeather(null);
    } finally {
      setIsLoading(false);
    }
  };

  const getBackgroundImage = () => {
    switch (weatherType) {
      case 'sunny':
        return bgSunny;
      case 'cloudy':
        return bgCloudy;
      case 'rainy':
        return bgRainy;
      case 'cold':
        return bgCold;
      default:
        return bgDefault;
    }
  };

  const getBackgroundIcon = () => {
    switch (weatherType) {
      case 'sunny':
        return <Sun className="w-96 h-96 text-white/10" />;
      case 'cloudy':
        return <Cloud className="w-96 h-96 text-white/10" />;
      case 'rainy':
        return <CloudRain className="w-96 h-96 text-white/10" />;
      case 'cold':
        return <Snowflake className="w-96 h-96 text-white/10" />;
      default:
        return <Sun className="w-96 h-96 text-white/10" />;
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background image */}
      <div 
        className="absolute inset-0 transition-all duration-1000 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${getBackgroundImage()})` }}
      />
      
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Background decorative icon */}
      <div className="absolute -bottom-20 -right-20 animate-spin-slow pointer-events-none">
        {getBackgroundIcon()}
      </div>
      <div className="absolute -top-20 -left-20 animate-float pointer-events-none opacity-50">
        {getBackgroundIcon()}
      </div>

      {/* Theme toggle */}
      <div className="absolute top-6 right-6 z-10">
        <ThemeToggle />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Header */}
        <div className="text-center mb-8 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Weather App
          </h1>
          <p className="text-white/80 drop-shadow-md">
            Search for any city to get the current weather
          </p>
        </div>

        {/* Search input */}
        <SearchInput 
          onSearch={handleSearch} 
          isLoading={isLoading}
          className="mb-8"
        />

        {/* Content area */}
        <div className="w-full flex justify-center">
          {isLoading && <LoadingSpinner />}
          
          {error && !isLoading && (
            <ErrorMessage message={error} />
          )}
          
          {weather && !isLoading && !error && (
            <WeatherCard weather={weather} />
          )}

          {!weather && !isLoading && !error && (
            <div className="glass-card p-8 text-center max-w-md animate-scale-in">
              <div className="flex justify-center mb-4">
                <Cloud className="w-16 h-16 text-white/60 animate-float" />
              </div>
              <p className="text-white/80">
                Enter a city name to see the weather forecast
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Index;
