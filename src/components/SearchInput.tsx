import { useState, KeyboardEvent } from 'react';
import { Search } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchInputProps {
  onSearch: (city: string) => void;
  isLoading?: boolean;
  className?: string;
}

export function SearchInput({ onSearch, isLoading, className }: SearchInputProps) {
  const [city, setCity] = useState('');
  const [error, setError] = useState('');

  const handleSearch = () => {
    const trimmedCity = city.trim();
    if (!trimmedCity) {
      setError('Please enter a city name');
      return;
    }
    setError('');
    onSearch(trimmedCity);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className={cn("w-full max-w-md", className)}>
      <div className="glass-card p-2 flex items-center gap-2">
        <input
          type="text"
          value={city}
          onChange={(e) => {
            setCity(e.target.value);
            if (error) setError('');
          }}
          onKeyDown={handleKeyDown}
          placeholder="Enter city name..."
          disabled={isLoading}
          className="flex-1 bg-transparent px-4 py-3 text-white placeholder:text-white/50 focus:outline-none disabled:opacity-50"
        />
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/25 text-white hover:bg-white/35 transition-all duration-200 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 backdrop-blur-sm"
          aria-label="Search"
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-300 animate-fade-in text-center drop-shadow-sm">
          {error}
        </p>
      )}
    </div>
  );
}
