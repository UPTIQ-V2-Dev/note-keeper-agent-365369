import { useQuery } from '@tanstack/react-query';
import { notesService } from '../services/notes';

export const useDashboardStats = () => {
    return useQuery({
        queryKey: ['dashboard', 'stats'],
        queryFn: () => notesService.getDashboardStats()
    });
};

export const useRecentNotes = (limit: number = 4) => {
    return useQuery({
        queryKey: ['dashboard', 'recent-notes', limit],
        queryFn: () => notesService.getRecentNotes(limit)
    });
};
