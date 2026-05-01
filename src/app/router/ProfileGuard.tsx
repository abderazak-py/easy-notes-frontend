import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/useAuthStore';

export const ProfileGuard = () => {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);

  // If we're still loading the user profile, show a skeleton or loader
  if (isLoading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh' }}>
        <div className="skeleton" style={{ width: '40px', height: '40px', borderRadius: '50%' }}></div>
      </div>
    );
  }

  // If no user is loaded (and not loading), something went wrong with the profile fetch
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Mandatory profile setup check
  if (!user.username) {
    return <Navigate to="/setup-profile" replace />;
  }

  return <Outlet />;
};
