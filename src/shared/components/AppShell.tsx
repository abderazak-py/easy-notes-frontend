import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TagsSidebar } from '@/features/tags/components/TagsSidebar';

export const AppShell = () => {
  return (
    <div className="app-shell">
      <Sidebar />
      <main className="app-shell__main">
        <div className="app-shell__content">
          <Outlet />
        </div>
      </main>
      <TagsSidebar />
    </div>
  );
};
