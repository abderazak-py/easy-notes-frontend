import { useQuery } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';

export const useNotesByTag = (slug: string) => {
  return useQuery({
    queryKey: ['notes', 'tag', slug],
    queryFn: async () => {
      // According to the updated guide, notes are filtered via query param on /public-notes
      const response = await apiClient.get('/public-notes', {
        params: { tag: slug }
      });
      return response.data.data || response.data;
    },
    enabled: !!slug,
  });
};
