import { Note, CreateNoteInput, UpdateNoteInput, NoteStats, NotesFilter, NotesSortOption } from '../types/note';
import { apiClient } from '../lib/api';
import { mockNotes, mockNoteStats, mockRecentNotes } from '../data/notes';

export interface GetNotesParams {
    page?: number;
    limit?: number;
    filter?: NotesFilter;
    sort?: NotesSortOption;
}

export interface GetNotesResponse {
    notes: Note[];
    total: number;
    page: number;
    totalPages: number;
}

export const notesService = {
    // Get all notes with optional filtering and pagination
    async getNotes(params: GetNotesParams = {}): Promise<GetNotesResponse> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            // Apply mock filtering and sorting
            let filteredNotes = [...mockNotes];

            if (params.filter?.search) {
                const searchLower = params.filter.search.toLowerCase();
                filteredNotes = filteredNotes.filter(
                    note =>
                        note.title.toLowerCase().includes(searchLower) ||
                        note.content.toLowerCase().includes(searchLower) ||
                        note.tags.some(tag => tag.toLowerCase().includes(searchLower))
                );
            }

            if (params.filter?.tags?.length) {
                filteredNotes = filteredNotes.filter(note => params.filter!.tags!.some(tag => note.tags.includes(tag)));
            }

            if (params.filter?.type && params.filter.type !== 'all') {
                filteredNotes = filteredNotes.filter(note => note.type === params.filter!.type);
            }

            // Apply sorting
            if (params.sort) {
                filteredNotes.sort((a, b) => {
                    const aValue = a[params.sort!.field];
                    const bValue = b[params.sort!.field];
                    const comparison = aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
                    return params.sort!.direction === 'desc' ? -comparison : comparison;
                });
            }

            const page = params.page || 1;
            const limit = params.limit || 10;
            const startIndex = (page - 1) * limit;
            const paginatedNotes = filteredNotes.slice(startIndex, startIndex + limit);

            return {
                notes: paginatedNotes,
                total: filteredNotes.length,
                page,
                totalPages: Math.ceil(filteredNotes.length / limit)
            };
        }

        const response = await apiClient.get('/api/notes', { params });
        return response.data;
    },

    // Get recent notes for dashboard
    async getRecentNotes(limit: number = 4): Promise<Note[]> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            return mockRecentNotes.slice(0, limit);
        }

        const response = await apiClient.get(`/api/notes/recent?limit=${limit}`);
        return response.data;
    },

    // Get dashboard statistics
    async getDashboardStats(): Promise<NoteStats> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            return mockNoteStats;
        }

        const response = await apiClient.get('/api/stats/dashboard');
        return response.data;
    },

    // Get a single note by ID
    async getNoteById(id: string): Promise<Note> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            const note = mockNotes.find(n => n.id === id);
            if (!note) {
                throw new Error('Note not found');
            }
            return note;
        }

        const response = await apiClient.get(`/api/notes/${id}`);
        return response.data;
    },

    // Create a new note
    async createNote(input: CreateNoteInput): Promise<Note> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            const newNote: Note = {
                id: `note-${Date.now()}`,
                ...input,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            };
            return newNote;
        }

        const response = await apiClient.post('/api/notes', input);
        return response.data;
    },

    // Update an existing note
    async updateNote(id: string, input: UpdateNoteInput): Promise<Note> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            const existingNote = mockNotes.find(n => n.id === id);
            if (!existingNote) {
                throw new Error('Note not found');
            }

            const updatedNote: Note = {
                ...existingNote,
                ...input,
                updatedAt: new Date().toISOString()
            };
            return updatedNote;
        }

        const response = await apiClient.put(`/api/notes/${id}`, input);
        return response.data;
    },

    // Delete a note
    async deleteNote(id: string): Promise<void> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            // Mock deletion - just return success
            return Promise.resolve();
        }

        await apiClient.delete(`/api/notes/${id}`);
    },

    // Get related notes
    async getRelatedNotes(id: string, limit: number = 5): Promise<Note[]> {
        if (import.meta.env.VITE_USE_MOCK_DATA === 'true') {
            const currentNote = mockNotes.find(n => n.id === id);
            if (!currentNote) return [];

            // Simple related notes logic based on shared tags
            const relatedNotes = mockNotes
                .filter(note => note.id !== id && note.tags.some(tag => currentNote.tags.includes(tag)))
                .slice(0, limit);

            return relatedNotes;
        }

        const response = await apiClient.get(`/api/notes/${id}/related?limit=${limit}`);
        return response.data;
    }
};
