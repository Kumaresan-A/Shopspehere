import { useEffect, useState } from 'react';
import { Wifi, WifiOff } from 'lucide-react';

const RECONNECTED_BANNER_DURATION_MS = 3500;

const getInitialOnlineState = (): boolean => {
  if (typeof navigator === 'undefined') {
    return true;
  }
  return navigator.onLine;
};

const NetworkStatusBanner = () => {
  const [isOnline, setIsOnline] = useState<boolean>(getInitialOnlineState);
  const [showReconnected, setShowReconnected] = useState(false);

  useEffect(() => {
    let timeoutId: number | undefined;

    const handleOffline = () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      setIsOnline(false);
      setShowReconnected(false);
    };

    const handleOnline = () => {
      setIsOnline(true);
      setShowReconnected(true);
      timeoutId = window.setTimeout(() => {
        setShowReconnected(false);
      }, RECONNECTED_BANNER_DURATION_MS);
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  if (isOnline && !showReconnected) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-2 px-4 py-2 text-xs font-medium text-white ${
        isOnline ? 'bg-emerald-600' : 'bg-amber-600'
      }`}
    >
      {isOnline ? (
        <>
          <Wifi className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back online. Data will sync automatically.</span>
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            You are offline. Cached pages remain available, but new requests may
            fail.
          </span>
        </>
      )}
    </div>
  );
};

export default NetworkStatusBanner;
