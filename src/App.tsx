import { AuthProvider } from './context/AuthContext';
import { DonationsProvider } from './context/DonationsContext';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <DonationsProvider>
        <AppRouter />
      </DonationsProvider>
    </AuthProvider>
  );
}
