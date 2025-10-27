import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from './components/ui/sonner';
import { DashboardPage } from './pages/DashboardPage';
import { ComingSoonPage } from './pages/ComingSoonPage';

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            staleTime: 5 * 60 * 1000 // 5 minutes
        }
    }
});

export const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route
                        path='/'
                        element={<DashboardPage />}
                    />
                    <Route
                        path='/notes'
                        element={
                            <ComingSoonPage
                                title='Notes List'
                                description='Browse and manage all your notes with advanced filtering and search capabilities.'
                            />
                        }
                    />
                    <Route
                        path='/notes/:id'
                        element={
                            <ComingSoonPage
                                title='Note Details'
                                description='View and edit individual notes with AI-extracted data visualization.'
                            />
                        }
                    />
                    <Route
                        path='/notes/new'
                        element={
                            <ComingSoonPage
                                title='Note Editor'
                                description='Create new notes with rich text editing and AI assistance.'
                            />
                        }
                    />
                    <Route
                        path='/upload'
                        element={
                            <ComingSoonPage
                                title='Document Upload'
                                description='Upload documents and extract structured data using AI.'
                            />
                        }
                    />
                    <Route
                        path='/search'
                        element={
                            <ComingSoonPage
                                title='Search'
                                description='Search across all your notes and documents with advanced filters.'
                            />
                        }
                    />
                    <Route
                        path='/tags'
                        element={
                            <ComingSoonPage
                                title='Tags Manager'
                                description='Organize and manage your note tags and categories.'
                            />
                        }
                    />
                    <Route
                        path='/analytics'
                        element={
                            <ComingSoonPage
                                title='Analytics'
                                description='View insights and analytics about your note-taking patterns.'
                            />
                        }
                    />
                    <Route
                        path='/archive'
                        element={
                            <ComingSoonPage
                                title='Archive'
                                description='Access your archived notes and documents.'
                            />
                        }
                    />
                    <Route
                        path='/settings'
                        element={
                            <ComingSoonPage
                                title='Settings'
                                description='Configure your app preferences, AI settings, and account options.'
                            />
                        }
                    />
                </Routes>
                <Toaster />
            </BrowserRouter>
        </QueryClientProvider>
    );
};
