import { AlertCircle } from 'lucide-react';
import { MainLayout } from '../components/layout/MainLayout';
import { DashboardStats } from '../components/dashboard/DashboardStats';
import { QuickActions } from '../components/dashboard/QuickActions';
import { RecentNotes } from '../components/dashboard/RecentNotes';
import { Alert, AlertDescription } from '../components/ui/alert';
import { useDashboardStats, useRecentNotes } from '../hooks/useDashboard';

export const DashboardPage = () => {
    const { data: stats, isLoading: statsLoading, error: statsError } = useDashboardStats();

    const { data: recentNotes = [], isLoading: notesLoading, error: notesError } = useRecentNotes(4);

    const hasError = statsError || notesError;
    const isLoading = statsLoading || notesLoading;

    return (
        <MainLayout>
            <div className='p-6 space-y-6'>
                <div>
                    <h1 className='text-3xl font-bold'>Dashboard</h1>
                    <p className='text-muted-foreground'>Welcome to your Notes Keeper dashboard</p>
                </div>

                {hasError && (
                    <Alert variant='destructive'>
                        <AlertCircle className='h-4 w-4' />
                        <AlertDescription>
                            Failed to load dashboard data. Please try refreshing the page.
                        </AlertDescription>
                    </Alert>
                )}

                {isLoading ? (
                    <div className='space-y-6'>
                        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
                            {Array.from({ length: 4 }).map((_, i) => (
                                <div
                                    key={i}
                                    className='h-24 bg-muted animate-pulse rounded-lg'
                                />
                            ))}
                        </div>
                        <div className='h-48 bg-muted animate-pulse rounded-lg' />
                        <div className='h-64 bg-muted animate-pulse rounded-lg' />
                    </div>
                ) : (
                    <>
                        {stats && <DashboardStats stats={stats} />}

                        <QuickActions />

                        <RecentNotes notes={recentNotes} />
                    </>
                )}
            </div>
        </MainLayout>
    );
};
