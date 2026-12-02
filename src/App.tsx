import { AcolherProvider } from './contexts/AcolherContext';
import { AppRoutes } from './routes/AppRoutes';

export function App() {
  return (
    <AcolherProvider>
      <AppRoutes />
    </AcolherProvider>
  );
}

export default App;
