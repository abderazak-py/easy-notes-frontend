import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/app/stores/useAuthStore';
import { apiClient } from '@/shared/services/apiClient';
import { Input } from '@/shared/components/Input';
import { Button } from '@/shared/components/Button';

export const ProfileSetupPage = () => {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    username: '',
    bio: '',
    gender: 'male' as 'male' | 'female',
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
      }));
    }
    
    if (user?.username) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await apiClient.post('/profile/setup', formData);
      const userData = response.data.data || response.data.user || response.data;
      setUser(userData);
      navigate('/', { replace: true });
    } catch (err: any) {
      const message = err.response?.data?.message || '';
      
      if (message.includes('already set up')) {
        // Profile exists, let's fetch it to sync state and redirect
        try {
          const profileRes = await apiClient.get('/profile');
          setUser(profileRes.data.data || profileRes.data);
          navigate('/', { replace: true });
          return;
        } catch (fetchErr) {
          setError('Profile already setup but failed to sync. Please refresh.');
        }
      } else {
        setError(message || 'Failed to setup profile. Please check your details.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100dvh', padding: 'var(--space-4)', backgroundColor: 'var(--color-bg)' }}>
      <div className="card" style={{ maxWidth: '480px', width: '100%', padding: 'var(--space-8)', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}>
        <h1 style={{ fontSize: 'var(--text-xl)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>Complete Your Profile</h1>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)', fontSize: 'var(--text-sm)' }}>
          Choose a unique username and tell us a bit about yourself.
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <Input
            label="Name"
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="How should we call you?"
            required
            maxLength={20}
          />

          <Input
            label="Username"
            type="text"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, '') })}
            placeholder="unique_username"
            hint="Letters, numbers, and underscores only."
            required
            minLength={3}
            maxLength={20}
          />

          <div className="input-group">
            <label className="label">Bio (Optional)</label>
            <textarea
              className="input"
              style={{ minHeight: '100px', resize: 'vertical' }}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="A short intro about you..."
              maxLength={200}
            />
          </div>

          <div className="input-group">
            <label className="label">Gender</label>
            <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer', fontSize: 'var(--text-sm)' }}>
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === 'male'}
                  onChange={() => setFormData({ ...formData, gender: 'male' })}
                />
                Male
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer', fontSize: 'var(--text-sm)' }}>
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === 'female'}
                  onChange={() => setFormData({ ...formData, gender: 'female' })}
                />
                Female
              </label>
            </div>
          </div>

          {error && <p style={{ color: 'var(--color-error)', fontSize: 'var(--text-xs)' }}>{error}</p>}

          <Button type="submit" disabled={isLoading} style={{ marginTop: 'var(--space-2)' }}>
            {isLoading ? 'Saving...' : 'Finish Setup'}
          </Button>
        </form>
      </div>
    </div>
  );
};
