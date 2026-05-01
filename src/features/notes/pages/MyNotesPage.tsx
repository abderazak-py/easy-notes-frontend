import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';
import { NoteCard } from '@/shared/components/NoteCard';
import { FileText } from 'lucide-react';
import { useNoteActions } from '../hooks/useNoteActions';

export const MyNotesPage = () => {
  const { toggleLike } = useNoteActions();
  const { data: notes, isLoading, error } = useQuery({
    queryKey: ['notes', 'my'],
    queryFn: async () => {
      const response = await apiClient.get('/notes');
      return response.data.data;
    },
  });

  if (isLoading) {
    return (
      <div className="feed">
        <header className="page-header">
          <div className="page-header__container">
            <div className="page-header__top">
              <h2 className="page-header__title">My Notes</h2>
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
            <h2 className="page-header__title">My Notes</h2>
          </div>
        </div>
      </header>

      {error ? (
        <div style={{ color: 'var(--color-error)' }}>Error loading your notes.</div>
      ) : notes?.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">
            <FileText size={40} />
          </div>
          <h3 className="empty-state__title">No notes yet</h3>
          <p className="empty-state__desc">
            Your personal notes will appear here. Start by creating your first note!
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
