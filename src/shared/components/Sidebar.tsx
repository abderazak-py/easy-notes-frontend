import { NavLink } from 'react-router-dom';
import { Home, FileText, Heart, Tag, Settings, LogOut, Sun, Moon } from 'lucide-react';
import { useAuthStore } from '@/app/stores/useAuthStore';
import { useTheme } from '../hooks/useTheme';
import { Button } from './Button';

export const Sidebar = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/notes', icon: FileText, label: 'Notes' },
    { to: '/notes/liked', icon: Heart, label: 'Liked' },
    { to: '/tags', icon: Tag, label: 'Tags' },
  ];

  return (
    <aside className="sidebar">
      <div style={{ padding: 'var(--space-2) var(--space-4)', marginBottom: 'var(--space-6)' }}>
        <h1 style={{
          fontSize: 'var(--text-lg)',
          fontWeight: 800,
          color: 'var(--color-text)',
          letterSpacing: '-0.04em',
          margin: 0
        }}>
          Easy Notes
        </h1>
      </div>

      <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)', flex: 1 }}>
        {navItems.map((item) => (
          <NavLink
            end
            key={item.to}
            to={item.to}
            className={({ isActive }) => `nav-item ${isActive ? 'is-active' : ''}`}
          >
            {({ isActive }) => (
              <>
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar__footer" style={{
        marginTop: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-4)',
        paddingTop: 'var(--space-4)',
        borderTop: '1px solid var(--color-divider)'
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-1)', width: '100%' }}>
          <div className="sidebar__user-info">
            <p style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 700,
              color: 'var(--color-text)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              margin: 0
            }}>
              {user?.name}
            </p>
            <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', margin: 0 }}>
              @{user?.username}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-1)', padding: '0 var(--space-1)' }}>
          <Button
            variant="ghost"
            isIcon
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </Button>
          <div style={{ flex: 1 }} />
          <Button
            variant="ghost"
            isIcon
            onClick={logout}
            aria-label="Logout"
          >
            <LogOut size={18} />
          </Button>
        </div>
      </div>
    </aside>
  );
};
