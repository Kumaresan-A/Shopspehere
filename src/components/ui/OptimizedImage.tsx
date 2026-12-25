import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'lazy' | 'eager';
}

const OptimizedImage = (props: OptimizedImageProps) => {
  const {
    src = '',
    alt,
    className = '',
    fallbackClassName = '',
    loading = 'lazy',
  } = props;

  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const handleError = () => {
    setFailedSrc(src);
  };

  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-gray-100 text-gray-400 dark:bg-gray-800 dark:text-gray-500 ${fallbackClassName}`}
      >
        <ImageOff className="h-6 w-6" aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={handleError}
      className={className}
    />
  );
};

export default OptimizedImage;
