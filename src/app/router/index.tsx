import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AuthGuard } from './AuthGuard';
import { ProfileGuard } from './ProfileGuard';
import { LoginPage } from '@/features/auth/pages/LoginPage';
import { RegisterPage } from '@/features/auth/pages/RegisterPage';
import { ProfileSetupPage } from '@/features/profile/pages/ProfileSetupPage';
import { FeedPage } from '@/features/notes/pages/FeedPage';
import { MyNotesPage } from '@/features/notes/pages/MyNotesPage';
import { LikedNotesPage } from '@/features/notes/pages/LikedNotesPage';
import { NoteDetailPage } from '@/features/notes/pages/NoteDetailPage';
import { TagsPage } from '@/features/tags/pages/TagsPage';
import { TagDetailPage } from '@/features/tags/pages/TagDetailPage';
import { AppShell } from '@/shared/components/AppShell';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />, 
  },
  {
    path: '/register',
    element: <RegisterPage />, 
  },
  {
    element: <AuthGuard />,    
    children: [
      {
        path: '/setup-profile',
        element: <ProfileSetupPage />,      
      },
      {
        element: <ProfileGuard />,        
        children: [
          {
            element: <AppShell />,            
            children: [
              { path: '/', element: <FeedPage /> },
              { path: '/notes', element: <MyNotesPage /> },
              { path: '/notes/liked', element: <LikedNotesPage /> },
              { path: '/notes/:id', element: <NoteDetailPage /> },
              { path: '/tags', element: <TagsPage /> },
              { path: '/tags/:slug', element: <TagDetailPage /> },
              // Add other routes here
            ],
          },
        ],
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />, 
  },
]);
