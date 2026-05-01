import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/shared/services/apiClient';

export const useNoteActions = () => {
  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: async (noteId: number) => {
      const response = await apiClient.post(`/notes/${noteId}/like`);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate all note-related queries to refresh the UI
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const unlikeMutation = useMutation({
    mutationFn: async (noteId: number) => {
      const response = await apiClient.delete(`/notes/${noteId}/like`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const toggleLike = (noteId: number, isLiked: boolean) => {
    if (isLiked) {
      unlikeMutation.mutate(noteId);
    } else {
      likeMutation.mutate(noteId);
    }
  };

  return {
    toggleLike,
    isLiking: likeMutation.isPending || unlikeMutation.isPending,
  };
};
