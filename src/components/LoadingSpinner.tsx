import { Cloud, Sun, CloudRain } from 'lucide-react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  className?: string;
}

export function LoadingSpinner({ className }: LoadingSpinnerProps) {
  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative w-24 h-24">
        {/* Sun in background */}
        <Sun className="absolute inset-0 w-full h-full text-yellow-300 animate-spin-slow opacity-50" />
        {/* Cloud floating */}
        <Cloud className="absolute top-2 left-2 w-12 h-12 text-white/80 animate-float" />
        {/* Rain cloud */}
        <CloudRain 
          className="absolute bottom-0 right-0 w-10 h-10 text-white animate-float" 
          style={{ animationDelay: '0.5s' }}
        />
      </div>
      <p className="text-white/90 animate-pulse-slow font-medium drop-shadow-md">
        Fetching weather data...
      </p>
    </div>
  );
}
