import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';
import { NoteCard } from '@/shared/components/NoteCard';
import { Plus } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { CreateNoteModal } from '../components/CreateNoteModal';
import { useNoteActions } from '../hooks/useNoteActions';

export const FeedPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'feed' | 'public'>('feed');
  const queryClient = useQueryClient();
  const { toggleLike } = useNoteActions();

  const { data: notes, isLoading, error } = useQuery({
    queryKey: ['notes', activeTab],
    queryFn: async () => {
      const endpoint = activeTab === 'feed' ? '/notes/feed' : '/public-notes';
      const response = await apiClient.get(endpoint);
      return response.data.data;
    },
  });

  const handleSuccess = () => {
    queryClient.invalidateQueries({ queryKey: ['notes', activeTab] });
    if (activeTab === 'public') {
        queryClient.invalidateQueries({ queryKey: ['notes', 'feed'] });
    }
  };

  if (isLoading) {
    return (
      <div className="feed">
        <header className="page-header">
          <div className="skeleton-heading skeleton"></div>
        </header>
        {[1, 2, 3].map((i) => (
          <div key={i} className="note-card" style={{ height: '200px' }}>
            <div className="skeleton" style={{ height: '100%', width: '100%' }}></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <div className="feed">
        <header className="page-header">
          <div className="page-header__container">
            <div className="page-header__top">
              <h2 className="page-header__title">Home Feed</h2>
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus size={18} />
                <span>New Note</span>
              </Button>
            </div>
            
            <div className="tabs">
              <button 
                onClick={() => setActiveTab('feed')}
                className={`tab-btn ${activeTab === 'feed' ? 'is-active' : ''}`}
              >
                Following
              </button>
              <button 
                onClick={() => setActiveTab('public')}
                className={`tab-btn ${activeTab === 'public' ? 'is-active' : ''}`}
              >
                Discover
              </button>
            </div>
          </div>
        </header>

        {error ? (
          <div style={{ color: 'var(--color-error)', padding: 'var(--space-8)', textAlign: 'center' }}>Error loading feed.</div>
        ) : notes?.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Plus size={32} strokeWidth={2.5} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              <h3 className="empty-state__title">
                {activeTab === 'feed' ? 'Your feed is empty' : 'No public notes yet'}
              </h3>
              <p className="empty-state__desc">
                {activeTab === 'feed' 
                  ? 'Follow some users to see their notes here, or check out the Discover tab to find inspiration.' 
                  : 'Be the first to share a public note with the world!'}
              </p>
            </div>
            {activeTab === 'feed' ? (
              <Button variant="secondary" onClick={() => setActiveTab('public')}>
                Explore Discover Tab
              </Button>
            ) : (
              <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                Create Your First Note
              </Button>
            )}
          </div>
        ) : (
          <div className="feed-list">
            {notes?.map((note: any) => (
              <NoteCard 
                key={note.id} 
                note={note} 
                onLike={() => toggleLike(note.id, note.liked_by_me)}
              />
            ))}
          </div>
        )}
      </div>

      <CreateNoteModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={handleSuccess} 
      />
    </>
  );
};
