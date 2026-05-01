import React from 'react';
import { Link } from 'react-router-dom';
import { Tag as TagIcon } from 'lucide-react';
import { useTags } from '../hooks/useTags';

export const TagsPage = () => {
  const { tags, isLoading } = useTags();

  if (isLoading) {
    return (
      <div className="tags-page">
        <h2 className="page-header__title">Tags</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 'var(--space-4)', marginTop: 'var(--space-8)' }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="skeleton-line" style={{ height: '80px', borderRadius: 'var(--radius-lg)' }} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="tags-page">
      <header className="page-header">
        <div className="page-header__container">
          <div className="page-header__top">
            <h2 className="page-header__title">All Tags</h2>
          </div>
        </div>
      </header>

      <div className="tags-grid">
        {tags.map((tag) => (
          <Link 
            key={tag.id} 
            to={`/tags/${tag.slug}`}
            className="tag-card"
          >
            <div className="tag-card__header">
              <TagIcon size={18} />
              <span className="tag-card__name">
                #{tag.name}
              </span>
            </div>
            {tag.notes_count !== undefined && (
              <span className="tag-card__count">
                {tag.notes_count} {tag.notes_count === 1 ? 'note' : 'notes'}
              </span>
            )}
          </Link>
        ))}
      </div>

      {tags.length === 0 && (
        <div className="empty-state">
          <div className="empty-state__icon">
            <TagIcon size={40} />
          </div>
          <h3 className="empty-state__title">No tags found</h3>
          <p className="empty-state__desc">
            Tags you add to your notes will appear here.
          </p>
        </div>
      )}
    </div>
  );
};
