import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';
import { NoteCard, formatRelativeTime } from '@/shared/components/NoteCard';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/shared/components/Button';
import { Input } from '@/shared/components/Input';
import { useNoteActions } from '../hooks/useNoteActions';

interface Comment {
  id: number;
  body: string;
  created_at: string;
  user: {
    id: number;
    name: string;
    username: string;
  };
}

export const NoteDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [commentBody, setCommentBody] = useState('');
  const { toggleLike } = useNoteActions();

  const { data: note, isLoading: isLoadingNote, error: noteError } = useQuery({
    queryKey: ['notes', id],
    queryFn: async () => {
      const response = await apiClient.get(`/notes/${id}`);
      return response.data.data;
    },
  });

  const { data: comments, isLoading: isLoadingComments } = useQuery({
    queryKey: ['notes', id, 'comments'],
    queryFn: async () => {
      const response = await apiClient.get(`/notes/${id}/comments`);
      return response.data.data;
    },
    enabled: !!id,
  });

  const commentMutation = useMutation({
    mutationFn: async (body: string) => {
      const response = await apiClient.post(`/notes/${id}/comments`, { body });
      return response.data;
    },
    onSuccess: () => {
      setCommentBody('');
      queryClient.invalidateQueries({ queryKey: ['notes', id, 'comments'] });
      queryClient.invalidateQueries({ queryKey: ['notes'] }); // Refresh comments count in list
    },
  });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentBody.trim()) {
      commentMutation.mutate(commentBody.trim());
    }
  };

  if (isLoadingNote) {
    return (
      <div className="note-detail-page">
        <header className="page-header">
           <Button variant="ghost" onClick={() => navigate(-1)}>
             <ArrowLeft size={18} />
             <span>Back</span>
           </Button>
        </header>
        <div className="skeleton" style={{ height: '300px', width: '100%', borderRadius: 'var(--radius-lg)' }}></div>
      </div>
    );
  }

  if (noteError || !note) {
    return (
      <div className="note-detail-page">
        <header className="page-header">
           <Button variant="ghost" onClick={() => navigate(-1)}>
             <ArrowLeft size={18} />
             <span>Back</span>
           </Button>
        </header>
        <div className="error-message">Note not found or an error occurred.</div>
      </div>
    );
  }

  return (
    <div className="note-detail-page">
      <header className="page-header">
        <div className="page-header__container">
          <div className="page-header__top">
            <Button variant="ghost" onClick={() => navigate(-1)} style={{ padding: 0, gap: 'var(--space-3)' }}>
              <ArrowLeft size={20} />
              <span style={{ fontWeight: 800, fontSize: 'var(--text-lg)', letterSpacing: '-0.02em' }}>Post</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="note-detail-content">
        <NoteCard 
          note={note} 
          onLike={() => toggleLike(note.id, note.liked_by_me)}
        />

        <section className="comments-section">
          <h3 className="comments-section__title">Comments</h3>
          
          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <div className="comment-form__input-wrapper">
              <textarea 
                placeholder="Write a comment..." 
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                disabled={commentMutation.isPending}
                rows={2}
              />
              <button 
                type="submit" 
                className="send-btn" 
                disabled={!commentBody.trim() || commentMutation.isPending}
              >
                <Send size={18} />
              </button>
            </div>
          </form>

          {isLoadingComments ? (
            <div className="comments-loading">Loading comments...</div>
          ) : comments?.length === 0 ? (
            <div className="no-comments">No comments yet. Be the first to comment!</div>
          ) : (
            <div className="comments-list">
              {comments?.map((comment: Comment) => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-item__header">
                    <span className="comment-author">{comment.user.name || comment.user.username}</span>
                    <span className="comment-timestamp">
                      {formatRelativeTime(comment.created_at)}
                    </span>
                  </div>
                  <p className="comment-body">{comment.body}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
