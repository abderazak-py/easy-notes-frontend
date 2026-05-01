import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Tag as TagIcon, ArrowLeft } from 'lucide-react';
import { NoteCard } from '@/shared/components/NoteCard';
import { Button } from '@/shared/components/Button';
import { useNotesByTag } from '@/features/notes/hooks/useNotesByTag';
import { useNoteActions } from '@/features/notes/hooks/useNoteActions';

export const TagDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data, isLoading, error } = useNotesByTag(slug || '');
  const { toggleLike } = useNoteActions();

  // Handle various API response structures
  const notes = Array.isArray(data) ? data : (data?.data || []);
  
  // Try to find the tag info from the notes if not available elsewhere
  const tagFromNotes = notes.length > 0 
    ? notes[0].tags?.find((t: any) => t.slug === slug) 
    : null;
    
  const tag = {
    name: tagFromNotes?.name || slug?.replace(/-/g, ' '),
    slug: slug
  };

  if (isLoading) {
    return (
      <div className="tag-detail-page">
        <div className="skeleton-line" style={{ height: '40px', width: '200px', marginBottom: 'var(--space-8)' }} />
        <div className="feed">
          {[1, 2, 3].map((i) => (
            <div key={i} className="skeleton-line" style={{ height: '200px', borderRadius: 'var(--radius-xl)' }} />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="tag-detail-page">
        <header className="page-header">
           <Link to="/tags" className="btn btn-ghost btn-icon">
            <ArrowLeft size={20} />
          </Link>
          <h2 className="page-header__title">Error</h2>
        </header>
        <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-error)' }}>
          <p>Failed to load notes for this tag.</p>
          <Button variant="secondary" onClick={() => window.location.reload()} style={{ marginTop: 'var(--space-4)' }}>
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="tag-detail-page">
      <header className="page-header">
        <div className="page-header__container">
          <div className="page-header__top" style={{ gap: 'var(--space-4)' }}>
            <Link to="/tags" className="btn btn-ghost btn-icon">
              <ArrowLeft size={20} />
            </Link>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)' }}>
                <TagIcon size={20} />
                <h2 className="page-header__title" style={{ margin: 0 }}>#{tag.name}</h2>
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--text-sm)', marginTop: 'var(--space-1)' }}>
                {notes.length} {notes.length === 1 ? 'note' : 'notes'} tagged with this
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="feed-list">
        {notes.map((note: any) => (
          <NoteCard 
            key={note.id} 
            note={note} 
            onLike={(id) => toggleLike(id, !!note.liked_by_me)}
          />
        ))}
        {notes.length === 0 && (
          <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-text-muted)' }}>
            <TagIcon size={48} style={{ opacity: 0.2, marginBottom: 'var(--space-4)' }} />
            <p>No notes found for this tag yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
