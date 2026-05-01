import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';

export interface Tag {
  id: number;
  name: string;
  slug: string;
  notes_count?: number;
}

export const useTags = () => {
  const { data: tags, isLoading: isLoadingTags, error: tagsError } = useQuery({
    queryKey: ['tags'],
    queryFn: async () => {
      const response = await apiClient.get('/tags');
      return response.data.data || response.data;
    },
  });

  const { data: trendingTags, isLoading: isLoadingTrending, error: trendingError } = useQuery({
    queryKey: ['tags', 'trending'],
    queryFn: async () => {
      const response = await apiClient.get('/tags/popular');
      return response.data.data || response.data;
    },
  });

  return {
    tags: (tags || []) as Tag[],
    trendingTags: (trendingTags || []) as Tag[],
    isLoading: isLoadingTags || isLoadingTrending,
    error: tagsError || trendingError,
  };
};
