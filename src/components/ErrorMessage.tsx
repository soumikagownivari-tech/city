import { CloudOff, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorMessageProps {
  message: string;
  className?: string;
}

export function ErrorMessage({ message, className }: ErrorMessageProps) {
  const isNotFound = message.toLowerCase().includes('not found');

  return (
    <div className={cn("glass-card p-8 text-center max-w-md animate-scale-in", className)}>
      <div className="flex justify-center mb-4">
        {isNotFound ? (
          <CloudOff className="w-16 h-16 text-white/60 animate-float" />
        ) : (
          <AlertCircle className="w-16 h-16 text-red-400 animate-float" />
        )}
      </div>
      <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-md">
        {isNotFound ? 'City Not Found' : 'Oops!'}
      </h3>
      <p className="text-white/80">{message}</p>
      {message.includes('API key') && (
        <p className="text-sm text-white/70 mt-4">
          Get your free API key at{' '}
          <a 
            href="https://openweathermap.org/api" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-yellow-300 hover:underline"
          >
            openweathermap.org
          </a>
        </p>
      )}
    </div>
  );
}
