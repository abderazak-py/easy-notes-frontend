import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Tag as TagIcon, ChevronRight } from 'lucide-react';
import { useTags, Tag } from '../hooks/useTags';

export const TagsSidebar = () => {
  const { tags, trendingTags, isLoading } = useTags();

  if (isLoading && tags.length === 0) {
    return (
      <aside className="tags-sidebar is-loading">
        <div className="skeleton-line" style={{ height: '24px', marginBottom: 'var(--space-6)' }} />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="skeleton-line" style={{ height: '32px', marginBottom: 'var(--space-2)' }} />
        ))}
      </aside>
    );
  }

  return (
    <aside className="tags-sidebar">
      <div className="tags-sidebar__section">
        <div className="tags-sidebar__header">
          <TrendingUp size={18} className="text-primary" />
          <h3>Trending Tags</h3>
        </div>
        <div className="tags-sidebar__list">
          {trendingTags.slice(0, 5).map((tag) => (
            <Link key={tag.id} to={`/tags/${tag.slug}`} className="tags-sidebar__item">
              <span className="tags-sidebar__item-name">#{tag.name}</span>
              {tag.notes_count !== undefined && (
                <span className="tags-sidebar__item-count">{tag.notes_count} notes</span>
              )}
            </Link>
          ))}
          {trendingTags.length === 0 && (
            <p className="tags-sidebar__empty">No trending tags yet.</p>
          )}
        </div>
      </div>

      <div className="tags-sidebar__section">
        <div className="tags-sidebar__header">
          <TagIcon size={18} />
          <h3>All Tags</h3>
        </div>
        <div className="tags-sidebar__list">
          {tags.slice(0, 10).map((tag) => (
            <Link key={tag.id} to={`/tags/${tag.slug}`} className="tags-sidebar__item">
              <span className="tags-sidebar__item-name">#{tag.name}</span>
            </Link>
          ))}
          {tags.length > 10 && (
            <Link to="/tags" className="tags-sidebar__more">
              <span>View all tags</span>
              <ChevronRight size={14} />
            </Link>
          )}
          {tags.length === 0 && (
            <p className="tags-sidebar__empty">No tags found.</p>
          )}
        </div>
      </div>
    </aside>
  );
};
