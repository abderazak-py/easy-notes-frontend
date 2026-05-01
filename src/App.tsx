import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './app/router';
import { useAuthStore } from './app/stores/useAuthStore';
import { apiClient } from './shared/services/apiClient';
import { useTheme } from './shared/hooks/useTheme';

function App() {
  const setUser = useAuthStore((state) => state.setUser);
  const setLoading = useAuthStore((state) => state.setLoading);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  useTheme(); // Initialize theme globally

  useEffect(() => {
    const fetchProfile = async () => {
      if (!isAuthenticated) {
        setLoading(false);
        return;
      }

      setLoading(true);
      try {
        const response = await apiClient.get('/profile');
        const userData = response.data.data || response.data.user || response.data;
        setUser(userData);
      } catch (error) {
        console.error('Failed to fetch profile', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isAuthenticated, setUser, setLoading]);

  return <RouterProvider router={router} />;
}

export default App;
