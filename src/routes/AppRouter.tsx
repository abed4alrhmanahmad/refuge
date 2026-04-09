import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import RootLayout from '../layouts/RootLayout';
import AuthLayout from '../layouts/AuthLayout';
import HomePage from '../pages/HomePage';
import DonorDashboard from '../pages/DonorDashboard';
import RecipientDashboard from '../pages/RecipientDashboard';
import DonationDetails from '../pages/DonationDetails';
import DonationForm from '../pages/DonationForm';
import LoginPage from '../pages/LoginPage';
import SignupPage from '../pages/SignupPage';
import NotFound from '../pages/NotFound';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'donor', element: <DonorDashboard /> },
      { path: 'browse', element: <RecipientDashboard /> },
      { path: 'donation/:id', element: <DonationDetails /> },
      { path: 'add', element: <DonationForm /> },
      { path: 'edit/:id', element: <DonationForm /> },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <AuthLayout />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/signup', element: <SignupPage /> },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
