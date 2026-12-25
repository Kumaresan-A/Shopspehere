import ErrorBoundary from '@/components/common/ErrorBoundary';
import NetworkStatusBanner from '@/components/common/NetworkStatusBanner';
import AppRoutes from './app/routers/routes';

const App = () => {
  return (
    <ErrorBoundary
      title="Application error"
      description="Something unexpected happened in ShopSphere. Click below to reload the view."
    >
      <NetworkStatusBanner />
      <AppRoutes />
    </ErrorBoundary>
  );
};

export default App;
