import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';
import { NoteCard } from '@/shared/components/NoteCard';
import { useNoteActions } from '../hooks/useNoteActions';
import { Heart } from 'lucide-react';

export const LikedNotesPage = () => {
  const { toggleLike } = useNoteActions();

  const { data: notes, isLoading, error } = useQuery({
    queryKey: ['notes', 'liked'],
    queryFn: async () => {
      const response = await apiClient.get('/notes/liked');
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="feed">
        <header className="page-header">
          <div className="page-header__container">
            <div className="page-header__top">
              <h2 className="page-header__title">Liked Notes</h2>
            </div>
          </div>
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
    <div className="feed">
      <header className="page-header">
        <div className="page-header__container">
          <div className="page-header__top">
            <h2 className="page-header__title">Liked Notes</h2>
          </div>
        </div>
      </header>

      {error ? (
        <div style={{ color: 'var(--color-error)' }}>Error loading liked notes.</div>
      ) : notes?.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">
            <Heart size={40} />
          </div>
          <h3 className="empty-state__title">No liked notes yet</h3>
          <p className="empty-state__desc">
            Notes you like will appear here. Explore the feed to find interesting notes!
          </p>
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
  );
};
