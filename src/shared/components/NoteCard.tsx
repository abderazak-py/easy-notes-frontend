import { Link, useNavigate } from 'react-router-dom';
import { Heart, MessageSquare, MoreHorizontal, Lock, Share2 } from 'lucide-react';

interface NoteCardProps {
  note: {
    id: number;
    title: string;
    content: string;
    is_public: boolean;
    likes_count: number;
    comments_count: number;
    user?: {
      name: string;
      username: string;
    };
    created_at: string;
    tags: {
      id: number;
      name: string;
      slug: string;
    }[];
    liked_by_me?: boolean;
  };
  onLike?: (id: number) => void;
}

export const formatRelativeTime = (dateString: string) => {
  if (!dateString) return 'unknown date';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return 'unknown date';
  
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  return date.toLocaleDateString();
};

export const NoteCard = ({ note, onLike }: NoteCardProps) => {
  const navigate = useNavigate();

  const handleNavigateToDetail = () => {
    navigate(`/notes/${note.id}`);
  };

  return (
    <article className="note-card" onClick={handleNavigateToDetail}>
      <div className="note-card__layout" style={{ display: 'flex', gap: 'var(--space-4)' }}>
        <div className="note-card__left" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
          <div className="avatar avatar-md">
            {note.user?.name?.charAt(0).toUpperCase() || 'A'}
          </div>
        </div>

        <div className="note-card__right" style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <header className="note-card__header">
            <div className="note-card__author">
              <span className="author-name">{note.user?.name || note.user?.username || 'Anonymous'}</span>
              <span className="timestamp">{formatRelativeTime(note.created_at)}</span>
            </div>
            <button className="note-card__menu" onClick={(e) => e.stopPropagation()}>
              <MoreHorizontal size={18} strokeWidth={2} />
            </button>
          </header>

          <div className="note-card__body">
            {note.title && (
              <h3 className="note-card__title">
                {note.title}
                {!note.is_public && (
                  <Lock size={14} style={{ marginLeft: 'var(--space-2)', verticalAlign: 'middle', opacity: 0.5 }} />
                )}
              </h3>
            )}
            <p className="note-card__content">
              {note.content}
            </p>
            {note.tags?.length > 0 && (
              <div className="note-card__tags" style={{ marginTop: 'var(--space-2)', display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                {note.tags.map((tag) => (
                  <Link 
                    key={tag.id} 
                    to={`/tags/${tag.slug}`} 
                    className="tag"
                    onClick={(e) => e.stopPropagation()}
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <footer className="note-card__footer">
            <div className="note-card__actions">
              <button 
                className={`action-btn ${note.liked_by_me ? 'is-liked' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onLike?.(note.id);
                }}
              >
                <Heart 
                  size={18} 
                  strokeWidth={2}
                  fill={note.liked_by_me ? 'var(--color-error)' : 'none'} 
                  stroke={note.liked_by_me ? 'var(--color-error)' : 'currentColor'}
                />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>{note.likes_count}</span>
              </button>
              
              <button 
                className="action-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNavigateToDetail();
                }}
              >
                <MessageSquare size={18} strokeWidth={2} />
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>{note.comments_count}</span>
              </button>

              <button className="action-btn share" onClick={(e) => e.stopPropagation()}>
                <Share2 size={18} strokeWidth={2} />
              </button>
            </div>
          </footer>
        </div>
      </div>
    </article>
  );
};
